import {
  ConnectorType,
  ForgotPasswordMethod,
  resolveTopBarBranding,
  type Branding,
  type ForgotPasswordMethods,
  type FullSignInExperience,
  type SignInExperience,
  type SignInExperienceAppearance,
} from '@logto/schemas';
import { conditional, type Nullable } from '@silverhand/essentials';

import { EnvSet } from '#src/env-set/index.js';
import type { LogtoConnector } from '#src/utils/connectors/types.js';

export const getForgotPasswordAvailability = (
  connectors: LogtoConnector[],
  methods: Nullable<ForgotPasswordMethods>
): FullSignInExperience['forgotPassword'] => {
  const hasEmailConnector = connectors.some(({ type }) => type === ConnectorType.Email);
  const hasSmsConnector = connectors.some(({ type }) => type === ConnectorType.Sms);

  if (!methods) {
    return {
      email: hasEmailConnector,
      phone: hasSmsConnector,
    };
  }

  return {
    email: methods.includes(ForgotPasswordMethod.EmailVerificationCode) && hasEmailConnector,
    phone: methods.includes(ForgotPasswordMethod.PhoneVerificationCode) && hasSmsConnector,
  };
};

export const mergeInstanceBrandingFallbacks = (branding: Branding): Branding => {
  const fallbacks: Branding = {
    ...(process.env.BRAND_NAME && { brandName: EnvSet.values.brandName }),
    ...(EnvSet.values.brandLogoUrl && { logoUrl: EnvSet.values.brandLogoUrl }),
    ...(EnvSet.values.brandDarkLogoUrl && { darkLogoUrl: EnvSet.values.brandDarkLogoUrl }),
    ...(EnvSet.values.brandFaviconUrl && { favicon: EnvSet.values.brandFaviconUrl }),
  };

  return Object.keys(fallbacks).length > 0 ? { ...fallbacks, ...branding } : branding;
};

export const resolveInstanceSupportEmail = (supportEmail: Nullable<string>): Nullable<string> =>
  supportEmail ?? (EnvSet.values.brandSupportEmail || null);

export const resolveBrandDisplayName = (
  branding: Branding | undefined,
  fallback: string
): string => {
  const configuredBrandName = branding?.brandName?.trim();
  if (configuredBrandName) {
    return configuredBrandName;
  }

  const envBrandName = process.env.BRAND_NAME?.trim();
  if (envBrandName) {
    return envBrandName;
  }

  return fallback;
};

/**
 * The top bar shows the tenant (platform) identity: its settings and brand come from the tenant
 * sign-in experience only, so application and organization branding change the sign-in card alone.
 */
export const keepTenantTopBar = (
  tenantSignInExperience: Pick<SignInExperience, 'appearance' | 'branding'>,
  mergedAppearance: SignInExperienceAppearance
): Pick<FullSignInExperience, 'appearance' | 'topBarBranding'> => {
  const { topBar: tenantTopBar } = tenantSignInExperience.appearance;
  const { topBar: _mergedTopBar, ...appearance } = mergedAppearance;

  return {
    appearance: { ...appearance, ...conditional(tenantTopBar && { topBar: tenantTopBar }) },
    topBarBranding: resolveTopBarBranding(
      tenantSignInExperience.appearance,
      mergeInstanceBrandingFallbacks(tenantSignInExperience.branding)
    ),
  };
};
