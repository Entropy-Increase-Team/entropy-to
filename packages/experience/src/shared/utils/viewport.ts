import { entropyDesignTokens } from '@logto/schemas';

import type { Platform } from '../types';

/**
 * The phone layout applies below the tablet breakpoint of the Entropy design tokens. The layout
 * follows the viewport width rather than the device, so a tablet gets the card layout and a narrow
 * desktop window gets the phone layout.
 *
 * Keep the literal breakpoint in `index.html` (applied before the first paint) in sync.
 */
export const mobileViewportQuery = `(max-width: ${entropyDesignTokens.breakpoint.tablet - 0.02}px)`;

const getMobileViewportMediaQueryList = (): MediaQueryList | undefined => {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return;
  }

  return window.matchMedia(mobileViewportQuery);
};

export const getViewportPlatform = (): Platform =>
  getMobileViewportMediaQueryList()?.matches ? 'mobile' : 'web';

/** Calls `onChange` with the layout platform whenever the viewport crosses the phone breakpoint. */
export const subscribeViewportPlatform = (onChange: (platform: Platform) => void): (() => void) => {
  const mediaQueryList = getMobileViewportMediaQueryList();

  if (!mediaQueryList) {
    return () => {
      // No media query support (e.g. server rendering): the layout never changes.
    };
  }

  const handleChange = (event: MediaQueryListEvent) => {
    onChange(event.matches ? 'mobile' : 'web');
  };

  mediaQueryList.addEventListener('change', handleChange);

  return () => {
    mediaQueryList.removeEventListener('change', handleChange);
  };
};
