import {
  resolveTopBarBranding,
  Theme,
  type ResolvedAppearance,
  type TopBarBranding,
} from '@logto/schemas';

import { type SignInExperienceResponse } from '@/types';

export type TopBarBrand = {
  logoUrl?: string;
  brandName?: string;
  /** Invert a light-only logo in dark mode, when the tenant asked for an adaptive logo. */
  isAdaptiveLogo: boolean;
};

/**
 * The tenant (platform) brand of the top bar. The server resolves it from the tenant sign-in
 * experience only (`topBarBranding`); the console preview does not send it, so fall back to
 * resolving it from the appearance and branding being previewed.
 */
const getTopBarBranding = (
  experienceSettings: Pick<SignInExperienceResponse, 'topBarBranding' | 'appearance' | 'branding'>
): TopBarBranding =>
  experienceSettings.topBarBranding ??
  resolveTopBarBranding(experienceSettings.appearance, experienceSettings.branding);

/** The tenant (platform) logo and brand name for the theme, whether or not a top bar is shown. */
export const getPlatformBrand = (
  experienceSettings: Pick<
    SignInExperienceResponse,
    'topBarBranding' | 'appearance' | 'branding' | 'color'
  >,
  theme: Theme
): TopBarBrand => {
  const { logoUrl, darkLogoUrl, brandName } = getTopBarBranding(experienceSettings);
  const isDark = experienceSettings.color.isDarkModeEnabled && theme === Theme.Dark;

  return {
    logoUrl: isDark ? (darkLogoUrl ?? logoUrl) : (logoUrl ?? darkLogoUrl),
    brandName,
    isAdaptiveLogo:
      isDark &&
      Boolean(experienceSettings.branding.adaptiveLogo) &&
      Boolean(logoUrl) &&
      !darkLogoUrl,
  };
};

/**
 * The logo and brand name the top bar shows, or `undefined` when the top bar is turned off.
 * Shared with the card header so the two never repeat the same brand.
 */
export const resolveTopBarBrand = ({
  experienceSettings,
  resolvedAppearance,
  theme,
}: {
  experienceSettings: SignInExperienceResponse;
  resolvedAppearance: ResolvedAppearance;
  theme: Theme;
}): TopBarBrand | undefined => {
  if (!resolvedAppearance.topBar.enabled) {
    return;
  }

  return getPlatformBrand(experienceSettings, theme);
};
