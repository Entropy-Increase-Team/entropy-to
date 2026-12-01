/* eslint-disable max-lines -- the sign-in experience library assembles every public field in one place; the top bar rule itself lives in `branding.ts` */
import { GoogleConnector } from '@logto/connector-kit';
import { builtInLanguages } from '@logto/phrases-experience';
import type {
  AccountCenterSsrSignInExperience,
  ConnectorMetadata,
  FullSignInExperience,
  LanguageInfo,
  PartialColor,
  SignInExperience,
  SsoConnectorMetadata,
  SupportedSsoConnector,
} from '@logto/schemas';
import { adminTenantId, ConnectorType, TenantTag } from '@logto/schemas';
import { deduplicate, trySafe } from '@silverhand/essentials';
import deepmerge from 'deepmerge';

import { type WellKnownCache } from '#src/caches/well-known.js';
import { EnvSet } from '#src/env-set/index.js';
import RequestError from '#src/errors/RequestError/index.js';
import type { ConnectorLibrary } from '#src/libraries/connector.js';
import { resolveSignUpCustomProfileFields } from '#src/libraries/custom-profile-fields/utils.js';
import type { SsoConnectorLibrary } from '#src/libraries/sso-connector.js';
import type { SubscriptionLibrary } from '#src/libraries/subscription.js';
import { ssoConnectorFactories } from '#src/sso/index.js';
import type Queries from '#src/tenants/Queries.js';
import assertThat from '#src/utils/assert-that.js';
import { isKeyOfI18nPhrases } from '#src/utils/translation.js';

import {
  getForgotPasswordAvailability,
  mergeInstanceBrandingFallbacks,
  resolveInstanceSupportEmail,
  keepTenantTopBar,
} from './branding.js';

export * from './sign-up.js';
export * from './sign-in.js';
export * from './email-blocklist-policy.js';
export { getForgotPasswordAvailability } from './branding.js';

type SignInExperienceOverride = Partial<Omit<SignInExperience, 'color'> & { color: PartialColor }>;

/**
 * Build the SSO connector data exposed to the experience client. Tenant branding is only included
 * when `withBranding` is true, so callers can gate it behind a domain match or the sign-in
 * experience's public-visibility setting.
 */
export const buildSsoConnectorMetadata = (
  { id, providerName, branding }: SupportedSsoConnector,
  locale: string,
  withBranding: boolean
): SsoConnectorMetadata => {
  const { name, logo, logoDark } = ssoConnectorFactories[providerName];

  // eslint-disable-next-line @typescript-eslint/prefer-nullish-coalescing -- empty string is not a valid locale
  const providerNameInLocale = (isKeyOfI18nPhrases(locale, name) && name[locale]) || name.en;

  return {
    id,
    connectorName: (withBranding ? branding.displayName : undefined) ?? providerNameInLocale,
    logo: (withBranding ? branding.logo : undefined) ?? logo,
    darkLogo: (withBranding ? branding.darkLogo : undefined) ?? logoDark,
  };
};

