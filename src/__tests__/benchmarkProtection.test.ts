import { describe, it, expect, beforeAll, afterAll, afterEach } from 'vitest';
import type { Server } from 'http';
import type { AddressInfo } from 'net';

// Le test de vision consomme le quota Gemini et n'a pas d'écran en production : il doit y être fermé.
let server: Server;
let baseUrl = '';

beforeAll(async () => {
  process.env.VERCEL = '1';
  process.env.GEMINI_API_KEY = '';
  process.env.AI_RELAY_API_KEY = '';
  process.env.UPSTASH_REDIS_REST_URL = '';
  process.env.KV_REST_API_URL = '';
  process.env.ENABLE_VISION_BENCHMARK = '';
  const { app } = await import('../../server');
  server = app.listen(0);
  await new Promise<void>((resolve) => server.once('listening', () => resolve()));
  baseUrl = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});
afterEach(() => void (process.env.ENABLE_VISION_BENCHMARK = ''));
afterAll(() => void server?.close());

const liveVision = (body: unknown) =>
  fetch(`${baseUrl}/api/benchmark/live-vision`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

describe('POST /api/benchmark/live-vision', () => {
  it('est fermé en production', async () => {
    const res = await liveVision({ mealId: 1, imageBase64: 'data:image/jpeg;base64,AAAA' });
    expect(res.status).toBe(404);
    expect((await res.json()).code).toBe('BENCHMARK_DISABLED');
  });

  it('exige une photo quand il est activé', async () => {
    process.env.ENABLE_VISION_BENCHMARK = '1';
    expect((await liveVision({ mealId: 1 })).status).toBe(400);
  });

  it('se limite à 5 essais par minute quand il est activé', async () => {
    process.env.ENABLE_VISION_BENCHMARK = '1';
    const statuses = [];
    for (let i = 0; i < 6; i++) statuses.push((await liveVision({ mealId: 1 })).status);
    expect(statuses.at(-1)).toBe(429);
  });
});
