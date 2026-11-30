import { type ResolvedAppearance, type Theme } from '@logto/schemas';
import { conditional } from '@silverhand/essentials';

import { getBrandingLogoUrl } from '@/shared/utils/logo';
import { type SignInExperienceResponse } from '@/types';

export type TopBarBrand = {
  logoUrl?: string;
  brandName?: string;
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

  const {
    branding,
    color: { isDarkModeEnabled },
  } = experienceSettings;

  return {
    logoUrl: conditional(getBrandingLogoUrl({ theme, branding, isDarkModeEnabled })),
    brandName: conditional(branding.brandName?.trim()),
  };
};
