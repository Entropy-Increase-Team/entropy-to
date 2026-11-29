import createDOMPurify from 'dompurify';
import { useLocation } from 'react-router-dom';

import { useSieMethods } from '@/hooks/use-sie';

type Props = {
  readonly className?: string;
};

/**
 * Elements that must never render inside the sign-in page, even when DOMPurify would otherwise
 * keep them: active content, document-level overrides, and form controls that could be used to
 * phish credentials next to the real sign-in form.
 */
const forbiddenTags = [
  'iframe',
  'object',
  'embed',
  'applet',
  'form',
  'input',
  'button',
  'textarea',
  'select',
  'base',
  'meta',
  'link',
  'style',
  'template',
  'noscript',
];

/** Only allow web, mail, and phone links, plus relative URLs and fragments. */
const allowedUriRegExp = /^(?:(?:https?|mailto|tel):|[^a-z]|[+.a-z-]+(?:[^+.:a-z-]|$))/i;

// Use a dedicated instance so the hook below never leaks into other DOMPurify consumers.
const purifier = createDOMPurify(window);

purifier.addHook('afterSanitizeAttributes', (node) => {
  if (node instanceof HTMLAnchorElement && node.target.toLowerCase() === '_blank') {
    node.setAttribute('rel', 'noopener noreferrer');
  }
});

/**
 * Sanitize the tenant-provided custom HTML before rendering it on the sign-in page.
 *
 * DOMPurify parses the markup the same way the browser does when it is inserted, which avoids
 * mutation XSS such as `<noscript>` or namespace confusion that a hand-written DOMParser walk
 * cannot catch.
 */
export const sanitizeCustomHtml = (rawHtml: string): string =>
  purifier.sanitize(rawHtml, {
    USE_PROFILES: { html: true },
    FORBID_TAGS: forbiddenTags,
    FORBID_ATTR: ['srcdoc', 'formaction', 'action'],
    ADD_ATTR: ['target'],
    ALLOWED_URI_REGEXP: allowedUriRegExp,
  });

const CustomContent = ({ className }: Props) => {
  const { customContent } = useSieMethods();
  const { pathname } = useLocation();

  const customHtml = customContent?.[pathname];

  if (!customHtml) {
    return null;
  }

  try {
    const sanitizedHtml = sanitizeCustomHtml(customHtml);
    // eslint-disable-next-line react/no-danger -- custom content is sanitized with DOMPurify before rendering
    return <div dangerouslySetInnerHTML={{ __html: sanitizedHtml }} className={className} />;
  } catch {
    return null;
  }
};

export default CustomContent;
