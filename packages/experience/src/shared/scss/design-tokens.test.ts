import { readFileSync } from 'node:fs';
import path from 'node:path';

import { appearancePresetDefaults, entropyDesignTokens } from '@logto/schemas';

/**
 * Keeps the SCSS palette of the sign-in experience and the account center in lockstep with
 * `entropyDesignTokens`, which mirrors the platform surface of `entropy-platform-web`.
 */

// Jest runs from the package root.
const scssDirectory = path.resolve('src/shared/scss');
const colorsScss = readFileSync(path.join(scssDirectory, '_colors.scss'), 'utf8');
const normalizedScss = readFileSync(path.join(scssDirectory, 'normalized.scss'), 'utf8');

const getMixinBlock = (name: string): string => {
  const start = colorsScss.indexOf(`@mixin ${name} {`);
  const end = colorsScss.indexOf('\n}', start);

  if (start === -1 || end === -1) {
    throw new Error(`Missing @mixin ${name} in _colors.scss`);
  }

  return colorsScss.slice(start, end);
};

/** Reads custom properties from a block, following one level of `var(--x)` references. */
const readVariables = (block: string): Map<string, string> => {
  const variables = new Map<string, string>();

  for (const [, name = '', rawValue = ''] of block.matchAll(/(--[\w-]+):\s*([^;]+);/g)) {
    variables.set(name, rawValue.replaceAll(/\s+/g, ' ').trim());
  }

  const resolve = (value: string) =>
    value.replace(
      /^var\((--[\w-]+)\)$/,
      (_, reference: string) => variables.get(reference) ?? value
    );

  return new Map([...variables].map(([name, value]) => [name, resolve(value)]));
};

const normalize = (value: string) =>
  value
    .toLowerCase()
    .replaceAll(/\s+/g, ' ')
    .replace(/^#([\da-f])([\da-f])([\da-f])$/, '#$1$1$2$2$3$3');

const expectedVariables = (theme: 'light' | 'dark') => {
  const tokens = entropyDesignTokens[theme];

  return {
    '--color-type-primary': tokens.foreground,
    '--color-type-strong': tokens.foregroundStrong,
    '--color-type-secondary': tokens.foregroundSoft,
    '--color-type-faint': tokens.foregroundFaint,
    '--color-type-link': tokens.link,
    '--color-ring': tokens.link,
    '--color-line-divider': tokens.border,
    '--color-line-border': tokens.border,
    '--color-line-input': tokens.input,
    '--color-line-border-strong': tokens.borderStrong,
    '--color-bg-body-base': tokens.background,
    '--color-bg-float-base': tokens.background,
    '--color-bg-float': tokens.surface,
    '--color-bg-popover': tokens.surfacePopover,
    '--color-surface-subtle': tokens.surfaceSubtle,
    '--color-brand-foreground': tokens.primaryForeground,
    '--color-danger-default': tokens.danger,
    '--color-danger-foreground': tokens.dangerForeground,
    '--color-success-default': tokens.success,
    '--color-container-on-alert': tokens.warning,
  };
};

describe('entropy design tokens', () => {
  it.each(['light', 'dark'] as const)('keeps the %s SCSS palette aligned', (theme) => {
    const variables = readVariables(getMixinBlock(theme));

    for (const [name, expected] of Object.entries(expectedVariables(theme))) {
      expect({ name, value: normalize(variables.get(name) ?? '<missing>') }).toEqual({
        name,
        value: normalize(expected),
      });
    }
  });

  it('keeps the default brand fills aligned with the primary token', () => {
    expect(
      normalize(readVariables(getMixinBlock('light')).get('--color-brand-default') ?? '')
    ).toBe(normalize(entropyDesignTokens.light.primary));
    expect(normalize(readVariables(getMixinBlock('dark')).get('--color-brand-default') ?? '')).toBe(
      normalize(entropyDesignTokens.dark.primary)
    );
  });

  it('builds the entropy preset from the same tokens', () => {
    const { background, surface, color } = appearancePresetDefaults.entropy;

    expect(background.lightColor).toBe(entropyDesignTokens.light.background);
    expect(background.darkColor).toBe(entropyDesignTokens.dark.background);
    expect(surface.lightCardColor).toBe(entropyDesignTokens.light.surface);
    expect(surface.darkCardColor).toBe(entropyDesignTokens.dark.surface);
    expect(normalize(color.primaryColor)).toBe(normalize(entropyDesignTokens.light.primary));
    expect(normalize(color.darkLinkColor)).toBe(normalize(entropyDesignTokens.dark.link));
  });

  it('declares the motion durations of the token scale', () => {
    for (const [step, ms] of Object.entries(entropyDesignTokens.duration)) {
      expect(normalizedScss).toContain(`--duration-${step}: ${ms}ms;`);
    }
  });
});
