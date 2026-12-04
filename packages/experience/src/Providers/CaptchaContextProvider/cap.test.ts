const capWidgetImportMock = jest.fn(() => ({}));

jest.mock('cap-widget', () => capWidgetImportMock());

type MockCapWidgetElement = HTMLElement & {
  // eslint-disable-next-line @typescript-eslint/ban-types -- Mirrors the Cap widget DOM property
  token: string | null;
  solve: jest.Mock<Promise<{ success: boolean; token: string } | void>>;
  reset: jest.Mock<void>;
};

const flush = async () => {
  await new Promise((resolve) => {
    setTimeout(resolve, 0);
  });
};

const createWidgetContainer = (
  initial: {
    // eslint-disable-next-line @typescript-eslint/ban-types -- Mirrors the Cap widget DOM property
    token?: string | null;
    solve?: () => Promise<{ success: boolean; token: string } | void>;
    connected?: boolean;
  } = {}
) => {
  const container = document.createElement('div');
  const widget = document.createElement('cap-widget') as unknown as MockCapWidgetElement;
  /* eslint-disable @silverhand/fp/no-mutation -- Configures mock custom element API on the DOM node */
  widget.token = initial.token ?? null;
  widget.solve = jest.fn(
    initial.solve ??
      // eslint-disable-next-line @typescript-eslint/no-empty-function -- Default mock resolves without returning a token
      (async () => {})
  );
  widget.reset = jest.fn(() => {
    widget.token = null;
  });
  /* eslint-enable @silverhand/fp/no-mutation */
  container.append(widget);

  if (initial.connected !== false) {
    document.body.append(container);
  }

  return { container, widget };
};

