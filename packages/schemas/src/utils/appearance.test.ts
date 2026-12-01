import { describe, expect, it } from 'vitest';

import { Theme } from '../types/theme.js';

import {
  appearancePresetDefaults,
  buildAppearanceCssVariables,
  buildAppearanceStyleSheet,
  getAppearanceFontStylesheetUrls,
  pickLocalizedText,
  resolveSignInExperienceAppearance,
  resolveTopBarBranding,
} from './appearance.js';

describe('appearance utilities', () => {
  it('defaults to entropy preset with hidden footer when hideLogtoBranding is true or omitted', () => {
    const resolved = resolveSignInExperienceAppearance(undefined, undefined, true);
    expect(resolved.preset).toBe('entropy');
    expect(resolved.layout).toBe('centered');
    expect(resolved.background.type).toBe('tech-grid');
    expect(resolved.background.lightColor).toBe('#f4f4f6');
    expect(resolved.background.darkColor).toBe('#0f1114');
    expect(resolved.surface.darkCardColor).toBe('#161920');
    expect(resolved.topBar.enabled).toBe(true);
    expect(resolved.topBar.showThemeToggle).toBe(true);
    expect(resolved.footerBranding).toEqual({ mode: 'hidden' });
  });

  it('respects explicit custom footerBranding and falls back to logto when hideLogtoBranding=false', () => {
    const legacy = resolveSignInExperienceAppearance(undefined, undefined, false);
    expect(legacy.footerBranding).toEqual({ mode: 'logto' });

    const custom = resolveSignInExperienceAppearance(
      undefined,
      {
        footerBranding: {
          mode: 'custom',
          text: '© 2026 熵增账号中心',
          icpRecord: '京ICP备00000000号',
        },
      },
      false
    );
    expect(custom.footerBranding.mode).toBe('custom');
    expect(custom.footerBranding.text).toBe('© 2026 熵增账号中心');
  });

  it('computes contrast-safe dark mode foreground for light monochrome button (#f5f7fa)', () => {
    const resolved = resolveSignInExperienceAppearance({ preset: 'entropy' }, undefined, true);
    const darkVariables = buildAppearanceCssVariables(
      resolved,
      {
        primaryColor: '#14171C',
        darkPrimaryColor: '#F5F7FA',
        isDarkModeEnabled: true,
      },
      Theme.Dark
    );

    expect(darkVariables['--color-brand-default']).toBe('#F5F7FA');
    expect(darkVariables['--color-brand-foreground']).toBe('#0f1114');
    expect(darkVariables['--color-type-link']).toBe('#6EA8FF');
    expect(darkVariables['--color-bg-float-base']).toBe('#0f1114');
    expect(darkVariables['--color-bg-float']).toBe('#161920');
    expect(darkVariables['--color-shadow-card']).toContain('inset 0 1px');
  });

  it('generates SSR stylesheet containing both light and dark scopes', () => {
    const resolved = resolveSignInExperienceAppearance({ preset: 'minimal' });
    const css = buildAppearanceStyleSheet(resolved, appearancePresetDefaults.minimal.color);

    expect(css).toContain('html[data-theme="light"] body');
    expect(css).toContain('html[data-theme="dark"] body');
    expect(css).toContain('--radius-card: 0px;');
  });

  it('resolves self-hosted font stylesheets by preset, never a third-party font CDN', () => {
    expect(getAppearanceFontStylesheetUrls({ fontPreset: 'system' })).toEqual([]);
    expect(getAppearanceFontStylesheetUrls({ fontPreset: 'noto-sans-sc' })).toEqual([
      '/fonts/noto-sans-sc/index.css',
      '/fonts/jetbrains-mono/index.css',
    ]);
    expect(getAppearanceFontStylesheetUrls({ fontPreset: 'inter' })).toEqual([
      '/fonts/inter/index.css',
      '/fonts/jetbrains-mono/index.css',
    ]);
    expect(
      getAppearanceFontStylesheetUrls({
        fontPreset: 'custom',
        customFontStylesheetUrl: 'https://cdn.example.com/font.css',
      })
    ).toEqual(['https://cdn.example.com/font.css']);
    expect(getAppearanceFontStylesheetUrls({ fontPreset: 'custom' })).toEqual([]);
  });
});

describe('resolveTopBarBranding', () => {
  const branding = {
    logoUrl: 'https://cdn.example.com/tenant.svg',
    darkLogoUrl: 'https://cdn.example.com/tenant-dark.svg',
    brandName: 'Entropy Account',
  };

  it('falls back to the branding when the top bar has no brand of its own', () => {
    expect(resolveTopBarBranding({}, branding)).toEqual(branding);
    expect(resolveTopBarBranding()).toEqual({
      logoUrl: undefined,
      darkLogoUrl: undefined,
      brandName: undefined,
    });
  });

  it('uses its own logo pair as a whole instead of mixing it with the branding pair', () => {
    expect(
      resolveTopBarBranding(
        { topBar: { logoUrl: 'https://cdn.example.com/platform.svg' } },
        branding
      )
    ).toEqual({
      logoUrl: 'https://cdn.example.com/platform.svg',
      darkLogoUrl: undefined,
      brandName: 'Entropy Account',
    });
  });

  it('prefers its own brand name and ignores blank values', () => {
    expect(
      resolveTopBarBranding({ topBar: { brandName: 'Entropy', logoUrl: '  ' } }, branding)
    ).toEqual({ ...branding, brandName: 'Entropy' });
  });
});

describe('pickLocalizedText', () => {
  const texts = { en: 'Welcome back', 'zh-CN': '欢迎回来', 'pt-BR': 'Bem-vindo' };

  it('matches the exact language tag, ignoring case', () => {
    expect(pickLocalizedText(texts, 'zh-CN')).toBe('欢迎回来');
    expect(pickLocalizedText(texts, 'ZH-cn')).toBe('欢迎回来');
  });

  it('falls back between a language and its regional variants', () => {
    expect(pickLocalizedText(texts, 'en-US')).toBe('Welcome back');
    expect(pickLocalizedText(texts, 'pt')).toBe('Bem-vindo');
  });

  it('never mixes two regions of the same language, and skips blank texts', () => {
    expect(pickLocalizedText(texts, 'zh-TW')).toBeUndefined();
    expect(pickLocalizedText(texts, 'pt-PT')).toBeUndefined();
    expect(pickLocalizedText({ en: '  ' }, 'en')).toBeUndefined();
    expect(pickLocalizedText(undefined, 'en')).toBeUndefined();
  });
});
