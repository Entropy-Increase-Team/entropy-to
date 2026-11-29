import { XMLParser, XMLValidator } from 'fast-xml-parser';

import RequestError from '#src/errors/RequestError/index.js';
import assertThat from '#src/utils/assert-that.js';

const maxFilenameLength = 128;

const allowedSvgElements: ReadonlySet<string> = new Set([
  'svg',
  'g',
  'defs',
  'symbol',
  'clippath',
  'mask',
  'pattern',
  'marker',
  'lineargradient',
  'radialgradient',
  'stop',
  'solidcolor',
  'path',
  'rect',
  'circle',
  'ellipse',
  'line',
  'polyline',
  'polygon',
  'text',
  'tspan',
  'title',
  'desc',
  'metadata',
  'filter',
  'feblend',
  'fecolormatrix',
  'fecomponenttransfer',
  'fecomposite',
  'feconvolvematrix',
  'fediffuselighting',
  'fedisplacementmap',
  'fedropshadow',
  'feflood',
  'fefunca',
  'fefuncb',
  'fefuncg',
  'fefuncr',
  'fegaussianblur',
  'femerge',
  'femergenode',
  'femorphology',
  'feoffset',
  'fepointlight',
  'fespecularlighting',
  'fespotlight',
  'fetile',
  'feturbulence',
]);

const blockedSvgAttributes: ReadonlySet<string> = new Set([
  'href',
  'xlink:href',
  'src',
  'srcdoc',
  'action',
  'formaction',
]);

const blockedValueTokens = [
  ['javascript', ':'].join(''),
  ['vbscript', ':'].join(''),
  ['data', ':'].join(''),
  'expression(',
  '@import',
];

const isPlainRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isSafeSvgAttributeValue = (attributeName: string, rawValue: unknown): boolean => {
  const value = String(rawValue).trim();
  const normalized = value.replaceAll(/\s+/g, '').toLowerCase();

  if (blockedValueTokens.some((token) => normalized.includes(token))) {
    return false;
  }

  const urlMatches = [...value.matchAll(/url\(\s*(["']?)(.*?)\1\s*\)/gi)];
  if (urlMatches.some((match) => !/^#[\w.-]+$/.test((match[2] ?? '').trim()))) {
    return false;
  }

  return attributeName !== 'xmlns' || value === 'http://www.w3.org/2000/svg';
};

const isSafeSvgAttributeEntry = ([rawAttributeName, attributeValue]: [
  string,
  unknown,
]): boolean => {
  const attributeName = rawAttributeName.replace(/^@_/, '').toLowerCase();

  if (attributeName.startsWith('on') || blockedSvgAttributes.has(attributeName)) {
    return false;
  }

  if (
    attributeName.startsWith('xmlns:') &&
    attributeName !== 'xmlns:svg' &&
    attributeName !== 'xmlns:xlink'
  ) {
    return false;
  }

  return isSafeSvgAttributeValue(attributeName, attributeValue);
};

const isSafeSvgNodeEntry = ([key, value]: [string, unknown], isRootLevel: boolean): boolean => {
  if (key === '#text' || key === '#comment') {
    return true;
  }

  if (key === ':@') {
    return (
      isPlainRecord(value) && Object.entries(value).every((entry) => isSafeSvgAttributeEntry(entry))
    );
  }

  if (key.startsWith('?')) {
    return key.toLowerCase() === '?xml';
  }

  const tagName = key.toLowerCase();
  if (isRootLevel && tagName !== 'svg') {
    return false;
  }

  return allowedSvgElements.has(tagName) && isSafeSvgNodeList(value, false);
};

const hasRootSvgElement = (nodes: ReadonlyArray<Record<string, unknown>>): boolean =>
  nodes.some((node) => Object.keys(node).some((key) => key.toLowerCase() === 'svg'));

const isSafeSvgNodeList = (nodes: unknown, isRootLevel = false): boolean => {
  if (
    !Array.isArray(nodes) ||
    !nodes.every((node): node is Record<string, unknown> => isPlainRecord(node))
  ) {
    return false;
  }

  const allEntriesSafe = nodes.every((node) =>
    Object.entries(node).every((entry) => isSafeSvgNodeEntry(entry, isRootLevel))
  );

  return allEntriesSafe && (!isRootLevel || hasRootSvgElement(nodes));
};

const looksLikeMarkupPayload = (buffer: Uint8Array): boolean => {
  const withoutBom =
    buffer[0] === 0xef && buffer[1] === 0xbb && buffer[2] === 0xbf ? buffer.subarray(3) : buffer;
  const prefix = new TextDecoder().decode(withoutBom.subarray(0, 1024)).trimStart().toLowerCase();

  return (
    prefix.startsWith('<svg') ||
    prefix.startsWith('<?xml') ||
    prefix.startsWith('<!doctype') ||
    prefix.startsWith('<html') ||
    prefix.startsWith('<script')
  );
};

export const buildSafeUploadFilename = (originalFilename: string): string => {
  const normalizedName = originalFilename.replaceAll('\\', '/').split('/').at(-1) ?? '';
  const sanitized = normalizedName.replaceAll(/[^\w.-]/g, '-');
  const extensionMatch = /(\.[\da-z]{1,10})$/i.exec(sanitized);
  const extension = extensionMatch?.[1] ?? '';
  const rawStem = (extension ? sanitized.slice(0, -extension.length) : sanitized).replace(
    /^\.+/,
    ''
  );
  const stem = /[\da-z]/i.test(rawStem) ? rawStem : 'asset';
  const maxStemLength = Math.max(1, maxFilenameLength - extension.length);

  return `${stem.slice(0, maxStemLength)}${extension}`;
};

export const assertSafeUploadedAssetContent = (buffer: Uint8Array, mimetype: string) => {
  if (mimetype !== 'image/svg+xml') {
    assertThat(!looksLikeMarkupPayload(buffer), new RequestError('guard.invalid_input'));
    return;
  }

  const svgText = new TextDecoder().decode(buffer);
  assertThat(!/<!(?:entity|doctype)\b/i.test(svgText), new RequestError('guard.invalid_input'));

  const xmlValidation = XMLValidator.validate(svgText, { allowBooleanAttributes: true });
  assertThat(xmlValidation === true, new RequestError('guard.invalid_input'));

  const parser = new XMLParser({
    preserveOrder: true,
    ignoreAttributes: false,
    attributeNamePrefix: '@_',
    allowBooleanAttributes: true,
    processEntities: true,
    commentPropName: '#comment',
  });

  const parsedTree: unknown = parser.parse(svgText);
  assertThat(isSafeSvgNodeList(parsedTree, true), new RequestError('guard.invalid_input'));
};
