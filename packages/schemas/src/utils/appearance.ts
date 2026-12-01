import { generateBrandColorStates } from '@logto/core-kit';

import {
  type AppearancePreset,
  type Branding,
  type Color,
  type FooterBranding,
  type LocalizedText,
  type SignInExperienceAppearance,
} from '../foundations/jsonb-types/sign-in-experience.js';
import { Theme } from '../types/theme.js';

import {
  type AppearancePresetDefaults,
  type ResolvedAppearance,
  appearancePresetDefaults,
  cardRadiusPx,
  cardShadowMap,
  cardWidthPx,
  controlRadiusPx,
  defaultMonoFontFamily,
  fontFamilyByPreset,
} from './appearance-presets.js';

export {
  appearancePresetDefaults,
  type AppearancePresetDefaults,
  type ResolvedAppearance,
} from './appearance-presets.js';

export const resolveFooterBranding = (
  branding?: Branding,
  hideLogtoBranding?: boolean
): FooterBranding => {
  if (branding?.footerBranding) {
    return branding.footerBranding;
  }

  return {
    mode: hideLogtoBranding === false ? 'logto' : 'hidden',
  };
};

const resolveTopBar = (
  topBar: SignInExperienceAppearance['topBar'],
  defaults: AppearancePresetDefaults['topBar']
): ResolvedAppearance['topBar'] => ({
  enabled: topBar?.enabled ?? defaults.enabled,
  showThemeToggle: topBar?.showThemeToggle ?? defaults.showThemeToggle,
  homeUrl: topBar?.homeUrl,
  homeLabel: topBar?.homeLabel,
  logoUrl: topBar?.logoUrl,
  darkLogoUrl: topBar?.darkLogoUrl,
  brandName: topBar?.brandName,
});

const resolveCard = (card: SignInExperienceAppearance['card']): ResolvedAppearance['card'] => ({
  signInTitle: card?.signInTitle,
  registerTitle: card?.registerTitle,
  subtitle: card?.subtitle,
});

const resolveBackground = (
  background: SignInExperienceAppearance['background'],
  defaults: AppearancePresetDefaults['background']
): ResolvedAppearance['background'] => ({
  type: background?.type ?? defaults.type,
  lightColor: background?.lightColor ?? defaults.lightColor,
  darkColor: background?.darkColor ?? defaults.darkColor,
  imageUrl: background?.imageUrl,
  darkImageUrl: background?.darkImageUrl,
  overlayOpacity: background?.overlayOpacity ?? defaults.overlayOpacity,
});

const resolveHero = (hero: SignInExperienceAppearance['hero']): ResolvedAppearance['hero'] => ({
  badge: hero?.badge,
  title: hero?.title,
  description: hero?.description,
  imageUrl: hero?.imageUrl,
  darkImageUrl: hero?.darkImageUrl,
});

const resolveSurface = (
  surface: SignInExperienceAppearance['surface'],
  defaults: AppearancePresetDefaults['surface']
): ResolvedAppearance['surface'] => ({
  lightCardColor: surface?.lightCardColor ?? defaults.lightCardColor,
  darkCardColor: surface?.darkCardColor ?? defaults.darkCardColor,
  cardRadius: surface?.cardRadius ?? defaults.cardRadius,
  controlRadius: surface?.controlRadius ?? defaults.controlRadius,
  shadow: surface?.shadow ?? defaults.shadow,
  density: surface?.density ?? defaults.density,
  darkTopHighlight: surface?.darkTopHighlight ?? defaults.darkTopHighlight,
});

const resolveTypography = (
  typography: SignInExperienceAppearance['typography'],
  defaults: AppearancePresetDefaults['typography']
): ResolvedAppearance['typography'] => ({
  fontPreset: typography?.fontPreset ?? defaults.fontPreset,
  customFontFamily: typography?.customFontFamily,
  customFontStylesheetUrl: typography?.customFontStylesheetUrl,
});

const resolveMotion = (
  motion: SignInExperienceAppearance['motion'],
  defaults: AppearancePresetDefaults['motion']
): ResolvedAppearance['motion'] => ({
  reduced: motion?.reduced ?? defaults.reduced,
  errorShake: motion?.errorShake ?? defaults.errorShake,
});

