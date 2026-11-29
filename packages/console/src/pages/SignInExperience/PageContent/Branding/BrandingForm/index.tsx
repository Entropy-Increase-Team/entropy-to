import { generateDarkColor } from '@logto/core-kit';
import { appearancePresetDefaults, Theme } from '@logto/schemas';
import { useMemo, useCallback, useEffect } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import LogoAndFavicon from '@/components/ImageInputs/LogoAndFavicon';
import { isCloud } from '@/consts/env';
import Button from '@/ds-components/Button';
import Card from '@/ds-components/Card';
import ColorPicker from '@/ds-components/ColorPicker';
import FormField from '@/ds-components/FormField';
import Switch from '@/ds-components/Switch';
import TextInput from '@/ds-components/TextInput';
import useCurrentTenantScopes from '@/hooks/use-current-tenant-scopes';

import useBrandingEntitlements from '../../../hooks/use-branding-entitlements';
import type { SignInExperienceForm } from '../../../types';
import FormSectionTitle from '../../components/FormSectionTitle';

import FooterBrandingFields from './FooterBrandingFields';
import HideLogtoBrandingField from './HideLogtoBrandingField';
import styles from './index.module.scss';

function BrandingForm() {
  const { t } = useTranslation(undefined, { keyPrefix: 'admin_console' });
  const {
    access: { isReadOnly },
  } = useCurrentTenantScopes();
  const {
    watch,
    register,
    unregister,
    setValue,
    control,
    formState: { errors, isDirty },
  } = useFormContext<SignInExperienceForm>();
  const { isHideLogtoBrandingAvailable, isHideLogtoBrandingEnabled } = useBrandingEntitlements();

  const isDarkModeEnabled = watch('color.isDarkModeEnabled');
  const primaryColor = watch('color.primaryColor');
  const darkPrimaryColor = watch('color.darkPrimaryColor');
  const currentPreset = watch('appearance.preset') ?? 'entropy';
  const presetColorDefaults = appearancePresetDefaults[currentPreset].color;

  const calculatedDarkPrimaryColor = useMemo(() => {
    return generateDarkColor(primaryColor);
  }, [primaryColor]);

  const handleResetColor = useCallback(() => {
    setValue('color.darkPrimaryColor', calculatedDarkPrimaryColor, { shouldDirty: true });
  }, [calculatedDarkPrimaryColor, setValue]);

  useEffect(() => {
    if (!isDirty) {
      return;
    }

    // If it's enabled, the original dark mode color won't change, users need to click "reset".
    if (!isDarkModeEnabled && calculatedDarkPrimaryColor !== darkPrimaryColor) {
      handleResetColor();
    }
  }, [calculatedDarkPrimaryColor, darkPrimaryColor, handleResetColor, isDarkModeEnabled, isDirty]);

  useEffect(() => {
    if (!isHideLogtoBrandingAvailable) {
      unregister('hideLogtoBranding');
    }
  }, [isHideLogtoBrandingAvailable, unregister]);

  const showCustomFooterDesigner = !isCloud || isHideLogtoBrandingEnabled;

  return (
    <Card>
      <FormSectionTitle title="branding.title" />
      <FormField title="sign_in_exp.branding.brand_name">
        <Controller
          name="branding.brandName"
          control={control}
          rules={{ maxLength: 64 }}
          render={({ field: { value, onChange } }) => (
            <TextInput
              maxLength={64}
              placeholder={t('sign_in_exp.branding.brand_name_placeholder')}
              value={value ?? ''}
              error={errors.branding?.brandName?.message ?? Boolean(errors.branding?.brandName)}
              onChange={onChange}
            />
          )}
        />
      </FormField>
      <FormField title="sign_in_exp.branding.tagline">
        <Controller
          name="branding.tagline"
          control={control}
          rules={{ maxLength: 160 }}
          render={({ field: { value, onChange } }) => (
            <TextInput
              maxLength={160}
              placeholder={t('sign_in_exp.branding.tagline_placeholder')}
              value={value ?? ''}
              error={errors.branding?.tagline?.message ?? Boolean(errors.branding?.tagline)}
              onChange={onChange}
            />
          )}
        />
      </FormField>
      <FormField title="sign_in_exp.color.primary_color">
        <Controller
          name="color.primaryColor"
          control={control}
          render={({ field: { name, onChange, value } }) => (
            <ColorPicker name={name} value={value} onChange={onChange} />
          )}
        />
      </FormField>
      <FormField title="sign_in_exp.color.link_color">
        <Controller
          name="color.linkColor"
          control={control}
          render={({ field: { name, onChange, value } }) => (
            <ColorPicker
              name={name}
              value={value ?? presetColorDefaults.linkColor}
              onChange={onChange}
            />
          )}
        />
      </FormField>
      <LogoAndFavicon
        control={control}
        register={register}
        theme={Theme.Light}
        type="company_logo"
        logo={{ name: 'branding.logoUrl', error: errors.branding?.logoUrl }}
        favicon={{
          name: 'branding.favicon',
          error: errors.branding?.favicon,
        }}
      />
      <FormField title="sign_in_exp.color.dark_mode">
        <Switch
          label={t('sign_in_exp.color.dark_mode_description')}
          {...register('color.isDarkModeEnabled')}
        />
      </FormField>
      {isDarkModeEnabled && (
        <>
          <FormField title="sign_in_exp.color.dark_primary_color">
            <Controller
              name="color.darkPrimaryColor"
              control={control}
              render={({ field: { onChange, value } }) => (
                <ColorPicker value={value} onChange={onChange} />
              )}
            />
            {!isReadOnly && calculatedDarkPrimaryColor !== darkPrimaryColor && (
              <div className={styles.darkModeTip}>
                {t('sign_in_exp.color.dark_mode_reset_tip')}
                <Button
                  type="text"
                  size="small"
                  title="sign_in_exp.color.reset"
                  onClick={handleResetColor}
                />
              </div>
            )}
          </FormField>
          <FormField title="sign_in_exp.color.dark_link_color">
            <Controller
              name="color.darkLinkColor"
              control={control}
              render={({ field: { onChange, value } }) => (
                <ColorPicker
                  value={value ?? presetColorDefaults.darkLinkColor}
                  onChange={onChange}
                />
              )}
            />
          </FormField>
          <LogoAndFavicon
            control={control}
            register={register}
            theme={Theme.Dark}
            type="company_logo"
            logo={{ name: 'branding.darkLogoUrl', error: errors.branding?.darkLogoUrl }}
            favicon={{
              name: 'branding.darkFavicon',
              error: errors.branding?.darkFavicon,
            }}
          />
          <FormField title="sign_in_exp.branding.adaptive_logo">
            <Controller
              name="branding.adaptiveLogo"
              control={control}
              render={({ field: { value, onChange } }) => (
                <Switch
                  label={t('sign_in_exp.branding.adaptive_logo_description')}
                  checked={Boolean(value)}
                  onChange={(event) => {
                    onChange(event.currentTarget.checked);
                  }}
                />
              )}
            />
          </FormField>
        </>
      )}
      {showCustomFooterDesigner ? (
        <FooterBrandingFields isDarkModeEnabled={isDarkModeEnabled} />
      ) : (
        <HideLogtoBrandingField
          variant={isHideLogtoBrandingAvailable ? 'switch' : 'oss-upsell'}
          isEnabled={isHideLogtoBrandingEnabled}
        />
      )}
    </Card>
  );
}

export default BrandingForm;
