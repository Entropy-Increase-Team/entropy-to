import { type SignInExperience } from '@logto/schemas';

// This is required to ensure the image URLs will be reset when removing an image. RHF will ignore
// `undefined` values, so we provide empty strings to trigger the reset. The text fields need an own
// key too, as does the dark-mode-only `adaptiveLogo` switch: a field registered without one makes
// the form dirty, even after the field is hidden again. Empty and `false` values are dropped again
// before submit.
export const emptyBranding: Pick<
  Required<SignInExperience['branding']>,
  'logoUrl' | 'darkLogoUrl' | 'favicon' | 'darkFavicon' | 'brandName' | 'tagline' | 'adaptiveLogo'
> = Object.freeze({
  logoUrl: '',
  darkLogoUrl: '',
  favicon: '',
  darkFavicon: '',
  brandName: '',
  tagline: '',
  adaptiveLogo: false,
});
