import {
  buildAppearanceCssVariables,
  getAppearanceFontStylesheetUrls,
  resolveSignInExperienceAppearance,
  type Branding,
  type Color,
  type SignInExperienceAppearance,
  type Theme,
} from '@logto/schemas';

const appearanceFontLinkSelector = 'link[data-appearance-font="true"]';

type ApplyAppearanceOptions = {
  color?: Partial<Color>;
  branding?: Branding;
  appearance?: SignInExperienceAppearance;
  hideLogtoBranding?: boolean;
  theme: Theme;
};

/**
 * Synchronizes resolved sign-in experience appearance tokens, document data attributes, and
 * optional font stylesheet `<link>` tags into the DOM. Shared between `@logto/experience` and
 * `@logto/account` so both surfaces stay visually consistent.
 */
export const applyAppearanceToDocument = ({
  color,
  branding,
  appearance,
  hideLogtoBranding,
  theme,
}: ApplyAppearanceOptions) => {
  if (typeof document === 'undefined') {
    return;
  }

  const resolved = resolveSignInExperienceAppearance(appearance, branding, hideLogtoBranding);
  const cssVariables = buildAppearanceCssVariables(resolved, color, theme);

  for (const [key, value] of Object.entries(cssVariables)) {
    document.body.style.setProperty(key, value);
  }

  // eslint-disable-next-line @silverhand/fp/no-mutation -- updating root data attributes for CSS selectors
  document.documentElement.dataset.preset = resolved.preset;
  // eslint-disable-next-line @silverhand/fp/no-mutation -- updating root data attributes for CSS selectors
  document.documentElement.dataset.layout = resolved.layout;
  // eslint-disable-next-line @silverhand/fp/no-mutation -- updating root data attributes for CSS selectors
  document.documentElement.dataset.density = resolved.surface.density;
  // eslint-disable-next-line @silverhand/fp/no-mutation -- updating root data attributes for CSS selectors
  document.documentElement.dataset.motion = resolved.motion.reduced ? 'reduced' : 'default';
  // eslint-disable-next-line @silverhand/fp/no-mutation -- updating root data attributes for CSS selectors
  document.documentElement.dataset.errorShake = resolved.motion.errorShake ? 'true' : 'false';

  // Keep exactly one `<link>` per stylesheet the font preset needs (the SSR may have added them).
  const fontUrls = getAppearanceFontStylesheetUrls(resolved.typography);
  const existingLinks = [
    ...document.head.querySelectorAll<HTMLLinkElement>(appearanceFontLinkSelector),
  ];

  for (const link of existingLinks) {
    if (!fontUrls.includes(link.getAttribute('href') ?? '')) {
      link.remove();
    }
  }

  for (const fontUrl of fontUrls) {
    if (existingLinks.some((link) => link.isConnected && link.getAttribute('href') === fontUrl)) {
      continue;
    }

    const linkElement = document.createElement('link');
    // eslint-disable-next-line @silverhand/fp/no-mutation -- initializing dynamically created link element
    linkElement.rel = 'stylesheet';
    // eslint-disable-next-line @silverhand/fp/no-mutation -- initializing dynamically created link element
    linkElement.href = fontUrl;
    Reflect.set(linkElement.dataset, 'appearanceFont', 'true');
    document.head.append(linkElement);
  }
};
