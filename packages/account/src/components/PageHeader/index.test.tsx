import { Theme } from '@logto/schemas';
import { screen } from '@testing-library/react';

import renderWithPageContext, {
  mockSignInExperienceSettings,
} from '@ac/__mocks__/RenderWithPageContext';

import PageHeader from '.';

jest.mock('@ac/components/UserMenu', () => ({
  __esModule: true,
  default: () => null,
}));

const getLogo = () => screen.getByRole('img');

describe('<PageHeader />', () => {
  it('shows the account center title next to the tenant logo when no brand name is set', () => {
    renderWithPageContext(<PageHeader />);

    expect(getLogo().getAttribute('src')).toBe('https://example.com/logo.png');
    expect(screen.getByText('account_center.page.title')).toBeTruthy();
  });

  it('shows the top bar brand rather than the sign-in card branding', () => {
    renderWithPageContext(<PageHeader />, undefined, {
      pageContext: {
        experienceSettings: {
          ...mockSignInExperienceSettings,
          branding: { logoUrl: 'https://example.com/app-logo.png', brandName: 'App' },
          topBarBranding: {
            logoUrl: 'https://example.com/platform.png',
            darkLogoUrl: 'https://example.com/platform-dark.png',
            brandName: 'Platform',
          },
        },
      },
    });

    expect(getLogo().getAttribute('src')).toBe('https://example.com/platform.png');
    expect(screen.getByText('Platform')).toBeTruthy();
    expect(screen.getByText('account_center.page.title')).toBeTruthy();
    expect(screen.queryByText('App')).toBeNull();
  });

  it('uses the dark top bar logo in dark mode', () => {
    renderWithPageContext(<PageHeader />, undefined, {
      pageContext: {
        theme: Theme.Dark,
        experienceSettings: {
          ...mockSignInExperienceSettings,
          appearance: {
            topBar: {
              logoUrl: 'https://example.com/platform.png',
              darkLogoUrl: 'https://example.com/platform-dark.png',
            },
          },
        },
      },
    });

    expect(getLogo().getAttribute('src')).toBe('https://example.com/platform-dark.png');
  });

  it('inverts a light-only logo in dark mode when the logo is adaptive', () => {
    renderWithPageContext(<PageHeader />, undefined, {
      pageContext: {
        theme: Theme.Dark,
        experienceSettings: {
          ...mockSignInExperienceSettings,
          branding: { logoUrl: 'https://example.com/logo.png', adaptiveLogo: true },
        },
      },
    });

    expect(getLogo().classList.contains('theme-adaptive-logo')).toBe(true);
  });
});
