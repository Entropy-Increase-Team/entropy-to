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

    expect(sanitized).toContain(
      '<a href="https://example.com/docs" target="_blank" rel="noopener noreferrer">Docs</a>'
    );
    expect(sanitized).not.toContain(['javascript', ''].join(':'));
    expect(sanitized).not.toContain('data:image/svg+xml');
    expect(sanitized).not.toContain('<svg');
    expect(sanitized).not.toContain('<template');
    expect(sanitized).not.toContain('<style');
  });

  it('drops markup that would turn into a script after re-parsing (mutation XSS)', () => {
    const payloads = [
      '<noscript><p title="</noscript><img src=x onerror=alert(1)>"></p></noscript>',
      '<math><mtext><table><mglyph><style><img src=x onerror=alert(1)>',
      '<svg><p><style><img src=x onerror=alert(1)></style></p></svg>',
    ];

    for (const payload of payloads) {
      const sanitized = sanitizeCustomHtml(payload);
      const container = document.createElement('div');
      // eslint-disable-next-line @silverhand/fp/no-mutation -- re-parse like React does on render
      container.innerHTML = sanitized;

      expect(container.querySelector('[onerror]')).toBeNull();
      expect(sanitized).not.toContain('onerror');
    }
  });

  it('removes form controls that could phish credentials next to the sign-in form', () => {
    const sanitized = sanitizeCustomHtml(
      '<form action="https://evil.example"><input name="password" type="password"><button>Go</button></form><p>Hi</p>'
    );

    expect(sanitized).not.toContain('<form');
    expect(sanitized).not.toContain('<input');
    expect(sanitized).not.toContain('<button');
    expect(sanitized).toContain('<p>Hi</p>');
  });

  it('keeps formatting and safe links, and hardens links that open a new tab', () => {
    const sanitized = sanitizeCustomHtml(
      '<p><strong>Notice</strong> <a href="mailto:support@example.com">Mail</a> <a href="/terms">Terms</a> <a href="https://example.com" target="_blank">Site</a></p>'
    );

    expect(sanitized).toContain('<strong>Notice</strong>');
    expect(sanitized).toContain('href="mailto:support@example.com"');
    expect(sanitized).toContain('href="/terms"');
    expect(sanitized).toContain('target="_blank"');
    expect(sanitized).toContain('rel="noopener noreferrer"');
  });

  it('rejects other non-web URL schemes', () => {
    const sanitized = sanitizeCustomHtml(
      `<a href="vbscript:msgbox(1)">A</a><a href="ftp://example.com">B</a><img src="${['javascript', 'alert(1)'].join(':')}">`
    );

    expect(sanitized).not.toContain('vbscript:');
    expect(sanitized).not.toContain('ftp:');
    expect(sanitized).not.toContain(['javascript', ''].join(':'));
  });
});
