import { validateRedirectUrl } from '@logto/core-kit';

export const uriValidator = (value: string) => {
  try {
    // eslint-disable-next-line no-new
    new URL(value);
  } catch {
    return false;
  }

  return true;
};

export const httpUriValidator = (value: string) => {
  try {
    const { protocol } = new URL(value);
    return protocol === 'https:' || protocol === 'http:';
  } catch {
    return false;
  }
};

export const httpsUriValidator = (value: string) => {
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
};

export const redirectUriValidator = (value: string) =>
  validateRedirectUrl(value, 'web') || validateRedirectUrl(value, 'mobile');

export const jsonValidator = (value: string) => {
  try {
    JSON.parse(value);
  } catch {
    return false;
  }

  return true;
};

/** Environment variable keys accepted by Actions / Custom JWT form validation. */
export const isValidEnvironmentVariableKey = (key: string) => /^\w+$/.test(key);
