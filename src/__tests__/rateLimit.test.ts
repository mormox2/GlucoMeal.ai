import { describe, it, expect, vi, beforeAll, afterAll } from 'vitest';
import express from 'express';
import type { Server } from 'http';
import type { AddressInfo } from 'net';
import {
  clientKey,
  createMemoryStore,
  createRateLimitStoreFromEnv,
  createUpstashStore,
  rateLimiter,
  type RateLimitStore,
} from '../../server/rateLimit';

/** Faux Upstash : interprète la transaction SET NX / INCR / PTTL comme le ferait Redis. */
function fakeUpstash(now: () => number) {
  const data = new Map<string, { value: number; expiresAt: number }>();
  const requests: { url: string; auth: string | null; commands: any[] }[] = [];
  const fetchImpl = vi.fn(async (url: string | URL | Request, init?: RequestInit) => {
    const commands = JSON.parse(String(init?.body));
    requests.push({ url: String(url), auth: new Headers(init?.headers).get('authorization'), commands });
    const results = commands.map(([cmd, key, ...args]: any[]) => {
      const entry = data.get(key);
      const alive = entry && entry.expiresAt > now() ? entry : undefined;
      if (cmd === 'SET') {
        if (alive) return { result: null };
        data.set(key, { value: Number(args[0]), expiresAt: now() + Number(args[2]) });
        return { result: 'OK' };
      }
      if (cmd === 'INCR') {
        alive!.value += 1;
        return { result: alive!.value };
      }
      if (cmd === 'PTTL') return { result: alive ? alive.expiresAt - now() : -2 };
      return { error: `ERR unknown command ${cmd}` };
    });
    return new Response(JSON.stringify(results), { status: 200 });
  });
  return { fetchImpl: fetchImpl as unknown as typeof fetch, requests };
}

describe('createUpstashStore', () => {
  it('envoie une transaction /multi-exec authentifiée et compte dans la fenêtre', async () => {
    let t = 1_000_000;
    const fake = fakeUpstash(() => t);
    const store = createUpstashStore({ url: 'https://eu1-x.upstash.io/', token: 'tok', fetchImpl: fake.fetchImpl, now: () => t });

    expect(await store.hit('k', 60_000)).toEqual({ count: 1, resetAt: t + 60_000 });
    t += 10_000;
    expect(await store.hit('k', 60_000)).toEqual({ count: 2, resetAt: 1_000_000 + 60_000 });

    expect(fake.requests[0].url).toBe('https://eu1-x.upstash.io/multi-exec');
    expect(fake.requests[0].auth).toBe('Bearer tok');
    expect(fake.requests[0].commands).toEqual([
      ['SET', 'k', '0', 'PX', '60000', 'NX'],
      ['INCR', 'k'],
      ['PTTL', 'k'],
    ]);

    // Nouvelle fenêtre après expiration
    t += 60_000;
    expect((await store.hit('k', 60_000)).count).toBe(1);
  });

  it('lève une erreur si Upstash refuse la requête ou renvoie une erreur de commande', async () => {
    const unauthorized = createUpstashStore({
      url: 'https://x.upstash.io',
      token: 'bad',
      fetchImpl: (async () => new Response(JSON.stringify({ error: 'WRONGPASS' }), { status: 401 })) as any,
    });
    await expect(unauthorized.hit('k', 1000)).rejects.toThrow(/401/);

    const commandError = createUpstashStore({
      url: 'https://x.upstash.io',
      token: 'tok',
      fetchImpl: (async () =>
        new Response(JSON.stringify([{ result: 'OK' }, { error: 'ERR value is not an integer' }, { result: 10 }]))) as any,
    });
    await expect(commandError.hit('k', 1000)).rejects.toThrow(/not an integer/);
  });
});

describe('createRateLimitStoreFromEnv', () => {
  it('choisit Upstash avec ses variables ou celles de l’intégration Vercel, sinon la mémoire', () => {
    expect(createRateLimitStoreFromEnv({}).kind).toBe('memory');
    expect(createRateLimitStoreFromEnv({ UPSTASH_REDIS_REST_URL: 'https://x', UPSTASH_REDIS_REST_TOKEN: 't' }).kind).toBe('upstash');
    expect(createRateLimitStoreFromEnv({ KV_REST_API_URL: 'https://x', KV_REST_API_TOKEN: 't' }).kind).toBe('upstash');
    expect(createRateLimitStoreFromEnv({ UPSTASH_REDIS_REST_URL: 'https://x' }).kind).toBe('memory');
  });
});

describe('clientKey', () => {
  it('ne contient jamais l’adresse IP en clair et reste stable', () => {
    const key = clientKey('203.0.113.7', 'secret');
    expect(key).not.toContain('203');
    expect(key).toBe(clientKey('203.0.113.7', 'secret'));
    expect(key).not.toBe(clientKey('203.0.113.8', 'secret'));
    expect(key).not.toBe(clientKey('203.0.113.7', 'autre-secret'));
  });
});

describe('rateLimiter (Express)', () => {
  let server: Server;
  let baseUrl = '';
  const failingStore: RateLimitStore = {
    kind: 'upstash',
    hit: vi.fn(async () => {
      throw new Error('ECONNRESET');
    }),
  };
  let sharedStore: RateLimitStore;

  beforeAll(async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    let t = 5_000_000;
    const fake = fakeUpstash(() => t);
    sharedStore = createUpstashStore({ url: 'https://x.upstash.io', token: 'tok', fetchImpl: fake.fetchImpl, now: () => t });

    const app = express();
    const ok = (_req: express.Request, res: express.Response) => res.json({ ok: true });
    app.get('/a', rateLimiter({ name: 'a', maxRequests: 2, windowMs: 60_000, message: 'Stop A', store: sharedStore, fallback: createMemoryStore(), secret: 's' }), ok);
    app.get('/b', rateLimiter({ name: 'b', maxRequests: 2, windowMs: 60_000, store: sharedStore, fallback: createMemoryStore(), secret: 's' }), ok);
    app.get('/down', rateLimiter({ name: 'down', maxRequests: 1, windowMs: 60_000, store: failingStore, fallback: createMemoryStore() }), ok);
    server = app.listen(0);
    await new Promise<void>((resolve) => server.once('listening', () => resolve()));
    baseUrl = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  });

  afterAll(() => {
    server?.close();
    vi.restoreAllMocks();
  });

  it('laisse passer maxRequests requêtes puis répond 429 avec Retry-After', async () => {
    expect((await fetch(`${baseUrl}/a`)).status).toBe(200);
    expect((await fetch(`${baseUrl}/a`)).status).toBe(200);
    const blocked = await fetch(`${baseUrl}/a`);
    expect(blocked.status).toBe(429);
    expect(Number(blocked.headers.get('retry-after'))).toBeGreaterThan(0);
    const body = await blocked.json();
    expect(body.error).toBe('Stop A');
    expect(body.retryAfterSec).toBeGreaterThan(0);
  });

  it('chaque limiteur a son propre compteur', async () => {
    expect((await fetch(`${baseUrl}/b`)).status).toBe(200);
  });

  it('se replie sur la mémoire si le stockage partagé est en panne (jamais sans limite)', async () => {
    expect((await fetch(`${baseUrl}/down`)).status).toBe(200);
    expect((await fetch(`${baseUrl}/down`)).status).toBe(429);
    expect(failingStore.hit).toHaveBeenCalled();
  });
});