describe('cap', () => {
  beforeEach(() => {
    jest.resetModules();
    document.body.replaceChildren();
    capWidgetImportMock.mockReset();
    capWidgetImportMock.mockReturnValue({});
    /* eslint-disable @silverhand/fp/no-mutation -- Clears global Cap options between tests */
    window.CAP_CUSTOM_WASM_URL = undefined;
    window.CAP_CUSTOM_HASHWX_URL = undefined;
    window.CAP_PAKO_URL = undefined;
    window.CAP_DISABLE_WIDGET_REF = undefined;
    /* eslint-enable @silverhand/fp/no-mutation */
    jest.spyOn(customElements, 'whenDefined').mockResolvedValue(HTMLElement);
  });

  afterEach(() => {
    document.body.replaceChildren();
    jest.restoreAllMocks();
  });

  it('configures self-hosted WASM, HashWX, pako URLs and privacy options before importing cap-widget', async () => {
    const captured: Record<string, unknown> = {};
    capWidgetImportMock.mockImplementationOnce(() => {
      Reflect.set(captured, 'wasm', window.CAP_CUSTOM_WASM_URL);
      Reflect.set(captured, 'hashwx', window.CAP_CUSTOM_HASHWX_URL);
      Reflect.set(captured, 'pako', window.CAP_PAKO_URL);
      Reflect.set(captured, 'disableRef', window.CAP_DISABLE_WIDGET_REF);
      return {};
    });

    const { loadCapWidget } = await import('./cap');
    await loadCapWidget();

    expect(typeof captured.wasm).toBe('string');
    expect(typeof captured.hashwx).toBe('string');
    expect(typeof captured.pako).toBe('string');
    expect(captured.disableRef).toBe(true);
  });

  it('allows retrying loadCapWidget after a failed import', async () => {
    capWidgetImportMock
      .mockImplementationOnce(() => {
        throw new Error('Chunk load failed');
      })
      .mockReturnValueOnce({});

    const { loadCapWidget } = await import('./cap');

    await expect(loadCapWidget()).rejects.toThrow('Chunk load failed');
    await expect(loadCapWidget()).resolves.toBeUndefined();
    expect(capWidgetImportMock).toHaveBeenCalledTimes(2);
  });

  it('resolves immediately when the widget already has a token and resets asynchronously', async () => {
    const { container, widget } = createWidgetContainer({ token: 'existing_cap_token' });
    const { solveCapWidget } = await import('./cap');

    await expect(solveCapWidget(container)).resolves.toBe('existing_cap_token');
    expect(widget.solve).not.toHaveBeenCalled();
    expect(widget.reset).not.toHaveBeenCalled();

    await flush();
    expect(widget.reset).toHaveBeenCalledTimes(1);
  });

  it('does not reuse an already consumed single-use token before deferred reset runs', async () => {
    const { container, widget } = createWidgetContainer({ token: 'single_use_token' });
    const { solveCapWidget } = await import('./cap');

    const firstToken = await solveCapWidget(container);
    expect(firstToken).toBe('single_use_token');

    // Second call before the deferred `setTimeout(..., 0)` reset runs must trigger a fresh solve
    const secondPromise = solveCapWidget(container);
    await flush();

    expect(widget.solve).toHaveBeenCalledTimes(1);

    /* eslint-disable @silverhand/fp/no-mutation -- Mirrors widget updating its token on new solve */
    widget.token = 'fresh_cap_token';
    /* eslint-enable @silverhand/fp/no-mutation */
    widget.dispatchEvent(new CustomEvent('solve', { detail: { token: 'fresh_cap_token' } }));

    await expect(secondPromise).resolves.toBe('fresh_cap_token');
  });

  it('resolves from the solve event even when solve() resolves to undefined', async () => {
    const { container, widget } = createWidgetContainer();
    const { solveCapWidget } = await import('./cap');

    const promise = solveCapWidget(container);
    await flush();

    expect(widget.solve).toHaveBeenCalledTimes(1);

    /* eslint-disable @silverhand/fp/no-mutation -- Mirrors widget updating its token right after dispatching solve */
    widget.token = 'solved_cap_token';
    /* eslint-enable @silverhand/fp/no-mutation */
    widget.dispatchEvent(new CustomEvent('solve', { detail: { token: 'solved_cap_token' } }));

    await expect(promise).resolves.toBe('solved_cap_token');
    await flush();
    expect(widget.reset).toHaveBeenCalledTimes(1);
  });

  it('rejects with the Cap error code and message on error event without double-settling', async () => {
    const { container, widget } = createWidgetContainer({
      solve: async () => {
        widget.dispatchEvent(
          new CustomEvent('error', {
            detail: { isCap: true, code: 'instr_csp_blocked', message: 'Blocked by CSP' },
          })
        );
        throw new Error('Blocked by CSP');
      },
    });
    const { solveCapWidget } = await import('./cap');

    await expect(solveCapWidget(container)).rejects.toThrow(
      'Cap error (instr_csp_blocked): Blocked by CSP'
    );
  });

  it('rejects if the widget resets while a solve is in progress', async () => {
    const { container, widget } = createWidgetContainer();
    const { solveCapWidget } = await import('./cap');

    const promise = solveCapWidget(container);
    await flush();

    widget.dispatchEvent(new CustomEvent('reset', { detail: {} }));

    await expect(promise).rejects.toThrow('Cap widget was reset');
  });

  it('rejects when solve() throws without emitting an error event', async () => {
    const { container } = createWidgetContainer({
      solve: async () => {
        throw new Error('Unexpected worker failure');
      },
    });
    const { solveCapWidget } = await import('./cap');

    await expect(solveCapWidget(container)).rejects.toThrow('Unexpected worker failure');
  });

  it('rejects when the widget element is not rendered or disconnected', async () => {
    const emptyContainer = document.createElement('div');
    const { container: detachedContainer } = createWidgetContainer({ connected: false });
    const { solveCapWidget } = await import('./cap');

    await expect(solveCapWidget(emptyContainer)).rejects.toThrow('Cap widget is not rendered');
    await expect(solveCapWidget(detachedContainer)).rejects.toThrow('Cap widget is not rendered');
  });
});
