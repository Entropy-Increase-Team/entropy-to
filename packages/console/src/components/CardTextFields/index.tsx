import { languages as uiLanguageNameMapping, type LanguageTag } from '@logto/language-kit';
import { type AdminConsoleKey } from '@logto/phrases';
import { type LocalizedText, type SignInExperienceAppearance } from '@logto/schemas';
import { useCallback, useMemo, useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import FormField from '@/ds-components/FormField';
import Select from '@/ds-components/Select';
import TextInput from '@/ds-components/TextInput';
import useUiLanguages from '@/hooks/use-ui-languages';

import styles from './index.module.scss';

type CardTextKey = keyof NonNullable<SignInExperienceAppearance['card']>;

/** Any branding form whose values include the sign-in experience appearance. */
type FormWithAppearance = {
  appearance: SignInExperienceAppearance;
};

const maxLength: Record<CardTextKey, number> = {
  signInTitle: 80,
  registerTitle: 80,
  subtitle: 160,
};

const preferredDefaultLanguage = 'zh-CN';

/**
 * Removes the language when its text is cleared, and the whole map when no language is left, so
 * an untouched card saves nothing and a cleared one falls back to the default text again.
 */
const setLocalizedText = (
  texts: LocalizedText | undefined,
  language: LanguageTag,
  value: string
): LocalizedText | undefined => {
  const { [language]: _previous, ...others } = texts ?? {};
  const next: LocalizedText = value.trim() ? { ...others, [language]: value } : others;

  return Object.keys(next).length > 0 ? next : undefined;
};

type Props = {
  readonly isReadOnly?: boolean;
};

/**
 * Per-language editor of the sign-in card title (sign-in and create account pages) and subtitle.
 * Shared by the tenant, application, and organization branding forms.
 */
function CardTextFields({ isReadOnly }: Props) {
  const { t } = useTranslation(undefined, { keyPrefix: 'admin_console' });
  const { watch, setValue } = useFormContext<FormWithAppearance>();
  const { languages } = useUiLanguages();
  const card = watch('appearance.card');

  const configuredLanguages = useMemo(
    () =>
      languages.filter((language) =>
        [card?.signInTitle, card?.registerTitle, card?.subtitle].some((texts) =>
          Boolean(texts?.[language]?.trim())
        )
      ),
    [card, languages]
  );

  const [language, setLanguage] = useState<LanguageTag>(
    () =>
      configuredLanguages[0] ??
      (languages.includes(preferredDefaultLanguage) ? preferredDefaultLanguage : 'en')
  );

  const handleChange = useCallback(
    (key: CardTextKey, value: string) => {
      setValue(`appearance.card.${key}`, setLocalizedText(card?.[key], language, value), {
        shouldDirty: true,
      });
    },
    [card, language, setValue]
  );

  const renderInput = (key: CardTextKey, title: AdminConsoleKey, placeholder: string) => (
    <FormField title={title}>
      <TextInput
        maxLength={maxLength[key]}
        placeholder={placeholder}
        value={card?.[key]?.[language] ?? ''}
        readOnly={isReadOnly}
        onChange={({ currentTarget: { value } }) => {
          handleChange(key, value);
        }}
      />
    </FormField>
  );

  return (
    <FormField
      title="sign_in_exp.appearance.card_text"
      tip={t('sign_in_exp.appearance.card_text_tip')}
    >
      <div className={styles.container}>
        <div className={styles.languageRow}>
          <Select
            className={styles.languageSelect}
            value={language}
            options={languages.map((value) => ({
              value,
              title: uiLanguageNameMapping[value],
            }))}
            onChange={(value) => {
              if (value) {
                setLanguage(value);
              }
            }}
          />
          {configuredLanguages.length > 0 && (
            <span className={styles.configured}>
              {t('sign_in_exp.appearance.card_text_configured', {
                languages: configuredLanguages.map((tag) => uiLanguageNameMapping[tag]).join(', '),
              })}
            </span>
          )}
        </div>
        <div className={styles.twoColumns}>
          {renderInput(
            'signInTitle',
            'sign_in_exp.appearance.card_sign_in_title',
            t('sign_in_exp.appearance.card_title_placeholder')
          )}
          {renderInput(
            'registerTitle',
            'sign_in_exp.appearance.card_register_title',
            t('sign_in_exp.appearance.card_title_placeholder')
          )}
        </div>
        {renderInput(
          'subtitle',
          'sign_in_exp.appearance.card_subtitle',
          t('sign_in_exp.appearance.card_subtitle_placeholder')
        )}
      </div>
    </FormField>
  );
}

export default CardTextFields;