export const resolveSignInExperienceAppearance = (
  appearance?: SignInExperienceAppearance,
  branding?: Branding,
  hideLogtoBranding?: boolean
): ResolvedAppearance => {
  const preset: AppearancePreset = appearance?.preset ?? 'entropy';
  const defaults = appearancePresetDefaults[preset];

  return {
    preset,
    layout: appearance?.layout ?? defaults.layout,
    headerAlignment: appearance?.headerAlignment ?? defaults.headerAlignment,
    cardWidth: appearance?.cardWidth ?? defaults.cardWidth,
    topBar: resolveTopBar(appearance?.topBar, defaults.topBar),
    card: resolveCard(appearance?.card),
    background: resolveBackground(appearance?.background, defaults.background),
    hero: resolveHero(appearance?.hero),
    surface: resolveSurface(appearance?.surface, defaults.surface),
    typography: resolveTypography(appearance?.typography, defaults.typography),
    motion: resolveMotion(appearance?.motion, defaults.motion),
    footerBranding: resolveFooterBranding(branding, hideLogtoBranding),
  };
};

/**
 * Fonts served by the sign-in experience itself (from `@fontsource-variable/*`, bundled at build
 * time under `/fonts`), so the hosted pages never depend on a third-party font CDN.
 */
export const selfHostedFontStylesheets = Object.freeze({
  notoSansSc: '/fonts/noto-sans-sc/index.css',
  inter: '/fonts/inter/index.css',
  jetbrainsMono: '/fonts/jetbrains-mono/index.css',
});

/** The stylesheets to load for the font preset: self-hosted fonts, or the custom stylesheet. */
export const getAppearanceFontStylesheetUrls = (
  typography: ResolvedAppearance['typography']
): string[] => {
  if (typography.fontPreset === 'custom') {
    return typography.customFontStylesheetUrl ? [typography.customFontStylesheetUrl] : [];
  }

  if (typography.fontPreset === 'noto-sans-sc') {
    return [selfHostedFontStylesheets.notoSansSc, selfHostedFontStylesheets.jetbrainsMono];
  }

  if (typography.fontPreset === 'inter') {
    return [selfHostedFontStylesheets.inter, selfHostedFontStylesheets.jetbrainsMono];
  }

  return [];
};

const resolveFontFamily = (typography: ResolvedAppearance['typography']): string => {
  if (typography.fontPreset === 'custom' && typography.customFontFamily) {
    return `${typography.customFontFamily}, ${fontFamilyByPreset.system}`;
  }

  if (typography.fontPreset === 'custom') {
    return fontFamilyByPreset.system;
  }

  return fontFamilyByPreset[typography.fontPreset];
};

const resolvePrimaryBrand = (
  preset: AppearancePreset,
  colorConfig: Partial<Color> | undefined,
  isDark: boolean
) => {
  const presetColors = appearancePresetDefaults[preset].color;
  const primaryHex = isDark
    ? (colorConfig?.darkPrimaryColor ?? presetColors.darkPrimaryColor)
    : (colorConfig?.primaryColor ?? presetColors.primaryColor);
  const explicitForeground = isDark
    ? colorConfig?.darkPrimaryForegroundColor
    : colorConfig?.primaryForegroundColor;

  return generateBrandColorStates(primaryHex, isDark, explicitForeground);
};

const resolveLinkHex = (
  preset: AppearancePreset,
  brandDefault: string,
  colorConfig: Partial<Color> | undefined,
  isDark: boolean
): string => {
  const configured = isDark ? colorConfig?.darkLinkColor : colorConfig?.linkColor;

  if (configured) {
    return configured;
  }

  if (preset === 'classic') {
    return brandDefault;
  }

  const presetColors = appearancePresetDefaults[preset].color;

  return isDark ? presetColors.darkLinkColor : presetColors.linkColor;
};

const resolveCardShadow = (surface: ResolvedAppearance['surface'], isDark: boolean): string => {
  const shadowSpec = cardShadowMap[surface.shadow];

  if (!isDark) {
    return shadowSpec.light;
  }

  return surface.darkTopHighlight ? shadowSpec.darkHighlight : shadowSpec.dark;
};

export const buildAppearanceCssVariables = (
  resolved: ResolvedAppearance,
  colorConfig: Partial<Color> | undefined,
  theme: Theme
): Record<string, string> => {
  const isDark = theme === Theme.Dark;
  const brand = resolvePrimaryBrand(resolved.preset, colorConfig, isDark);
  const linkHex = resolveLinkHex(resolved.preset, brand.default, colorConfig, isDark);
  const linkStates = generateBrandColorStates(linkHex, isDark);
  const widthSpec = cardWidthPx[resolved.cardWidth];

  return {
    '--color-brand-default': brand.default,
    '--color-brand-hover': brand.hover,
    '--color-brand-pressed': brand.pressed,
    '--color-brand-loading': brand.loading,
    '--color-brand-foreground': brand.foreground,
    '--color-type-link': linkHex,
    '--color-ring': linkHex,
    '--color-overlay-brand-focused': linkStates.overlayFocused,
    '--color-overlay-brand-hover': linkStates.overlayHover,
    '--color-overlay-brand-pressed': linkStates.overlayPressed,
    '--color-bg-float-base': isDark
      ? resolved.background.darkColor
      : resolved.background.lightColor,
    '--color-bg-float': isDark ? resolved.surface.darkCardColor : resolved.surface.lightCardColor,
    '--radius': controlRadiusPx[resolved.surface.controlRadius],
    '--radius-card': cardRadiusPx[resolved.surface.cardRadius],
    '--card-outer-width': widthSpec.outer,
    '--card-inner-width': widthSpec.inner,
    '--color-shadow-card': resolveCardShadow(resolved.surface, isDark),
    '--font-family-sans': resolveFontFamily(resolved.typography),
    '--font-family-mono': defaultMonoFontFamily,
    '--bg-image-overlay-opacity': String(resolved.background.overlayOpacity),
  };
};

