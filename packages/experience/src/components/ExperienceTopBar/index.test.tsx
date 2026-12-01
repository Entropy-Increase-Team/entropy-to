import { resolveSignInExperienceAppearance, Theme } from '@logto/schemas';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

import PageContextProvider from '@/Providers/PageContextProvider';
import { mockSignInExperienceSettings } from '@/__mocks__/logto';

import ExperienceTopBar from '.';

const experienceSettings = {
  ...mockSignInExperienceSettings,
  color: { ...mockSignInExperienceSettings.color, isDarkModeEnabled: true },
  appearance: { topBar: { enabled: true, showThemeToggle: true } },
};

const renderTopBar = (theme: Theme) =>
  render(
    <MemoryRouter>
      <PageContextProvider preset={{ experienceSettings, theme }}>
        <ExperienceTopBar
          resolvedAppearance={resolveSignInExperienceAppearance(experienceSettings.appearance)}
        />
      </PageContextProvider>
    </MemoryRouter>
  );

describe('ExperienceTopBar theme toggle', () => {
  it('labels the toggle with the theme it switches to, from the translated phrases', () => {
    const { getByRole } = renderTopBar(Theme.Light);
    const toggle = getByRole('button');

    expect(toggle.getAttribute('aria-label')).toBe('action.switch_to_dark_theme');
    expect(toggle.getAttribute('title')).toBe('action.dark_theme');
  });

  it('offers the light theme in dark mode', () => {
    const { getByRole } = renderTopBar(Theme.Dark);
    const toggle = getByRole('button');

    expect(toggle.getAttribute('aria-label')).toBe('action.switch_to_light_theme');
    expect(toggle.getAttribute('title')).toBe('action.light_theme');
  });
});
