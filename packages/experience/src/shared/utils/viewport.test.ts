import { getViewportPlatform, mobileViewportQuery, subscribeViewportPlatform } from './viewport';

type Listener = (event: MediaQueryListEvent) => void;

const mockMatchMedia = (matches: boolean) => {
  const listeners = new Set<Listener>();
  const mediaQueryList = {
    matches,
    media: mobileViewportQuery,
    addEventListener: jest.fn((_type: string, listener: Listener) => {
      listeners.add(listener);
    }),
    removeEventListener: jest.fn((_type: string, listener: Listener) => {
      listeners.delete(listener);
    }),
  };

  Reflect.set(
    window,
    'matchMedia',
    jest.fn(() => mediaQueryList)
  );

  const emit = (nextMatches: boolean) => {
    for (const listener of listeners) {
      listener({ matches: nextMatches } as MediaQueryListEvent);
    }
  };

  return { mediaQueryList, emit, listeners };
};

describe('viewport platform', () => {
  const originalMatchMedia = window.matchMedia;

  afterEach(() => {
    Reflect.set(window, 'matchMedia', originalMatchMedia);
  });

  it('uses the tablet breakpoint of the design tokens', () => {
    expect(mobileViewportQuery).toBe('(max-width: 639.98px)');
  });

  it('returns the phone layout below the breakpoint and the web layout otherwise', () => {
    mockMatchMedia(true);
    expect(getViewportPlatform()).toBe('mobile');

    mockMatchMedia(false);
    expect(getViewportPlatform()).toBe('web');
  });

  it('falls back to the web layout without media query support', () => {
    Reflect.set(window, 'matchMedia', undefined);

    expect(getViewportPlatform()).toBe('web');
    expect(() => {
      subscribeViewportPlatform(jest.fn())();
    }).not.toThrow();
  });

  it('reports breakpoint crossings and stops after unsubscribing', () => {
    const { emit, listeners } = mockMatchMedia(false);
    const onChange = jest.fn();

    const unsubscribe = subscribeViewportPlatform(onChange);
    emit(true);
    emit(false);

    expect(onChange.mock.calls).toEqual([['mobile'], ['web']]);

    unsubscribe();
    expect(listeners.size).toBe(0);
  });
});