export const createSignInExperienceLibrary = (
  tenantId: string,
  queries: Queries,
  { getLogtoConnectors }: ConnectorLibrary,
  { getAvailableSsoConnectors }: SsoConnectorLibrary,
  wellKnownCache: WellKnownCache,
  subscription: SubscriptionLibrary
) => {
  const {
    tenants: { findTenantMetadataById },
    customPhrases: { findAllCustomLanguageTags },
    signInExperiences: { findDefaultSignInExperience, updateDefaultSignInExperience },
    applicationSignInExperiences: { safeFindSignInExperienceByApplicationId },
    captchaProviders: { findCaptchaProvider },
    customProfileFields: { findAllCustomProfileFields },
    users: { findUsernameCaseConflicts, countUsernameCaseConflicts },
    organizations,
  } = queries;

  const validateLanguageInfo = async (languageInfo: LanguageInfo) => {
    const supportedLanguages = [...builtInLanguages, ...(await findAllCustomLanguageTags())];

    assertThat(
      supportedLanguages.includes(languageInfo.fallbackLanguage),
      new RequestError({
        code: 'sign_in_experiences.unsupported_default_language',
        language: languageInfo.fallbackLanguage,
      })
    );
  };

  const removeUnavailableSocialConnectorTargets = async () => {
    const connectors = await getLogtoConnectors();
    const availableSocialConnectorTargets = deduplicate(
      connectors
        .filter(({ type }) => type === ConnectorType.Social)
        .map(({ metadata: { target } }) => target)
    );

    const { socialSignInConnectorTargets } = await findDefaultSignInExperience();

    await updateDefaultSignInExperience({
      socialSignInConnectorTargets: socialSignInConnectorTargets.filter((target) =>
        availableSocialConnectorTargets.includes(target)
      ),
    });
  };

  const getActiveSsoConnectors = async (
    locale: string,
    withBranding: boolean
  ): Promise<SsoConnectorMetadata[]> => {
    const ssoConnectors = await getAvailableSsoConnectors();

    return ssoConnectors.map((connector) =>
      buildSsoConnectorMetadata(connector, locale, withBranding)
    );
  };

  /**
   * Query the tenant subscription plan to determine if the tenant is a development tenant.
   *
   * **Caveats**: The result will be cached without updating mechanism since the tenant type is
   * not editable at the moment.
   */
  const getIsDevelopmentTenant = wellKnownCache.memoize(async (): Promise<boolean> => {
    const { isCloud, isIntegrationTest } = EnvSet.values;

    // Cloud only feature, return false in non-cloud environments
    if (!isCloud) {
      return false;
    }

    // Disable in integration tests
    if (isIntegrationTest) {
      return false;
    }

    // Admin tenant has special treatment, always return false
    if (tenantId === adminTenantId) {
      return false;
    }

    const { tag } = await findTenantMetadataById(tenantId);

    return tag === TenantTag.Development;
  }, ['is-development-tenant']);

  /**
   * Get the override data for the sign-in experience by reading from organization data. If the
   * entity is not found, return `undefined`.
   */
  const getOrganizationOverride = async (
    organizationId?: string
  ): Promise<SignInExperienceOverride> => {
    if (!organizationId) {
      return {};
    }
    const organization = await trySafe(organizations.findById(organizationId));

    const { branding, color, appearance, customCss } = organization ?? {};

    return {
      ...(branding && { branding }),
      ...(color && { color }),
      ...(appearance && Object.keys(appearance).length > 0 && { appearance }),
      ...(customCss && { customCss }),
    };
  };

  /** Get the branding, color, appearance, and customCss from the app sign-in experience if it is not a third-party app. */
  const findApplicationSignInExperience = async (
    appId?: string
  ): Promise<SignInExperienceOverride> => {
    if (!appId) {
      return {};
    }

    const found = await safeFindSignInExperienceByApplicationId(appId);

    const { isThirdParty, branding, color, appearance, customCss } = found ?? {};

    if (isThirdParty) {
      return {};
    }

    return {
      ...(branding && { branding }),
      ...(color && { color }),
      ...(appearance && Object.keys(appearance).length > 0 && { appearance }),
      ...(customCss && { customCss }),
    };
  };

  /**
   * Query the captcha provider and return the public config for front-end usage.
   * Can not leak the secret key to the front-end.
   *
   * @returns The public config of the captcha provider.
   */
  const findCaptchaPublicConfig = async () => {
    const provider = await findCaptchaProvider();

    if (!provider) {
      return;
    }

    const { type, siteKey } = provider.config;

    return {
      type,
      siteKey,
      ...(type === 'RecaptchaEnterprise' &&
        'domain' in provider.config &&
        provider.config.domain && { domain: provider.config.domain }),
      ...(type === 'RecaptchaEnterprise' &&
        'mode' in provider.config &&
        provider.config.mode && { mode: provider.config.mode }),
      ...(type === 'Cap' && { endpoint: provider.config.endpoint }),
      ...(type === 'FriendlyCaptcha' &&
        provider.config.apiEndpoint && { apiEndpoint: provider.config.apiEndpoint }),
    };
  };

  const isHideLogtoBrandingGrantedByLicense = async () => {
    const { quota } = await subscription.getSelfHostedSubscription();
    return quota.hideLogtoBranding;
  };

  const getFullSignInExperience = async ({
    locale,
    organizationId,
    appId,
  }: {
    locale: string;
    organizationId?: string;
    appId?: string;
  }): Promise<FullSignInExperience> => {
    const [
      signInExperience,
      logtoConnectors,
      isDevelopmentTenant,
      organizationOverride,
      appSignInExperience,
      customProfileFields,
    ] = await Promise.all([
      findDefaultSignInExperience(),
      getLogtoConnectors(),
      getIsDevelopmentTenant(),
      getOrganizationOverride(organizationId),
      findApplicationSignInExperience(appId),
      findAllCustomProfileFields(),
    ]);

    // Always return empty array if single-sign-on is disabled
    const ssoConnectors = signInExperience.singleSignOnEnabled
      ? await getActiveSsoConnectors(locale, signInExperience.ssoBrandingBeforeEmailMatch)
      : [];

    const socialConnectors = signInExperience.socialSignInConnectorTargets.reduce<
      ConnectorMetadata[]
    >((previous, connectorTarget) => {
      const connectors = logtoConnectors.filter(
        ({ metadata: { target } }) => target === connectorTarget
      );

      return [
        ...previous,
        ...connectors.map(({ metadata, dbEntry: { id } }) => ({ ...metadata, id })),
      ];
    }, []);

    /**
     * Get the Google One Tap configuration if the Google connector is enabled and configured.
     */
    const getGoogleOneTap = (): FullSignInExperience['googleOneTap'] => {
      const googleConnector =
        signInExperience.socialSignInConnectorTargets.includes(GoogleConnector.target) &&
        logtoConnectors.find(({ metadata }) => metadata.id === GoogleConnector.factoryId);

      if (!googleConnector) {
        return;
      }

      const googleConnectorConfig = GoogleConnector.configGuard.safeParse(
        googleConnector.dbEntry.config
      );

      if (!googleConnectorConfig.success) {
        return;
      }

      return {
        ...googleConnectorConfig.data.oneTap,
        clientId: googleConnectorConfig.data.clientId,
        connectorId: googleConnector.dbEntry.id,
      };
    };

    const getCaptchaConfig = async () => {
      if (!signInExperience.captchaPolicy.enabled) {
        return;
      }

      return findCaptchaPublicConfig();
    };

    /**
     * Generate forgot password object based on available connectors and configured methods.
     *
     * This function determines which forgot password methods are available by checking:
     * 1. Whether the required connectors (email/SMS) are configured and available
     * 2. Whether specific methods are explicitly enabled in the sign-in experience configuration
     *
     * The logic handles two scenarios:
     * - Legacy/fallback mode: When forgotPasswordMethods is null or dev features are disabled,
     *   availability is determined solely by connector presence
     * - Explicit configuration mode: When dev features are enabled and methods are configured,
     *   both method inclusion and connector availability must be satisfied
     */
    const getForgotPassword = () => {
      return getForgotPasswordAvailability(logtoConnectors, signInExperience.forgotPasswordMethods);
    };

    // Resolve helper owns the dev-feature and null/undefined fallback logic. Explicit arrays
    // expose and order only the selected sign-up fields; otherwise the full `sie_order` catalog
    // is preserved for legacy behavior.
    const signUpCustomProfileFields = resolveSignUpCustomProfileFields(
      customProfileFields,
      signInExperience.signUpProfileFields
    );

    const {
      emailBlocklistPolicy: _emailBlocklistPolicy,
      forgotPasswordMethods: _forgotPasswordMethods,
      ssoBrandingBeforeEmailMatch: _ssoBrandingBeforeEmailMatch,
      crossOriginOpenerPolicy: _crossOriginOpenerPolicy,
      ...publicSignInExperience
    } = deepmerge<SignInExperience, SignInExperienceOverride>(
      deepmerge<SignInExperience, SignInExperienceOverride>(signInExperience, appSignInExperience),
      organizationOverride
    );

    /**
     * Outside Cloud, hiding the Logto branding is a license entitlement that is only checked when the
     * setting is written. Mask it here as well, so the branding comes back once the license expires
     * or is removed, and a saved value applies again if the license is reinstalled.
     */
    const hideLogtoBranding =
      publicSignInExperience.hideLogtoBranding &&
      (EnvSet.values.isCloud || (await isHideLogtoBrandingGrantedByLicense()));

    return {
      ...publicSignInExperience,
      ...keepTenantTopBar(signInExperience, publicSignInExperience.appearance),
      branding: mergeInstanceBrandingFallbacks(publicSignInExperience.branding),
      supportEmail: resolveInstanceSupportEmail(publicSignInExperience.supportEmail),
      hideLogtoBranding,
      socialConnectors,
      ssoConnectors,
      forgotPassword: getForgotPassword(),
      isDevelopmentTenant,
      googleOneTap: getGoogleOneTap(),
      captchaConfig: await getCaptchaConfig(),
      customProfileFields: signUpCustomProfileFields,
      customProfileFieldCatalog: customProfileFields,
    };
  };

  const getAccountCenterSsrSignInExperience =
    async (): Promise<AccountCenterSsrSignInExperience> => {
      const { color, appearance, branding, hideLogtoBranding } =
        await findDefaultSignInExperience();
      const canHideLogtoBranding =
        hideLogtoBranding &&
        (EnvSet.values.isCloud || (await isHideLogtoBrandingGrantedByLicense()));

      return {
        color,
        appearance,
        branding: mergeInstanceBrandingFallbacks(branding),
        hideLogtoBranding: canHideLogtoBranding,
      };
    };

  /**
   * Username case-sensitivity conflicts: groups of usernames that would clash if the tenant
   * switched to a case-insensitive policy. Returns the total group count plus a capped sample,
   * powering the diagnostic GET endpoint and the PATCH `/sign-in-exp` 409 guard.
   */
  const findCaseConflicts = async (limit: number) => {
    const [totalConflicts, samples] = await Promise.all([
      countUsernameCaseConflicts(),
      findUsernameCaseConflicts(limit),
    ]);
    return { totalConflicts, samples };
  };

  return {
    validateLanguageInfo,
    removeUnavailableSocialConnectorTargets,
    getFullSignInExperience,
    getAccountCenterSsrSignInExperience,
    findCaptchaPublicConfig,
    findCaseConflicts,
  };
};
/* eslint-enable max-lines */
