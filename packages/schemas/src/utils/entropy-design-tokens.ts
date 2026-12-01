/**
 * Entropy design tokens shared by the sign-in experience, the account center, and the built-in
 * appearance presets.
 *
 * The values mirror the "platform surface" tokens of `entropy-platform-web` (`app/globals.css` and
 * `design.md`), so the hosted sign-in pages look like part of the open platform. When a value
 * changes there, change it here; the experience package asserts that its SCSS palette
 * (`packages/experience/src/shared/scss/_colors.scss`) still matches these values.
 */

type ThemeTokens = {
  /** Page background behind cards and the top bar. */
  background: string;
  /** Card and panel surface. */
  surface: string;
  /** Slightly recessed surface, such as split layout hero panels. */
  surfaceSubtle: string;
  /** Popover and floating layer surface. */
  surfacePopover: string;
  /** Default body text. */
  foreground: string;
  /** Headings and emphasized text. */
  foregroundStrong: string;
  /** Secondary text, descriptions, and placeholders. */
  foregroundSoft: string;
  /** Tertiary text, such as hints and timestamps. */
  foregroundFaint: string;
  /** Primary call-to-action fill (monochrome). */
  primary: string;
  /** Text on top of the primary fill. */
  primaryForeground: string;
  /** Links and the keyboard focus ring. */
  link: string;
  /** Default hairline border, such as card outlines and dividers. */
  border: string;
  /** Form control border. */
  input: string;
  /** Hover and emphasized border. */
  borderStrong: string;
  info: string;
  danger: string;
  dangerForeground: string;
  success: string;
  warning: string;
  /** Resting card shadow. */
  shadowWhisper: string;
};

export type EntropyDesignTokens = {
  light: ThemeTokens;
  dark: ThemeTokens;
  /** Corner radius of form controls and buttons, in pixels. */
  controlRadiusPx: number;
  /** Corner radius of the sign-in card, in pixels (the platform's auth card uses 20px). */
  cardRadiusPx: number;
  /** Motion durations in milliseconds (transitions.dev five-step scale). */
  duration: {
    micro: number;
    quick: number;
    fast: number;
    medium: number;
    slow: number;
  };
  /** Default easing curve for entering and state transitions. */
  easeOut: string;
  /** Viewport breakpoints in pixels: below `tablet` is the phone layout. */
  breakpoint: {
    tablet: number;
    desktop: number;
  };
};

export const entropyDesignTokens: Readonly<EntropyDesignTokens> = Object.freeze({
  light: {
    background: '#f4f4f6',
    surface: '#ffffff',
    surfaceSubtle: '#f8f8fa',
    surfacePopover: '#ffffff',
    foreground: '#1c2024',
    foregroundStrong: '#090b0e',
    foregroundSoft: '#5c616a',
    foregroundFaint: '#68707a',
    primary: '#14171c',
    primaryForeground: '#ffffff',
    link: '#0d74ce',
    border: 'rgba(0, 0, 0, 8%)',
    input: 'rgba(0, 0, 0, 12%)',
    borderStrong: 'rgba(0, 0, 0, 15%)',
    info: '#0d74ce',
    danger: '#d92d20',
    dangerForeground: '#ffffff',
    success: '#15803d',
    warning: '#b45309',
    shadowWhisper: '0 1px 2px rgba(0, 0, 0, 5%), 0 3px 6px rgba(0, 0, 0, 4%)',
  },
  dark: {
    background: '#0f1114',
    surface: '#161920',
    surfaceSubtle: '#14171c',
    surfacePopover: '#1c2028',
    foreground: '#edf1f5',
    foregroundStrong: '#f8fafc',
    foregroundSoft: '#a3adb9',
    foregroundFaint: '#8d97a7',
    primary: '#f5f7fa',
    primaryForeground: '#0f1114',
    link: '#6ea8ff',
    border: 'rgba(255, 255, 255, 8%)',
    input: 'rgba(255, 255, 255, 12%)',
    borderStrong: 'rgba(255, 255, 255, 15%)',
    info: '#6ea8ff',
    danger: '#f97066',
    dangerForeground: '#1a0605',
    success: '#4ade80',
    warning: '#fbbf24',
    shadowWhisper: '0 6px 16px rgba(0, 0, 0, 32%), 0 2px 5px rgba(0, 0, 0, 18%)',
  },
  controlRadiusPx: 8,
  cardRadiusPx: 20,
  duration: {
    micro: 80,
    quick: 150,
    fast: 240,
    medium: 320,
    slow: 380,
  },
  easeOut: 'cubic-bezier(0.22, 1, 0.36, 1)',
  breakpoint: {
    tablet: 640,
    desktop: 1024,
  },
});
