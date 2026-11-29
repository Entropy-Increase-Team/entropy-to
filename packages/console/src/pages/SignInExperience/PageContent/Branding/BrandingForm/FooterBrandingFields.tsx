import { type FooterBrandingMode } from '@logto/schemas';
import { useCallback } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import FormField from '@/ds-components/FormField';
import RadioGroup, { Radio } from '@/ds-components/RadioGroup';
import TextInput from '@/ds-components/TextInput';
import { httpUriValidator } from '@/utils/validator';

import type { SignInExperienceForm } from '../../../types';

type Props = {
  readonly isDarkModeEnabled: boolean;
};

function FooterBrandingFields({ isDarkModeEnabled }: Props) {
  const { t } = useTranslation(undefined, { keyPrefix: 'admin_console' });
  const {
    watch,
    setValue,
    control,
    formState: { errors },
  } = useFormContext<SignInExperienceForm>();

  const footerBrandingMode = watch('branding.footerBranding')?.mode ?? 'hidden';

  const handleFooterModeChange = useCallback(
    (nextMode: string) => {
      // eslint-disable-next-line no-restricted-syntax -- RadioGroup emits string union of our FooterBrandingMode options
      const mode = nextMode as FooterBrandingMode;
      setValue('branding.footerBranding.mode', mode, { shouldDirty: true });
      setValue('hideLogtoBranding', mode !== 'logto', { shouldDirty: true });
    },
    [setValue]
  );

  const validateOptionalHttpUrl = useCallback(
    (value?: string) => !value || httpUriValidator(value) || t('errors.invalid_uri_format'),
    [t]
  );

  return (
    <>
      <FormField title="sign_in_exp.branding.footer_branding">
        <RadioGroup
          type="small"
          name="footerBrandingMode"
          value={footerBrandingMode}
          onChange={handleFooterModeChange}
        >
          <Radio value="hidden" title="sign_in_exp.branding.footer_branding_hidden" />
          <Radio value="custom" title="sign_in_exp.branding.footer_branding_custom" />
          <Radio value="logto" title="sign_in_exp.branding.footer_branding_logto" />
        </RadioGroup>
      </FormField>
      {footerBrandingMode === 'custom' && (
        <>
          <FormField title="sign_in_exp.branding.footer_text">
            <Controller
              name="branding.footerBranding.text"
              control={control}
              rules={{ maxLength: 120 }}
              render={({ field: { value, onChange } }) => (
                <TextInput
                  maxLength={120}
                  placeholder={t('sign_in_exp.branding.footer_text_placeholder')}
                  value={value ?? ''}
                  error={
                    errors.branding?.footerBranding?.text?.message ??
                    Boolean(errors.branding?.footerBranding?.text)
                  }
                  onChange={onChange}
                />
              )}
            />
          </FormField>
          <FormField title="sign_in_exp.branding.footer_link_url">
            <Controller
              name="branding.footerBranding.linkUrl"
              control={control}
              rules={{ validate: validateOptionalHttpUrl }}
              render={({ field: { value, onChange } }) => (
                <TextInput
                  placeholder="https://"
                  value={value ?? ''}
                  error={errors.branding?.footerBranding?.linkUrl?.message}
                  onChange={onChange}
                />
              )}
            />
          </FormField>
          <FormField title="sign_in_exp.branding.footer_logo_url">
            <Controller
              name="branding.footerBranding.logoUrl"
              control={control}
              rules={{ validate: validateOptionalHttpUrl }}
              render={({ field: { value, onChange } }) => (
                <TextInput
                  placeholder="https://"
                  value={value ?? ''}
                  error={errors.branding?.footerBranding?.logoUrl?.message}
                  onChange={onChange}
                />
              )}
            />
          </FormField>
          {isDarkModeEnabled && (
            <FormField title="sign_in_exp.branding.footer_dark_logo_url">
              <Controller
                name="branding.footerBranding.darkLogoUrl"
                control={control}
                rules={{ validate: validateOptionalHttpUrl }}
                render={({ field: { value, onChange } }) => (
                  <TextInput
                    placeholder="https://"
                    value={value ?? ''}
                    error={errors.branding?.footerBranding?.darkLogoUrl?.message}
                    onChange={onChange}
                  />
                )}
              />
            </FormField>
          )}
          <FormField title="sign_in_exp.branding.footer_icp_record">
            <Controller
              name="branding.footerBranding.icpRecord"
              control={control}
              rules={{ maxLength: 80 }}
              render={({ field: { value, onChange } }) => (
                <TextInput
                  maxLength={80}
                  placeholder={t('sign_in_exp.branding.footer_icp_record_placeholder')}
                  value={value ?? ''}
                  error={
                    errors.branding?.footerBranding?.icpRecord?.message ??
                    Boolean(errors.branding?.footerBranding?.icpRecord)
                  }
                  onChange={onChange}
                />
              )}
            />
          </FormField>
          <FormField title="sign_in_exp.branding.footer_icp_url">
            <Controller
              name="branding.footerBranding.icpUrl"
              control={control}
              rules={{ validate: validateOptionalHttpUrl }}
              render={({ field: { value, onChange } }) => (
                <TextInput
                  placeholder="https://"
                  value={value ?? ''}
                  error={errors.branding?.footerBranding?.icpUrl?.message}
                  onChange={onChange}
                />
              )}
            />
          </FormField>
        </>
      )}
    </>
  );
}

export default FooterBrandingFields;
