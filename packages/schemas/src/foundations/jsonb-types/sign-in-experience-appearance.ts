import { hexColorRegEx } from '@logto/core-kit';
import { languageTagGuard } from '@logto/language-kit';
import { z } from 'zod';

import { Theme } from '../../types/theme.js';

const httpUrlGuard = z
  .string()
  .url()
  .refine((value) => {
    try {
      const { protocol } = new URL(value);

      return protocol === 'https:' || protocol === 'http:';
    } catch {
      return false;
    }
  }, 'URL must use http or https protocol');

const httpsUrlGuard = z
  .string()
  .url()
  .refine((value) => {
    try {
      return new URL(value).protocol === 'https:';
    } catch {
      return false;
    }
  }, 'URL must use https protocol');

const blockedAssetProtocols = new Set(
  ['javascript', 'vbscript', 'data', 'blob'].map((scheme) => `${scheme}:`)
);

const nonExecutableUrlGuard = z
  .string()
  .url()
  .refine((value) => {
    try {
      const { protocol } = new URL(value);

      return !blockedAssetProtocols.has(protocol);
    } catch {
      return false;
    }
  }, 'Unsafe URL protocol');

const fontFamilyItemRegex =
  /^(?:[\p{L}\p{N}_-]+(?: [\p{L}\p{N}_-]+)*|'[\p{L}\p{N} _-]+'|"[\p{L}\p{N} _-]+")$/u;

export const isSafeFontFamilyList = (value: string): boolean => {
  if (/[\n\r]/.test(value)) {
    return false;
  }

  const items = value.split(',').map((item) => item.trim());

  return (
    items.length > 0 && items.every((item) => item.length > 0 && fontFamilyItemRegex.test(item))
  );
};

export const colorGuard = z.object({
  primaryColor: z.string().regex(hexColorRegEx),
  isDarkModeEnabled: z.boolean(),
  darkPrimaryColor: z.string().regex(hexColorRegEx),
  /** Optional independent accent color for links and focus rings in light mode. */
  linkColor: z.string().regex(hexColorRegEx).optional(),
  /** Optional independent accent color for links and focus rings in dark mode. */
  darkLinkColor: z.string().regex(hexColorRegEx).optional(),
  /** Optional explicit foreground color for primary buttons in light mode (auto-computed if omitted). */
  primaryForegroundColor: z.string().regex(hexColorRegEx).optional(),
  /** Optional explicit foreground color for primary buttons in dark mode (auto-computed if omitted). */
  darkPrimaryForegroundColor: z.string().regex(hexColorRegEx).optional(),
});

export type Color = z.infer<typeof colorGuard>;

export const partialColorGuard = colorGuard.partial();

export type PartialColor = Partial<Color>;

export const footerBrandingModeGuard = z.enum(['hidden', 'custom', 'logto']);

export type FooterBrandingMode = z.infer<typeof footerBrandingModeGuard>;

export const footerBrandingGuard = z.object({
  mode: footerBrandingModeGuard,
  text: z.string().max(120).optional(),
  linkUrl: httpUrlGuard.optional(),
  logoUrl: httpUrlGuard.optional(),
  darkLogoUrl: httpUrlGuard.optional(),
  icpRecord: z.string().max(80).optional(),
  icpUrl: httpUrlGuard.optional(),
});

export type FooterBranding = z.infer<typeof footerBrandingGuard>;

export const brandingGuard = z
  .object({
    logoUrl: nonExecutableUrlGuard,
    darkLogoUrl: nonExecutableUrlGuard,
    favicon: nonExecutableUrlGuard,
    darkFavicon: nonExecutableUrlGuard,
    brandName: z.string().max(64),
    tagline: z.string().max(160),
    adaptiveLogo: z.boolean(),
    footerBranding: footerBrandingGuard,
  })
  .partial();

export type Branding = z.infer<typeof brandingGuard>;

/** Maps a theme to the key of the logo URL in the {@link Branding} object. */
export const themeToLogoKey = Object.freeze({
  [Theme.Light]: 'logoUrl',
  [Theme.Dark]: 'darkLogoUrl',
} satisfies Record<Theme, keyof Branding>);

export const appearancePresetGuard = z.enum(['entropy', 'classic', 'minimal']);
export type AppearancePreset = z.infer<typeof appearancePresetGuard>;

export const appearanceLayoutGuard = z.enum([
  'centered',
  'framed',
  'split-left',
  'split-right',
  'minimal',
]);
export type AppearanceLayout = z.infer<typeof appearanceLayoutGuard>;

