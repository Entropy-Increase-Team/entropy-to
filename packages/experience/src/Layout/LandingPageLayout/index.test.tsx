import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import PageContextProvider from '@/Providers/PageContextProvider';
import { mockSignInExperienceSettings } from '@/__mocks__/logto';
import { type SignInExperienceResponse } from '@/types';

import LandingPageLayout from '.';

const tenantLogo = 'https://cdn.example.com/tenant.svg';
const appLogo = 'https://cdn.example.com/app.svg';

const renderLayout = (
  experienceSettings: SignInExperienceResponse,
  cardTitle?: 'signIn' | 'register'
) =>
  render(
    <MemoryRouter>
      <PageContextProvider preset={{ experienceSettings }}>
        <LandingPageLayout title="description.sign_in_to_your_account" cardTitle={cardTitle}>
          <div />
        </LandingPageLayout>
      </PageContextProvider>
    </MemoryRouter>
  );

const settingsWith = (overrides: Partial<SignInExperienceResponse>): SignInExperienceResponse => ({
  ...mockSignInExperienceSettings,
  appearance: { topBar: { enabled: true } },
  ...overrides,
});

describe('LandingPageLayout card header', () => {
  it('does not repeat the logo and brand name the top bar already shows', () => {
    const { container, queryByText } = renderLayout(
      settingsWith({
        branding: { logoUrl: tenantLogo, brandName: 'Entropy' },
        topBarBranding: { logoUrl: tenantLogo, brandName: 'Entropy' },
      })
    );

    expect(container.querySelector(`img[src="${tenantLogo}"]`)).toBeNull();
    expect(queryByText('Entropy')).toBeNull();
  });

  it('shows the application logo when it differs from the platform logo in the top bar', () => {
    const { container } = renderLayout(
      settingsWith({
        branding: { logoUrl: appLogo, brandName: 'Open Platform' },
        topBarBranding: { logoUrl: tenantLogo, brandName: 'Entropy' },
      })
    );

    expect(container.querySelector(`img[src="${appLogo}"]`)).not.toBeNull();
  });

  it('uses the configured card title and subtitle for the current language', () => {
    const settings = settingsWith({
      branding: { tagline: 'Default tagline' },
      appearance: {
        topBar: { enabled: true },
        card: {
          signInTitle: { en: 'Sign in to Entropy' },
          registerTitle: { en: 'Join Entropy' },
          subtitle: { en: 'One account for every service' },
        },
      },
    });

    const signIn = renderLayout(settings, 'signIn');
    expect(signIn.queryByText('Sign in to Entropy')).not.toBeNull();
    expect(signIn.queryByText('One account for every service')).not.toBeNull();
    expect(signIn.queryByText('Default tagline')).toBeNull();
    signIn.unmount();

    const register = renderLayout(settings, 'register');
    expect(register.queryByText('Join Entropy')).not.toBeNull();
    register.unmount();

    // Pages without a configurable title keep the default phrase.
    const consent = renderLayout(settings);
    expect(consent.queryByText('Sign in to Entropy')).toBeNull();
    expect(consent.queryByText('description.sign_in_to_your_account')).not.toBeNull();
  });

  it('keeps the default title for a language without configured text', () => {
    const { queryByText } = renderLayout(
      settingsWith({
        appearance: { card: { signInTitle: { 'zh-CN': '登录熵增' } } },
      }),
      'signIn'
    );

    expect(queryByText('登录熵增')).toBeNull();
    expect(queryByText('description.sign_in_to_your_account')).not.toBeNull();
  });
});
