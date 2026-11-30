import { Theme } from '@logto/schemas';

import { applyAppearanceToDocument } from './appearance-dom';

const getFontLinks = () =>
  [...document.head.querySelectorAll('link[data-appearance-font="true"]')].map((link) =>
    link.getAttribute('href')
  );

describe('applyAppearanceToDocument font stylesheets', () => {
  afterEach(() => {
    for (const link of document.head.querySelectorAll('link')) {
      link.remove();
    }
  });

  it('adds the self-hosted stylesheets of the preset once, keeping links the SSR added', () => {
    const ssrLink = document.createElement('link');
    ssrLink.setAttribute('href', '/fonts/noto-sans-sc/index.css');
    Reflect.set(ssrLink.dataset, 'appearanceFont', 'true');
    document.head.append(ssrLink);

    applyAppearanceToDocument({
      appearance: { typography: { fontPreset: 'noto-sans-sc' } },
      theme: Theme.Light,
    });
    applyAppearanceToDocument({
      appearance: { typography: { fontPreset: 'noto-sans-sc' } },
      theme: Theme.Light,
    });

    expect(getFontLinks()).toEqual([
      '/fonts/noto-sans-sc/index.css',
      '/fonts/jetbrains-mono/index.css',
    ]);
  });

  it('swaps the stylesheets when the preset changes and removes them for system fonts', () => {
    applyAppearanceToDocument({
      appearance: { typography: { fontPreset: 'noto-sans-sc' } },
      theme: Theme.Light,
    });
    applyAppearanceToDocument({
      appearance: { typography: { fontPreset: 'inter' } },
      theme: Theme.Light,
    });

    expect(getFontLinks()).toEqual(['/fonts/jetbrains-mono/index.css', '/fonts/inter/index.css']);

    applyAppearanceToDocument({
      appearance: { typography: { fontPreset: 'system' } },
      theme: Theme.Light,
    });

    expect(getFontLinks()).toEqual([]);
  });
});
