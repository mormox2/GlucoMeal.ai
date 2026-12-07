/**
 * CAPTCHA Cloudflare Turnstile pour Supabase Auth.
 *
 * Quand la protection CAPTCHA est activée dans Supabase (Authentication > Attack Protection), chaque
 * connexion (anonyme, e-mail) et chaque inscription doit fournir un jeton Turnstile. Le widget est
 * invisible (« interaction-only ») : il n'apparaît que si Cloudflare demande une action à l'utilisateur.
 *
 * Sans VITE_TURNSTILE_SITE_KEY, aucun jeton n'est demandé (comportement d'avant le CAPTCHA). La clé
 * doit donc être déployée AVANT d'activer le CAPTCHA dans Supabase, sinon toutes les connexions échouent.
 */

const TURNSTILE_SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
const DEFAULT_TIMEOUT_MS = 120_000; // laisse le temps de répondre à un défi interactif

/** Sous-ensemble de l'API JavaScript de Turnstile utilisé ici. */
export interface TurnstileApi {
  render(container: HTMLElement, options: Record<string, unknown>): string | undefined;
  execute(container: HTMLElement): void;
  reset(widgetId?: string): void;
}

/** Emplacement du widget : invisible, sauf pendant un défi interactif. */
export interface CaptchaHost {
  element: HTMLElement;
  show(): void;
  hide(): void;
}

/** Même code que l'erreur renvoyée par Supabase quand le jeton est refusé. */
export class CaptchaError extends Error {
  readonly code = 'captcha_failed';
  constructor(message: string) {
    super(message);
    this.name = 'CaptchaError';
  }
}

export function getTurnstileSiteKey(): string {
  return (import.meta.env?.VITE_TURNSTILE_SITE_KEY as string | undefined)?.trim() || '';
}

export function isCaptchaEnabled(): boolean {
  return getTurnstileSiteKey() !== '';
}

interface ProviderDeps {
  siteKey: string;
  loadApi: () => Promise<TurnstileApi>;
  createHost: () => CaptchaHost;
  timeoutMs?: number;
}

/**
 * Fournit un jeton Turnstile neuf à chaque appel. Un jeton ne sert qu'une fois (et expire après
 * 5 minutes) : les demandes simultanées sont donc traitées l'une après l'autre sur un seul widget.
 */
export function createTurnstileTokenProvider(deps: ProviderDeps): () => Promise<string> {
  const timeoutMs = deps.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  let host: CaptchaHost | null = null;
  let widgetId: string | undefined;
  let rendered = false;
  let queue: Promise<unknown> = Promise.resolve();
  let pending: { resolve: (token: string) => void; reject: (err: Error) => void } | null = null;
  let timer: ReturnType<typeof setTimeout> | null = null;

  const settle = (err: Error | null, token?: string) => {
    if (!pending) return;
    const current = pending;
    pending = null;
    if (timer) clearTimeout(timer);
    timer = null;
    host?.hide();
    if (err) current.reject(err);
    else current.resolve(token as string);
  };

  const requestToken = async (): Promise<string> => {
    const api = await deps.loadApi();
    host ??= deps.createHost();
    const element = host.element;

    return new Promise<string>((resolve, reject) => {
      pending = { resolve, reject };
      timer = setTimeout(() => {
        settle(new CaptchaError('Vérification anti-robot trop longue (délai dépassé).'));
        api.reset(widgetId);
      }, timeoutMs);

      try {
        if (!rendered) {
          widgetId = api.render(element, {
            sitekey: deps.siteKey,
            execution: 'execute',
            appearance: 'interaction-only',
            callback: (token: string) => settle(null, token),
            'error-callback': (code?: string) => {
              settle(new CaptchaError(`Vérification anti-robot échouée (Turnstile ${code ?? 'inconnu'}).`));
              return true; // erreur prise en charge : Turnstile ne la relance pas
            },
            'timeout-callback': () => settle(new CaptchaError('Défi anti-robot non résolu à temps.')),
            'before-interactive-callback': () => host?.show(),
            'after-interactive-callback': () => host?.hide(),
          });
          rendered = true;
        } else {
          // Le jeton précédent a été consommé : repartir d'un widget vierge
          api.reset(widgetId);
        }
        api.execute(element);
      } catch (err: any) {
        settle(new CaptchaError(`Widget anti-robot indisponible (${err?.message ?? err}).`));
      }
    });
  };

  return () => {
    const run = queue.then(requestToken, requestToken);
    queue = run.catch(() => undefined);
    return run;
  };
}

// --- Implémentation navigateur ---

let apiPromise: Promise<TurnstileApi> | null = null;

function loadTurnstileApi(): Promise<TurnstileApi> {
  const existing = (window as any).turnstile as TurnstileApi | undefined;
  if (existing) return Promise.resolve(existing);

  apiPromise ??= new Promise<TurnstileApi>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = TURNSTILE_SCRIPT_URL;
    script.async = true;
    script.onload = () => {
      const api = (window as any).turnstile as TurnstileApi | undefined;
      if (api) resolve(api);
      else reject(new CaptchaError('Script Turnstile chargé sans API.'));
    };
    script.onerror = () =>
      reject(new CaptchaError('Impossible de charger la vérification anti-robot (réseau ou bloqueur).'));
    document.head.appendChild(script);
  }).catch((err) => {
    apiPromise = null; // permettre un nouvel essai (ex. retour du réseau)
    throw err;
  });
  return apiPromise;
}

function createBrowserHost(): CaptchaHost {
  const wrapper = document.createElement('div');
  wrapper.setAttribute('data-captcha-host', '');
  Object.assign(wrapper.style, {
    position: 'fixed',
    left: '50%',
    bottom: '16px',
    transform: 'translateX(-50%)',
    zIndex: '2147483000',
    padding: '0',
    borderRadius: '12px',
    pointerEvents: 'none',
  });

  const label = document.createElement('p');
  Object.assign(label.style, { display: 'none', margin: '0 0 8px', font: '600 13px system-ui, sans-serif', color: '#0f172a' });

  const slot = document.createElement('div');
  wrapper.append(label, slot);
  document.body.appendChild(wrapper);

  return {
    element: slot,
    show() {
      const isArabic = document.documentElement.lang === 'ar';
      label.textContent = isArabic ? 'تحقق سريع من أنك لست روبوتًا' : 'Vérification rapide anti-robot';
      label.dir = isArabic ? 'rtl' : 'ltr';
      label.style.display = 'block';
      Object.assign(wrapper.style, {
        padding: '12px',
        background: '#ffffff',
        boxShadow: '0 10px 30px rgba(15, 23, 42, 0.25)',
        pointerEvents: 'auto',
      });
    },
    hide() {
      label.style.display = 'none';
      Object.assign(wrapper.style, { padding: '0', background: 'transparent', boxShadow: 'none', pointerEvents: 'none' });
    },
  };
}

let browserProvider: (() => Promise<string>) | null = null;

/** Jeton Turnstile à transmettre à Supabase Auth, ou undefined si le CAPTCHA n'est pas configuré. */
export async function getCaptchaToken(): Promise<string | undefined> {
  const siteKey = getTurnstileSiteKey();
  if (!siteKey) return undefined;
  browserProvider ??= createTurnstileTokenProvider({
    siteKey,
    loadApi: loadTurnstileApi,
    createHost: createBrowserHost,
  });
  return browserProvider();
}
