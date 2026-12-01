import { getPlatformBrand } from '@experience/components/ExperienceTopBar/utils';
import classNames from 'classnames';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';

import PageContext from '@ac/Providers/PageContextProvider/PageContext';
import UserMenu from '@ac/components/UserMenu';
import { layoutClassNames } from '@ac/constants/layout';

import styles from './index.module.scss';

/**
 * The account center header shows the tenant (platform) brand, the same one as the sign-in top
 * bar: application and organization branding only style the sign-in card.
 */
const PageHeader = () => {
  const { t } = useTranslation();
  const { theme, experienceSettings } = useContext(PageContext);

  const { logoUrl, brandName, isAdaptiveLogo } = experienceSettings
    ? getPlatformBrand(experienceSettings, theme)
    : { logoUrl: undefined, brandName: undefined, isAdaptiveLogo: false };
  const title = t('account_center.page.title');

  return (
    <header className={classNames(styles.header, layoutClassNames.pageHeader)}>
      <div className={styles.left}>
        {logoUrl && (
          <img
            className={classNames(styles.logo, isAdaptiveLogo && 'theme-adaptive-logo')}
            src={logoUrl}
            alt={brandName ?? 'logo'}
          />
        )}
        {brandName ? (
          <>
            <span className={styles.brandName}>{brandName}</span>
            <div className={styles.divider} />
            <span className={styles.pageTitle}>{title}</span>
          </>
        ) : (
          <>
            {logoUrl && <div className={styles.divider} />}
            <span className={styles.brandName}>{title}</span>
          </>
        )}
      </div>
      <UserMenu />
    </header>
  );
};

export default PageHeader;
