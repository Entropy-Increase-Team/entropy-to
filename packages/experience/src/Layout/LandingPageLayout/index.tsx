import { resolveSignInExperienceAppearance, Theme, type ConsentInfoResponse } from '@logto/schemas';
import classNames from 'classnames';
import type { TFuncKey } from 'i18next';
import type { ReactNode } from 'react';
import { useContext } from 'react';

import PageContext from '@/Providers/PageContextProvider/PageContext';
import BrandingHeader from '@/components/BrandingHeader';
import { resolveTopBarBrand } from '@/components/ExperienceTopBar/utils';
import { getBrandingLogoUrl } from '@/shared/utils/logo';
import { layoutClassNames } from '@/utils/consts';

import FirstScreenLayout from '../FirstScreenLayout';

import styles from './index.module.scss';

type ThirdPartyBranding = ConsentInfoResponse['application']['branding'];

type Props = {
  readonly children: ReactNode;
  readonly title: TFuncKey;
  readonly titleInterpolation?: Record<string, unknown>;
  readonly thirdPartyBranding?: ThirdPartyBranding;
};

const LandingPageLayout = ({ children, title, titleInterpolation, thirdPartyBranding }: Props) => {
  const { experienceSettings, theme } = useContext(PageContext);

  if (!experienceSettings) {
    return null;
  }

  const {
    color: { isDarkModeEnabled },
    branding,
    appearance,
    hideLogtoBranding,
  } = experienceSettings;

  const resolvedAppearance = resolveSignInExperienceAppearance(
    appearance,
    branding,
    hideLogtoBranding
  );
  const isAdaptiveLogo =
    Boolean(branding.adaptiveLogo) &&
    theme === Theme.Dark &&
    Boolean(branding.logoUrl) &&
    !branding.darkLogoUrl;

  /**
   * Do not repeat the brand the top bar already shows: the card then leads with the page title.
   * A third-party application keeps both logos, since the pair shows which app is asking.
   */
  const logo = getBrandingLogoUrl({ theme, branding, isDarkModeEnabled });
  const topBarBrand = resolveTopBarBrand({ experienceSettings, resolvedAppearance, theme });
  const isLogoInTopBar = !thirdPartyBranding && Boolean(logo) && topBarBrand?.logoUrl === logo;
  const isBrandNameInTopBar =
    Boolean(topBarBrand?.brandName) && topBarBrand?.brandName === branding.brandName?.trim();

  return (
    <FirstScreenLayout pageMeta={{ titleKey: title, titleKeyInterpolation: titleInterpolation }}>
      <BrandingHeader
        className={classNames(styles.header, layoutClassNames.brandingHeader)}
        headline={title}
        headlineInterpolation={titleInterpolation}
        brandName={isBrandNameInTopBar && isLogoInTopBar ? undefined : branding.brandName}
        tagline={branding.tagline}
        isAdaptiveLogo={isAdaptiveLogo}
        alignment={resolvedAppearance.headerAlignment}
        logo={isLogoInTopBar ? undefined : logo}
        thirdPartyLogo={
          thirdPartyBranding &&
          getBrandingLogoUrl({ theme, branding: thirdPartyBranding, isDarkModeEnabled })
        }
      />
      {children}
    </FirstScreenLayout>
  );
};

export default LandingPageLayout;
