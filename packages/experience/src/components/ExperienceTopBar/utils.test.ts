import { resolveSignInExperienceAppearance, Theme } from '@logto/schemas';

import { mockSignInExperienceSettings } from '@/__mocks__/logto';
import { type SignInExperienceResponse } from '@/types';

import { resolveTopBarBrand } from './utils';

const buildSettings = (
  overrides: Partial<SignInExperienceResponse> = {}
): SignInExperienceResponse => ({
  ...mockSignInExperienceSettings,
  color: { ...mockSignInExperienceSettings.color, isDarkModeEnabled: true },
  branding: { logoUrl: 'https://cdn.example.com/app.svg', brandName: 'Open Platform' },
  appearance: {},
  ...overrides,
});

const resolve = (experienceSettings: SignInExperienceResponse, theme = Theme.Light) =>
  resolveTopBarBrand({
    experienceSettings,
    resolvedAppearance: resolveSignInExperienceAppearance(
      experienceSettings.appearance,
      experienceSettings.branding
    ),
    theme,
  });

describe('resolveTopBarBrand', () => {
  it('uses the tenant top bar brand the server resolved, not the card branding', () => {
    const settings = buildSettings({
      topBarBranding: { logoUrl: 'https://cdn.example.com/tenant.svg', brandName: 'Entropy' },
    });

    expect(resolve(settings)).toEqual({
      logoUrl: 'https://cdn.example.com/tenant.svg',
      brandName: 'Entropy',
      isAdaptiveLogo: false,
    });
  });

  it('falls back to the previewed appearance and branding without a server value', () => {
    const settings = buildSettings({ appearance: { topBar: { brandName: 'Entropy' } } });

    expect(resolve(settings)).toEqual({
      logoUrl: 'https://cdn.example.com/app.svg',
      brandName: 'Entropy',
      isAdaptiveLogo: false,
    });
  });

  it('picks the dark logo in dark mode and inverts a light-only adaptive logo', () => {
    expect(
      resolve(
        buildSettings({
          topBarBranding: {
            logoUrl: 'https://cdn.example.com/light.svg',
            darkLogoUrl: 'https://cdn.example.com/dark.svg',
          },
        }),
        Theme.Dark
      )
    ).toMatchObject({ logoUrl: 'https://cdn.example.com/dark.svg', isAdaptiveLogo: false });

    expect(
      resolve(
        buildSettings({
          branding: { adaptiveLogo: true },
          topBarBranding: { logoUrl: 'https://cdn.example.com/light.svg' },
        }),
        Theme.Dark
      )
    ).toMatchObject({ logoUrl: 'https://cdn.example.com/light.svg', isAdaptiveLogo: true });
  });

  it('returns nothing when the top bar is turned off', () => {
    expect(resolve(buildSettings({ appearance: { topBar: { enabled: false } } }))).toBeUndefined();
  });
});
