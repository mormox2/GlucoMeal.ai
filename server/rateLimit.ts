import { createHmac } from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';

/**
 * Limiteur de débit par adresse IP.
 *
 * Sur Vercel, chaque instance de fonction a sa propre mémoire : un compteur en mémoire ne limite donc
 * que l'instance qui reçoit la requête. Avec Upstash Redis (UPSTASH_REDIS_REST_URL/TOKEN, ou
 * KV_REST_API_URL/TOKEN posées par l'intégration Vercel), le compteur est partagé par toutes les
 * instances et la limite devient globale. Sans Redis, ou si Redis ne répond pas, le compteur en mémoire
 * prend le relais : la protection est alors seulement par instance, jamais absente.
 */

export interface RateLimitHit {
  /** Nombre de requêtes dans la fenêtre courante, celle-ci comprise. */
  count: number;
  /** Fin de la fenêtre courante (ms depuis l'époque). */
  resetAt: number;
}

export interface RateLimitStore {
  readonly kind: 'memory' | 'upstash';
  hit(key: string, windowMs: number): Promise<RateLimitHit>;
}

export function createMemoryStore(now: () => number = Date.now): RateLimitStore {
  const hits = new Map<string, RateLimitHit>();
  return {
    kind: 'memory',
    async hit(key, windowMs) {
      const t = now();
      const entry = hits.get(key);
      if (!entry || t >= entry.resetAt) {
        // Purge des compteurs expirés pour éviter une croissance illimitée de la mémoire
        if (hits.size > 10_000) {
          for (const [k, v] of hits) if (t >= v.resetAt) hits.delete(k);
        }
        const fresh = { count: 1, resetAt: t + windowMs };
        hits.set(key, fresh);
        return { ...fresh };
      }
      entry.count += 1;
      return { ...entry };
    },
  };
}

interface UpstashOptions {
  url: string;
  token: string;
  fetchImpl?: typeof fetch;
  timeoutMs?: number;
  now?: () => number;
}

/**
 * Compteur partagé dans Upstash Redis, via son API REST (aucune dépendance) et une transaction
 * /multi-exec : la clé est créée avec sa durée de vie si elle n'existe pas, puis incrémentée.
 */
export function createUpstashStore(options: UpstashOptions): RateLimitStore {
  const baseUrl = options.url.replace(/\/+$/, '');
  const fetchImpl = options.fetchImpl ?? fetch;
  const timeoutMs = options.timeoutMs ?? 1500;
  const now = options.now ?? Date.now;

  return {
    kind: 'upstash',
    async hit(key, windowMs) {
      const response = await fetchImpl(`${baseUrl}/multi-exec`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${options.token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify([
          ['SET', key, '0', 'PX', String(windowMs), 'NX'],
          ['INCR', key],
          ['PTTL', key],
        ]),
        signal: AbortSignal.timeout(timeoutMs),
      });
      const body: any = await response.json().catch(() => null);
      if (!response.ok || !Array.isArray(body)) {
        throw new Error(`Upstash ${response.status}: ${body?.error ?? 'réponse invalide'}`);
      }
      const failed = body.find((row: any) => row?.error);
      if (failed) throw new Error(`Upstash: ${failed.error}`);

      const count = Number(body[1]?.result);
      const ttl = Number(body[2]?.result);
      if (!Number.isFinite(count)) throw new Error('Upstash: compteur illisible');
      return { count, resetAt: now() + (ttl > 0 ? ttl : windowMs) };
    },
  };
}

/** Upstash si ses variables sont définies, sinon compteur en mémoire. */
export function createRateLimitStoreFromEnv(env: NodeJS.ProcessEnv = process.env): RateLimitStore {
  const url = env.UPSTASH_REDIS_REST_URL || env.KV_REST_API_URL;
  const token = env.UPSTASH_REDIS_REST_TOKEN || env.KV_REST_API_TOKEN;
  return url && token ? createUpstashStore({ url, token }) : createMemoryStore();
}

/**
 * Identifiant de client stocké dans Redis : HMAC de l'adresse IP, jamais l'adresse en clair.
 * La clé du HMAC (le jeton Upstash) reste sur le serveur.
 */
export function clientKey(ip: string, secret: string): string {
  return createHmac('sha256', secret).update(ip).digest('base64url').slice(0, 22);
}

interface LimiterOptions {
  /** Distingue les compteurs de deux limiteurs pour une même IP. */
  name: string;
  maxRequests: number;
  windowMs: number;
  message?: string;
  store: RateLimitStore;
  /** Utilisé si le stockage partagé échoue (panne, délai dépassé). */
  fallback: RateLimitStore;
  secret?: string;
}

let lastStoreWarning = 0;

export function rateLimiter(options: LimiterOptions) {
  const secret = options.secret ?? process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN ?? '';

  return (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || req.socket.remoteAddress || '127.0.0.1';
    const key = `glucomeal:rl:${options.name}:${options.store.kind === 'memory' ? ip : clientKey(ip, secret)}`;

    const count = async (): Promise<RateLimitHit> => {
      try {
        return await options.store.hit(key, options.windowMs);
      } catch (err: any) {
        if (Date.now() - lastStoreWarning > 60_000) {
          lastStoreWarning = Date.now();
          console.warn('Limiteur : stockage partagé indisponible, repli en mémoire :', err?.message ?? err);
        }
        return options.fallback.hit(key, options.windowMs);
      }
    };

    count()
      .then(({ count: hits, resetAt }) => {
        if (hits <= options.maxRequests) return next();
        const retryAfterSec = Math.max(1, Math.ceil((resetAt - Date.now()) / 1000));
        res.setHeader('Retry-After', String(retryAfterSec));
        res.status(429).json({
          error: options.message || 'Trop de requêtes. Veuillez patienter avant de réessayer.',
          retryAfterSec,
        });
      })
      .catch(next);
  };
}
