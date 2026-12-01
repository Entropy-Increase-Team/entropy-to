import {
  signInExperienceAppearanceGuard,
  type Branding,
  type Color,
  type FooterBranding,
  type SignInExperienceAppearance,
} from '@logto/schemas';
import { conditional } from '@silverhand/essentials';

const nonEmpty = (value?: string): string | undefined => {
  const trimmed = value?.trim();

  if (!trimmed) {
    return undefined;
  }

  return trimmed;
};

const pruneEmptyRecord = <T extends Record<string, unknown>>(value?: T): Partial<T> | undefined => {
  if (!value) {
    return undefined;
  }

  const entries = Object.entries(value).flatMap(([key, entry]): Array<[string, unknown]> => {
    if (entry === undefined || entry === null) {
      return [];
    }

    if (typeof entry === 'string') {
      const trimmed = entry.trim();
      return trimmed ? [[key, trimmed]] : [];
    }

    if (typeof entry === 'object' && !Array.isArray(entry)) {
      // eslint-disable-next-line no-restricted-syntax -- recursive pruning of plain appearance sub-objects
      const nested = pruneEmptyRecord(entry as Record<string, unknown>);
      return nested && Object.keys(nested).length > 0 ? [[key, nested]] : [];
    }

    return [[key, entry]];
  });

  if (entries.length === 0) {
    return undefined;
  }

  // eslint-disable-next-line no-restricted-syntax -- keys and values come directly from Partial<T>
  return Object.fromEntries(entries) as Partial<T>;
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

/**
 * Read the field schemas of an object schema, looking through `optional` / `nullable` wrappers.
 * Uses the public `unwrap()` / `shape` members rather than `instanceof`, since `@logto/schemas` may
 * resolve its own copy of zod.
 */
const getObjectShape = (schema: unknown): Record<string, unknown> | undefined => {
  if (!isRecord(schema)) {
    return;
  }

  if ('shape' in schema && isRecord(schema.shape)) {
    return schema.shape;
  }

  if ('unwrap' in schema && typeof schema.unwrap === 'function') {
    const inner: unknown = schema.unwrap();
    return getObjectShape(inner);
  }
};

const fillShapeKeys = (shape: Record<string, unknown>, value: unknown): Record<string, unknown> => {
  const record = isRecord(value) ? value : {};

  return {
    ...record,
    ...Object.fromEntries(
      Object.entries(shape).map(([key, schema]) => {
        const nestedShape = getObjectShape(schema);
        return [key, nestedShape ? fillShapeKeys(nestedShape, record[key]) : record[key]];
      })
    ),
  };
};

/**
 * Give every appearance field an own key before the value becomes the form default.
 *
 * The appearance form registers fields such as `appearance.topBar.enabled`. React Hook Form then
 * adds that key to the form values, even when its value is `undefined`, and compares the form
 * values with the defaults by their keys. Defaults without those keys make the form dirty right
 * after it loads, which disables the live preview and shows the unsaved-changes prompt for no edit.
 * The keys come from {@link signInExperienceAppearanceGuard}, so new fields are covered as well, and
 * {@link sanitizeAppearanceForSubmit} drops the empty ones again before saving.
 */
export const normalizeAppearanceForForm = (
  appearance?: SignInExperienceAppearance
): SignInExperienceAppearance => {
  // eslint-disable-next-line no-restricted-syntax -- only adds `undefined` keys and empty sections that the guard allows
  const filled = fillShapeKeys(
    signInExperienceAppearanceGuard.shape,
    appearance
  ) as SignInExperienceAppearance;

  return {
    ...filled,
    // The top bar logos render as uncontrolled URL inputs when no file storage is set up; those read
    // `''` from the DOM, so the defaults need `''` too (like `emptyBranding`) to keep the form clean.
    topBar: {
      ...filled.topBar,
      logoUrl: filled.topBar?.logoUrl ?? '',
      darkLogoUrl: filled.topBar?.darkLogoUrl ?? '',
    },
  };
};

export const sanitizeAppearanceForSubmit = (
  appearance?: SignInExperienceAppearance
): SignInExperienceAppearance => pruneEmptyRecord(appearance) ?? {};

const sanitizeFooterBrandingForSubmit = (
  footerBranding?: FooterBranding
): FooterBranding | undefined => {
  if (!footerBranding) {
    return undefined;
  }

  if (footerBranding.mode !== 'custom') {
    return { mode: footerBranding.mode };
  }

  return {
    mode: 'custom',
    ...conditional(nonEmpty(footerBranding.text) && { text: nonEmpty(footerBranding.text) }),
    ...conditional(
      nonEmpty(footerBranding.linkUrl) && { linkUrl: nonEmpty(footerBranding.linkUrl) }
    ),
    ...conditional(
      nonEmpty(footerBranding.logoUrl) && { logoUrl: nonEmpty(footerBranding.logoUrl) }
    ),
    ...conditional(
      nonEmpty(footerBranding.darkLogoUrl) && { darkLogoUrl: nonEmpty(footerBranding.darkLogoUrl) }
    ),
    ...conditional(
      nonEmpty(footerBranding.icpRecord) && { icpRecord: nonEmpty(footerBranding.icpRecord) }
    ),
    ...conditional(nonEmpty(footerBranding.icpUrl) && { icpUrl: nonEmpty(footerBranding.icpUrl) }),
  };
};

export const sanitizeBrandingForSubmit = (branding: Branding): Branding => ({
  ...conditional(nonEmpty(branding.logoUrl) && { logoUrl: nonEmpty(branding.logoUrl) }),
  ...conditional(nonEmpty(branding.darkLogoUrl) && { darkLogoUrl: nonEmpty(branding.darkLogoUrl) }),
  ...conditional(nonEmpty(branding.favicon) && { favicon: nonEmpty(branding.favicon) }),
  ...conditional(nonEmpty(branding.darkFavicon) && { darkFavicon: nonEmpty(branding.darkFavicon) }),
  ...conditional(nonEmpty(branding.brandName) && { brandName: nonEmpty(branding.brandName) }),
  ...conditional(nonEmpty(branding.tagline) && { tagline: nonEmpty(branding.tagline) }),
  ...conditional(branding.adaptiveLogo && { adaptiveLogo: true }),
  ...conditional(
    branding.footerBranding && {
      footerBranding: sanitizeFooterBrandingForSubmit(branding.footerBranding),
    }
  ),
});

export const sanitizeColorForSubmit = (color: Color): Color => ({
  primaryColor: color.primaryColor,
  isDarkModeEnabled: color.isDarkModeEnabled,
  darkPrimaryColor: color.darkPrimaryColor,
  ...conditional(nonEmpty(color.linkColor) && { linkColor: nonEmpty(color.linkColor) }),
  ...conditional(nonEmpty(color.darkLinkColor) && { darkLinkColor: nonEmpty(color.darkLinkColor) }),
  ...conditional(
    nonEmpty(color.primaryForegroundColor) && {
      primaryForegroundColor: nonEmpty(color.primaryForegroundColor),
    }
  ),
  ...conditional(
    nonEmpty(color.darkPrimaryForegroundColor) && {
      darkPrimaryForegroundColor: nonEmpty(color.darkPrimaryForegroundColor),
    }
  ),
});