export const appearanceHeaderAlignmentGuard = z.enum(['center', 'left']);
export type AppearanceHeaderAlignment = z.infer<typeof appearanceHeaderAlignmentGuard>;

export const appearanceCardWidthGuard = z.enum(['compact', 'default', 'wide']);
export type AppearanceCardWidth = z.infer<typeof appearanceCardWidthGuard>;

export const appearanceBackgroundTypeGuard = z.enum([
  'solid',
  'tech-grid',
  'subtle-gradient',
  'image',
]);
export type AppearanceBackgroundType = z.infer<typeof appearanceBackgroundTypeGuard>;

export const appearanceCardRadiusGuard = z.enum(['none', 'sm', 'md', 'lg', 'xl']);
export type AppearanceCardRadius = z.infer<typeof appearanceCardRadiusGuard>;

export const appearanceControlRadiusGuard = z.enum(['none', 'sm', 'md', 'lg', 'pill']);
export type AppearanceControlRadius = z.infer<typeof appearanceControlRadiusGuard>;

export const appearanceShadowGuard = z.enum(['none', 'whisper', 'elevated']);
export type AppearanceShadow = z.infer<typeof appearanceShadowGuard>;

export const appearanceDensityGuard = z.enum(['compact', 'default', 'comfortable']);
export type AppearanceDensity = z.infer<typeof appearanceDensityGuard>;

export const appearanceFontPresetGuard = z.enum(['noto-sans-sc', 'system', 'inter', 'custom']);
export type AppearanceFontPreset = z.infer<typeof appearanceFontPresetGuard>;

/** A text per language tag, such as `{ "en": "Welcome", "zh-CN": "欢迎" }`. */
const localizedTextGuard = (maxLength: number) =>
  z.record(languageTagGuard, z.string().max(maxLength));

export type LocalizedText = z.infer<ReturnType<typeof localizedTextGuard>>;

export const signInExperienceAppearanceGuard = z
  .object({
    preset: appearancePresetGuard,
    layout: appearanceLayoutGuard,
    headerAlignment: appearanceHeaderAlignmentGuard,
    cardWidth: appearanceCardWidthGuard,
    topBar: z
      .object({
        enabled: z.boolean(),
        showThemeToggle: z.boolean(),
        homeUrl: httpUrlGuard,
        homeLabel: z.string().max(40),
        /**
         * The top bar shows the tenant (platform) identity, independently of the sign-in card. Each
         * field falls back to the tenant branding when unset, and application or organization
         * branding never changes the top bar.
         */
        logoUrl: nonExecutableUrlGuard,
        darkLogoUrl: nonExecutableUrlGuard,
        brandName: z.string().max(64),
      })
      .partial(),
    /**
     * Text of the sign-in card, per language. A language without a value uses the default text.
     * Application and organization branding can override it.
     */
    card: z
      .object({
        signInTitle: localizedTextGuard(80),
        registerTitle: localizedTextGuard(80),
        subtitle: localizedTextGuard(160),
      })
      .partial(),
    background: z
      .object({
        type: appearanceBackgroundTypeGuard,
        lightColor: z.string().regex(hexColorRegEx),
        darkColor: z.string().regex(hexColorRegEx),
        imageUrl: httpUrlGuard,
        darkImageUrl: httpUrlGuard,
        overlayOpacity: z.number().min(0).max(0.85),
      })
      .partial(),
    hero: z
      .object({
        badge: z.string().max(40),
        title: z.string().max(80),
        description: z.string().max(240),
        imageUrl: httpUrlGuard,
        darkImageUrl: httpUrlGuard,
      })
      .partial(),
    surface: z
      .object({
        lightCardColor: z.string().regex(hexColorRegEx),
        darkCardColor: z.string().regex(hexColorRegEx),
        cardRadius: appearanceCardRadiusGuard,
        controlRadius: appearanceControlRadiusGuard,
        shadow: appearanceShadowGuard,
        density: appearanceDensityGuard,
        darkTopHighlight: z.boolean(),
      })
      .partial(),
    typography: z
      .object({
        fontPreset: appearanceFontPresetGuard,
        customFontFamily: z
          .string()
          .max(120)
          .refine(isSafeFontFamilyList, 'Invalid CSS font-family list'),
        customFontStylesheetUrl: httpsUrlGuard,
      })
      .partial(),
    motion: z
      .object({
        reduced: z.boolean(),
        errorShake: z.boolean(),
      })
      .partial(),
  })
  .partial();

export type SignInExperienceAppearance = z.infer<typeof signInExperienceAppearanceGuard>;
