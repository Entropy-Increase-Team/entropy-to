---
"@logto/experience": patch
---

strip every script-capable attribute and element from sign-in page custom content

Custom content HTML configured in the sign-in experience is now sanitized with DOMPurify before it renders. Event-handler attributes are always removed, including when several appear on one element, markup that would turn into a script once the browser re-parses it is dropped, form controls are no longer rendered next to the real sign-in form, links are limited to `http`, `https`, `mailto`, `tel`, and relative URLs, and links that open a new tab get `rel="noopener noreferrer"`.
