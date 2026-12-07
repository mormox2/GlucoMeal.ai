import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import {
  CaptchaError,
  createTurnstileTokenProvider,
  getCaptchaToken,
  isCaptchaEnabled,
  type CaptchaHost,
  type TurnstileApi,
} from '../captcha';

type Options = Record<string, any>;

/** Faux Turnstile : chaque execute() est piloté à la main par le test. */
function createFakeTurnstile() {
  let options: Options | null = null;
  const calls: string[] = [];
  const api: TurnstileApi = {
    render: vi.fn((_el, opts) => {
      options = opts;
      calls.push('render');
      return 'widget-1';
    }),
    execute: vi.fn(() => {
      calls.push('execute');
    }),
    reset: vi.fn(() => {
      calls.push('reset');
    }),
  };
  return {
    api,
    calls,
    get options(): Options {
      if (!options) throw new Error('widget non rendu');
      return options;
    },
  };
}

function createFakeHost(): CaptchaHost & { visible: boolean } {
  const host = {
    element: {} as HTMLElement,
    visible: false,
    show: vi.fn(() => {
      host.visible = true;
    }),
    hide: vi.fn(() => {
      host.visible = false;
    }),
  };
  return host;
}

const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

describe('createTurnstileTokenProvider', () => {
  let turnstile: ReturnType<typeof createFakeTurnstile>;
  let host: ReturnType<typeof createFakeHost>;

  beforeEach(() => {
    turnstile = createFakeTurnstile();
    host = createFakeHost();
  });

  const makeProvider = (timeoutMs?: number) =>
    createTurnstileTokenProvider({
      siteKey: 'site-key',
      loadApi: async () => turnstile.api,
      createHost: () => host,
      timeoutMs,
    });

  it('rend un widget invisible à exécution manuelle et renvoie le jeton', async () => {
    const getToken = makeProvider();
    const promise = getToken();
    await flush();

    expect(turnstile.options).toMatchObject({
      sitekey: 'site-key',
      execution: 'execute',
      appearance: 'interaction-only',
    });
    expect(turnstile.calls).toEqual(['render', 'execute']);

    turnstile.options.callback('token-1');
    await expect(promise).resolves.toBe('token-1');
  });

  it('demande un jeton neuf à chaque appel, les uns après les autres (jeton à usage unique)', async () => {
    const getToken = makeProvider();
    const first = getToken();
    const second = getToken();
    await flush();
    // Le second appel attend que le premier ait obtenu son jeton
    expect(turnstile.calls).toEqual(['render', 'execute']);

    turnstile.options.callback('token-1');
    await expect(first).resolves.toBe('token-1');
    await flush();
    expect(turnstile.calls).toEqual(['render', 'execute', 'reset', 'execute']);

    turnstile.options.callback('token-2');
    await expect(second).resolves.toBe('token-2');
    expect(turnstile.api.render).toHaveBeenCalledTimes(1);
  });

  it('rejette avec le code captcha_failed quand Turnstile signale une erreur', async () => {
    const getToken = makeProvider();
    const promise = getToken();
    await flush();

    const handled = turnstile.options['error-callback']('300030');
    expect(handled).toBe(true);
    await expect(promise).rejects.toBeInstanceOf(CaptchaError);
    await expect(promise).rejects.toMatchObject({ code: 'captcha_failed' });
  });

  it('un échec ne bloque pas les demandes suivantes', async () => {
    const getToken = makeProvider();
    const failed = getToken();
    const next = getToken();
    await flush();
    turnstile.options['error-callback']('110200');
    await expect(failed).rejects.toMatchObject({ code: 'captcha_failed' });
    await flush();

    turnstile.options.callback('token-ok');
    await expect(next).resolves.toBe('token-ok');
  });

  it('affiche l’emplacement seulement pendant un défi interactif', async () => {
    const getToken = makeProvider();
    const promise = getToken();
    await flush();
    expect(host.visible).toBe(false);

    turnstile.options['before-interactive-callback']();
    expect(host.visible).toBe(true);
    turnstile.options['after-interactive-callback']();
    expect(host.visible).toBe(false);

    turnstile.options['before-interactive-callback']();
    turnstile.options.callback('token-1');
    await expect(promise).resolves.toBe('token-1');
    expect(host.visible).toBe(false);
  });

  describe('délai dépassé', () => {
    beforeEach(() => vi.useFakeTimers());
    afterEach(() => vi.useRealTimers());

    it('rejette et réinitialise le widget', async () => {
      const getToken = makeProvider(1000);
      const promise = getToken();
      const assertion = expect(promise).rejects.toMatchObject({ code: 'captcha_failed' });
      await vi.advanceTimersByTimeAsync(1000);
      await assertion;
      expect(turnstile.api.reset).toHaveBeenCalledWith('widget-1');

      // Un jeton arrivé trop tard est ignoré
      expect(() => turnstile.options.callback('late-token')).not.toThrow();
    });
  });

  it('rejette si le script Turnstile ne se charge pas, puis réessaie à l’appel suivant', async () => {
    let attempts = 0;
    const getToken = createTurnstileTokenProvider({
      siteKey: 'site-key',
      loadApi: async () => {
        attempts += 1;
        if (attempts === 1) throw new CaptchaError('réseau');
        return turnstile.api;
      },
      createHost: () => host,
    });

    await expect(getToken()).rejects.toMatchObject({ code: 'captcha_failed' });
    const retry = getToken();
    await flush();
    turnstile.options.callback('token-retry');
    await expect(retry).resolves.toBe('token-retry');
  });
});

describe('sans VITE_TURNSTILE_SITE_KEY', () => {
  afterEach(() => vi.unstubAllEnvs());

  it('le CAPTCHA est désactivé et aucun jeton n’est demandé', async () => {
    vi.stubEnv('VITE_TURNSTILE_SITE_KEY', '');
    expect(isCaptchaEnabled()).toBe(false);
    await expect(getCaptchaToken()).resolves.toBeUndefined();
  });

  it('une clé définie active le CAPTCHA', () => {
    vi.stubEnv('VITE_TURNSTILE_SITE_KEY', '1x00000000000000000000AA');
    expect(isCaptchaEnabled()).toBe(true);
  });
});
