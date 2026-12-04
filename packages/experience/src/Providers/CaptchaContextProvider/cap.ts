import wasmUrl from '@cap.js/wasm/browser/cap_wasm_bg.wasm?url';
import hashwxWasmUrl from '@cap.js/wasm/browser/hashwx.wasm?url';
import { type CapWidget } from 'cap-widget';
import pakoUrl from 'pako/dist/pako_inflate.min.js?url';

export const capWidgetTagName = 'cap-widget';

/**
 * Tracks the last token already handed out per widget instance so rapid duplicate submissions
 * within the same tick cannot reuse the same single-use token before the deferred `reset()` runs.
 */
const consumedTokens = new WeakMap<CapWidget, string>();

/** Read a string field from the `detail` of a Cap widget `CustomEvent`. */
const getEventDetail = (event: Event, key: string): string | undefined => {
  const detail: unknown = event instanceof CustomEvent ? event.detail : undefined;

  if (typeof detail === 'object' && detail !== null && key in detail) {
    const value: unknown = Object.getOwnPropertyDescriptor(detail, key)?.value;
    return typeof value === 'string' ? value : undefined;
  }
};

/**
 * Load the bundled Cap widget, which registers the `<cap-widget>` custom element. Both solver
 * WebAssembly binaries (SHA-256 and HashWX) and the `pako` inflate fallback for browsers without
 * `DecompressionStream` are served by the experience app itself instead of the default CDN, so the
 * widget keeps working under strict CSP and where the CDN is unreachable.
 */
// eslint-disable-next-line @silverhand/fp/no-let -- Memoizes the single widget loading promise
let capWidgetLoader: Promise<void> | undefined;

export const loadCapWidget = async () => {
  if (capWidgetLoader === undefined) {
    // eslint-disable-next-line @silverhand/fp/no-mutation -- Memoizes the single widget loading promise
    capWidgetLoader = (async () => {
      try {
        /* eslint-disable @silverhand/fp/no-mutation -- The widget reads these self-hosted URLs and options from globals before initialization */
        window.CAP_CUSTOM_WASM_URL = wasmUrl;
        window.CAP_CUSTOM_HASHWX_URL = hashwxWasmUrl;
        window.CAP_PAKO_URL = pakoUrl;
        window.CAP_DISABLE_WIDGET_REF = true;
        /* eslint-enable @silverhand/fp/no-mutation */
        await import('cap-widget');
      } catch (error: unknown) {
        // eslint-disable-next-line @silverhand/fp/no-mutation -- Clears failed load so later attempts can retry
        capWidgetLoader = undefined;
        throw error;
      }
    })();
  }

  return capWidgetLoader;
};

/**
 * Get a single-use token from the Cap widget in the given container, solving the challenge if the
 * user has not done it yet. The widget is reset once the token is taken, since the token will be
 * consumed by the server-side verification and cannot be reused for the next submission.
 *
 * The result is taken from the widget events instead of the `solve()` return value, since
 * `solve()` resolves to `undefined` when a solve (e.g. triggered by the user clicking the widget)
 * is already in progress.
 */
export const solveCapWidget = async (container: HTMLElement) => {
  // The widget is a plain un-upgraded element until its chunk is loaded, so wait for it first
  await loadCapWidget();
  await customElements.whenDefined(capWidgetTagName);

  return new Promise<string>((resolve, reject) => {
    const widget = container.querySelector<CapWidget>(capWidgetTagName);

    if (!widget?.isConnected) {
      reject(new Error('Cap widget is not rendered'));
      return;
    }

    const takeToken = (token: string) => {
      consumedTokens.set(widget, token);
      // Deferred since the widget updates its own state right after dispatching the `solve` event
      setTimeout(() => {
        if (widget.token === token) {
          widget.reset();
        }
      }, 0);
      resolve(token);
    };

    if (widget.token && consumedTokens.get(widget) !== widget.token) {
      takeToken(widget.token);
      return;
    }

    // eslint-disable-next-line @silverhand/fp/no-let -- Prevents double settlement between widget events and `solve()` rejection
    let isSettled = false;

    const cleanup = () => {
      widget.removeEventListener('solve', onSolve);
      widget.removeEventListener('error', onError);
      widget.removeEventListener('reset', onReset);
    };

    const settle = (action: () => void) => {
      if (isSettled) {
        return;
      }

      // eslint-disable-next-line @silverhand/fp/no-mutation -- Marks the pending solve promise as settled
      isSettled = true;
      cleanup();
      action();
    };

    function onSolve(event: Event) {
      settle(() => {
        const token = getEventDetail(event, 'token');

        if (token) {
          takeToken(token);
        } else {
          reject(new Error('Cap widget is solved without a token'));
        }
      });
    }

    function onError(event: Event) {
      settle(() => {
        const code = getEventDetail(event, 'code');
        const message = getEventDetail(event, 'message') ?? 'unknown';
        reject(new Error(code ? `Cap error (${code}): ${message}` : `Cap error: ${message}`));
      });
    }

    function onReset() {
      settle(() => {
        reject(new Error('Cap widget was reset'));
      });
    }

    widget.addEventListener('solve', onSolve);
    widget.addEventListener('error', onError);
    widget.addEventListener('reset', onReset);

    // Errors are usually reported through the `error` event as well, but `solve()` may also throw
    // without dispatching it, so reject here to make sure the flow always ends
    void (async () => {
      try {
        await widget.solve();
      } catch (error: unknown) {
        settle(() => {
          reject(error instanceof Error ? error : new Error('Cap widget failed to solve'));
        });
      }
    })();
  });
};
