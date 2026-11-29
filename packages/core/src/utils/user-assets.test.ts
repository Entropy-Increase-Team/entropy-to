import RequestError from '#src/errors/RequestError/index.js';

import { assertSafeUploadedAssetContent, buildSafeUploadFilename } from './user-assets.js';

const toBytes = (text: string) => new TextEncoder().encode(text);

describe('user-assets security helpers', () => {
  it('sanitizes upload filenames against path traversal and special characters', () => {
    expect(buildSafeUploadFilename('../../etc/passwd.png')).toBe('passwd.png');
    expect(buildSafeUploadFilename('..\\folder\\brand logo!.svg')).toBe('brand-logo-.svg');
    expect(buildSafeUploadFilename('...svg')).toBe('asset.svg');
  });

  it('accepts clean presentation SVGs including defs, gradients, and internal fragment url(#id)', () => {
    const validSvg = `<?xml version="1.0" encoding="UTF-8"?>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none">
        <defs>
          <linearGradient id="grad-1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#14171c" />
            <stop offset="100%" stop-color="#6ea8ff" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="url(#grad-1)" />
        <circle cx="32" cy="32" r="8" fill="#f5f7fa" />
      </svg>`;

    expect(() => {
      assertSafeUploadedAssetContent(toBytes(validSvg), 'image/svg+xml');
    }).not.toThrow();
  });

  it.each([
    [
      'inline script tag',
      '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>',
    ],
    [
      'foreignObject HTML embed',
      '<svg xmlns="http://www.w3.org/2000/svg"><foreignObject><div>xss</div></foreignObject></svg>',
    ],
    [
      'event handler attribute',
      '<svg xmlns="http://www.w3.org/2000/svg" onload="alert(1)"><rect width="10" height="10"/></svg>',
    ],
    [
      'entity-encoded javascript href on anchor',
      '<svg xmlns="http://www.w3.org/2000/svg"><a href="&#x6a;avascript:alert(1)"><rect width="10" height="10"/></a></svg>',
    ],
    [
      'SMIL set/animate mutation',
      '<svg xmlns="http://www.w3.org/2000/svg"><rect width="10" height="10"><set attributeName="onload" to="alert(1)"/></rect></svg>',
    ],
    [
      'external CSS url() reference',
      '<svg xmlns="http://www.w3.org/2000/svg"><rect width="10" height="10" fill="url(https://evil.example/payload.svg#x)"/></svg>',
    ],
    [
      'xml-stylesheet processing instruction',
      '<?xml-stylesheet type="text/xsl" href="https://evil.example/xss.xsl"?><svg xmlns="http://www.w3.org/2000/svg"/>',
    ],
    [
      'XML entity declaration',
      '<!DOCTYPE svg [<!ENTITY xxe "boom">]><svg xmlns="http://www.w3.org/2000/svg"><text>&xxe;</text></svg>',
    ],
  ])('rejects unsafe SVG vector: %s', (_label, payload) => {
    expect(() => {
      assertSafeUploadedAssetContent(toBytes(payload), 'image/svg+xml');
    }).toThrow(RequestError);
  });

  it('rejects SVG or HTML markup disguised with a binary image mimetype', () => {
    const disguisedSvg = '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>';
    expect(() => {
      assertSafeUploadedAssetContent(toBytes(disguisedSvg), 'image/png');
    }).toThrow(RequestError);
  });
});
