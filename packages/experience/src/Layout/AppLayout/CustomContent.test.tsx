import { sanitizeCustomHtml } from './CustomContent';

describe('sanitizeCustomHtml', () => {
  it('strips consecutive event-handler attributes without skipping due to live NamedNodeMap mutation', () => {
    const dirty =
      '<img onerror="alert(1)" onload="alert(2)" onmouseover="alert(3)" src="https://example.com/banner.png" alt="Banner">';
    const sanitized = sanitizeCustomHtml(dirty);

    expect(sanitized).not.toContain('onerror');
    expect(sanitized).not.toContain('onload');
    expect(sanitized).not.toContain('onmouseover');
    expect(sanitized).toContain('src="https://example.com/banner.png"');
  });

  it('removes dangerous embedded elements and unsafe URL schemes while keeping safe links', () => {
    const jsHref = ['javascript', 'alert(1)'].join(':');
    const dirty = [
      '<p>Welcome to <a href="https://example.com/docs" target="_blank">Docs</a></p>',
      `<a href="${jsHref}">Bad JS</a>`,
      '<a href="data:image/svg+xml,<svg onload=alert(1)>">Bad Data</a>',
      '<svg onload="alert(1)"><circle r="5"/></svg>',
      '<template><script>alert(1)</script></template>',
      '<style>body { display: none; }</style>',
    ].join('');

    const sanitized = sanitizeCustomHtml(dirty);

    expect(sanitized).toContain('<a href="https://example.com/docs" target="_blank">Docs</a>');
    expect(sanitized).not.toContain(['javascript', ''].join(':'));
    expect(sanitized).not.toContain('data:image/svg+xml');
    expect(sanitized).not.toContain('<svg');
    expect(sanitized).not.toContain('<template');
    expect(sanitized).not.toContain('<style');
  });
});
