import { appearancePresetDefaults, type AppearancePreset } from '@logto/schemas';
import classNames from 'classnames';
import { useTranslation } from 'react-i18next';

import FormField from '@/ds-components/FormField';

import styles from './index.module.scss';

const presetOptions: ReadonlyArray<{
  value: AppearancePreset;
  titleKey: 'preset_entropy' | 'preset_classic' | 'preset_minimal';
  descriptionKey:
    | 'preset_entropy_description'
    | 'preset_classic_description'
    | 'preset_minimal_description';
}> = [
  {
    value: 'entropy',
    titleKey: 'preset_entropy',
    descriptionKey: 'preset_entropy_description',
  },
  {
    value: 'classic',
    titleKey: 'preset_classic',
    descriptionKey: 'preset_classic_description',
  },
  {
    value: 'minimal',
    titleKey: 'preset_minimal',
    descriptionKey: 'preset_minimal_description',
  },
];

type Props = {
  readonly selectedPreset: AppearancePreset;
  readonly isDisabled: boolean;
  readonly onSelect: (preset: AppearancePreset) => void;
};

function PresetSelectorField({ selectedPreset, isDisabled, onSelect }: Props) {
  const { t } = useTranslation(undefined, { keyPrefix: 'admin_console' });

  return (
    <FormField title="sign_in_exp.appearance.preset">
      <div className={styles.presetGrid}>
        {presetOptions.map(({ value, titleKey, descriptionKey }) => {
          const defaults = appearancePresetDefaults[value];
          const isSelected = selectedPreset === value;

          return (
            <button
              key={value}
              type="button"
              disabled={isDisabled}
              className={classNames(styles.presetCard, isSelected && styles.selected)}
              onClick={() => {
                onSelect(value);
              }}
            >
              <div
                className={styles.presetSwatch}
                style={{ background: defaults.background.lightColor }}
              >
                <span
                  className={styles.swatchCard}
                  style={{
                    background: defaults.surface.lightCardColor,
                    borderColor: defaults.color.linkColor,
                  }}
                >
                  <span
                    className={styles.swatchButton}
                    style={{ background: defaults.color.primaryColor }}
                  />
                </span>
              </div>
              <div className={styles.presetTitle}>{t(`sign_in_exp.appearance.${titleKey}`)}</div>
              <div className={styles.presetDescription}>
                {t(`sign_in_exp.appearance.${descriptionKey}`)}
              </div>
            </button>
          );
        })}
      </div>
    </FormField>
  );
}

export default PresetSelectorField;
