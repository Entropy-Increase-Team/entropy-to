import {
  pickLocalizedText,
  resolveSignInExperienceAppearance,
  Theme,
  type ConsentInfoResponse,
} from '@logto/schemas';
import classNames from 'classnames';
import type { TFuncKey } from 'i18next';
import type { ReactNode } from 'react';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';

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
  /** Which tenant-configured card title applies to this page, if any. */
  readonly cardTitle?: 'signIn' | 'register';
};

const LandingPageLayout = ({
  children,
  title,
  titleInterpolation,
  thirdPartyBranding,
  cardTitle,
}: Props) => {
  const { experienceSettings, theme } = useContext(PageContext);
  const { i18n } = useTranslation();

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

  // Tenant-configured card text for the current language; missing languages keep the defaults.
  const { card } = resolvedAppearance;
  const headlineText = pickLocalizedText(
    cardTitle === 'signIn'
      ? card.signInTitle
      : cardTitle === 'register'
        ? card.registerTitle
        : undefined,
    i18n.language
  );
  const subtitle = pickLocalizedText(card.subtitle, i18n.language) ?? branding.tagline;

  return (
    <FirstScreenLayout pageMeta={{ titleKey: title, titleKeyInterpolation: titleInterpolation }}>
      <BrandingHeader
        className={classNames(styles.header, layoutClassNames.brandingHeader)}
        headline={title}
        headlineInterpolation={titleInterpolation}
        headlineText={headlineText}
        brandName={isBrandNameInTopBar && isLogoInTopBar ? undefined : branding.brandName}
        tagline={subtitle}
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