const serializeCssBlock = (selector: string, variables: Record<string, string>) => {
  const declarations = Object.entries(variables)
    .map(([key, value]) => `  ${key}: ${value};`)
    .join('\n');

  return `${selector} {\n${declarations}\n}`;
};

/**
 * Generates a self-contained CSS block for both `light` and `dark` themes, safe for
 * server-side injection into `<style data-appearance-tokens>` to eliminate first-paint FOUC.
 */
export const buildAppearanceStyleSheet = (
  resolved: ResolvedAppearance,
  colorConfig?: Partial<Color>
): string => {
  const lightVariables = buildAppearanceCssVariables(resolved, colorConfig, Theme.Light);
  const darkVariables = buildAppearanceCssVariables(resolved, colorConfig, Theme.Dark);

  return [
    serializeCssBlock('html[data-theme="light"] body, body.light', lightVariables),
    serializeCssBlock('html[data-theme="dark"] body, body.dark', darkVariables),
  ].join('\n');
};

export type TopBarBranding = {
  logoUrl?: string;
  darkLogoUrl?: string;
  brandName?: string;
};

/**
 * The trimmed value, or `undefined` when it is empty.
 *
 * Avoid runtime imports from `@silverhand/essentials` in this package: it is only a dev dependency,
 * so the production image (which prunes dev dependencies) cannot resolve it.
 */
const nonEmpty = (value?: string): string | undefined => {
  const trimmed = value?.trim();

  if (!trimmed) {
    return;
  }

  return trimmed;
};

/**
 * The brand of the top bar: its own logo and name, falling back to the given (tenant) branding.
 *
 * A top bar logo replaces the branding logo pair as a whole, so a dark branding logo never pairs
 * with an unrelated top bar logo.
 */
export const resolveTopBarBranding = (
  appearance?: SignInExperienceAppearance,
  branding?: Branding
): TopBarBranding => {
  const topBar = appearance?.topBar;
  const ownLogoUrl = nonEmpty(topBar?.logoUrl);
  const ownDarkLogoUrl = nonEmpty(topBar?.darkLogoUrl);
  const hasOwnLogo = Boolean(ownLogoUrl ?? ownDarkLogoUrl);

  return {
    logoUrl: hasOwnLogo ? ownLogoUrl : nonEmpty(branding?.logoUrl),
    darkLogoUrl: hasOwnLogo ? ownDarkLogoUrl : nonEmpty(branding?.darkLogoUrl),
    brandName: nonEmpty(topBar?.brandName) ?? nonEmpty(branding?.brandName),
  };
};

/**
 * Picks the text for a language from a per-language map: the exact tag first (case-insensitive),
 * then the same language without a region (`zh` for `zh-CN`) or, for a language without a region,
 * any regional variant (`en-US` for `en`). Returns `undefined` when nothing matches, so the caller
 * shows its default text. Two different regions never match each other.
 */
export const pickLocalizedText = (
  texts: LocalizedText | undefined,
  language: string
): string | undefined => {
  if (!texts) {
    return;
  }

  const entries = Object.entries(texts).filter(
    (entry): entry is [string, string] => typeof entry[1] === 'string' && entry[1].trim() !== ''
  );
  const normalized = language.toLowerCase();
  const exact = entries.find(([tag]) => tag.toLowerCase() === normalized);

  if (exact) {
    return exact[1].trim();
  }

  // Only fall back across regions when one side has no region, so `zh-TW` never shows `zh-CN` text.
  const [base = ''] = normalized.split('-');
  const sameLanguage = entries.find(([tag]) => {
    const lowerTag = tag.toLowerCase();
    return lowerTag === base || (!normalized.includes('-') && lowerTag.startsWith(`${base}-`));
  });

  return sameLanguage?.[1].trim();
};
