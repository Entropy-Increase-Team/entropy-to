import { type Organization } from '@logto/schemas';

import { assembleData, normalizeData } from './utils';

describe('assembleData', () => {
  const formData = {
    customData: '{}',
    isTrustedDeviceAllowed: false,
  };

  it('includes trusted-device policy', () => {
    expect(assembleData(formData)).toMatchObject({ isTrustedDeviceAllowed: false });
  });
});

describe('normalizeData', () => {
  const organization: Organization = {
    tenantId: 'fake_tenant',
    id: 'org',
    name: 'Org',
    description: null,
    customData: {},
    isMfaRequired: false,
    isTrustedDeviceAllowed: true,
    color: {},
    branding: {},
    appearance: {},
    customCss: null,
    createdAt: 0,
  };

  it('gives every appearance field an own key so the branding form is not dirty on load', () => {
    const { appearance } = normalizeData(organization);

    expect(Object.keys(appearance ?? {})).toEqual(
      expect.arrayContaining(['preset', 'layout', 'background'])
    );
    expect(Object.keys(appearance?.background ?? {})).toEqual(
      expect.arrayContaining(['type', 'lightColor', 'darkColor'])
    );
  });

  it('prunes the filled sections again before submit', () => {
    const formData = normalizeData(organization);

    expect(assembleData({ ...formData, isBrandingEnabled: true }).appearance).toStrictEqual({});
  });
});
