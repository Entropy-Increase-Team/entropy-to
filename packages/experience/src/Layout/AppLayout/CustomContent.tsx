import { useLocation } from 'react-router-dom';

import { useSieMethods } from '@/hooks/use-sie';

type Props = {
  readonly className?: string;
};

const blockedTagNames = new Set([
  'script',
  'iframe',
  'object',
  'embed',
  'applet',
  'form',
  'base',
  'meta',
  'link',
  'style',
  'svg',
  'math',
  'template',
]);

const urlAttributeNames = new Set([
  'href',
  'src',
  'xlink:href',
  'formaction',
  'action',
  'poster',
  'srcset',
]);

const isSafeUrlValue = (rawValue: string): boolean => {
  const trimmed = rawValue.replaceAll(/[\p{Cc}]+/gu, '').trim();
  if (
    trimmed.length === 0 ||
    trimmed.startsWith('#') ||
    (trimmed.startsWith('/') && !trimmed.startsWith('//'))
  ) {
    return true;
  }

  try {
    const { protocol } = new URL(trimmed, 'https://placeholder.local');
    return ['https:', 'http:', 'mailto:', 'tel:'].includes(protocol);
  } catch {
    return false;
  }
};

const isSafeSrcsetValue = (rawValue: string): boolean =>
  rawValue
    .split(',')
    .map((candidate) => candidate.trim().split(/\s+/)[0] ?? '')
    .every((urlPart) => isSafeUrlValue(urlPart));

export const sanitizeCustomHtml = (rawHtml: string): string => {
  const document = new DOMParser().parseFromString(rawHtml, 'text/html');

  for (const element of document.body.querySelectorAll('*')) {
    if (blockedTagNames.has(element.tagName.toLowerCase())) {
      element.remove();
      continue;
    }

    for (const attribute of element.attributes) {
      const attributeName = attribute.name.toLowerCase();
      if (attributeName.startsWith('on') || attributeName === 'srcdoc') {
        element.removeAttribute(attribute.name);
        continue;
      }

      if (urlAttributeNames.has(attributeName)) {
        const isSafe =
          attributeName === 'srcset'
            ? isSafeSrcsetValue(attribute.value)
            : isSafeUrlValue(attribute.value);
        if (!isSafe) {
          element.removeAttribute(attribute.name);
        }
      }
    }
  }

  return document.body.innerHTML;
};

const CustomContent = ({ className }: Props) => {
  const { customContent } = useSieMethods();
  const { pathname } = useLocation();

  const customHtml = customContent?.[pathname];

  if (!customHtml) {
    return null;
  }

  try {
    const sanitizedHtml = sanitizeCustomHtml(customHtml);
    // eslint-disable-next-line react/no-danger -- custom content is sanitized via DOMParser before rendering
    return <div dangerouslySetInnerHTML={{ __html: sanitizedHtml }} className={className} />;
  } catch {
    return null;
  }
};

export default CustomContent;
