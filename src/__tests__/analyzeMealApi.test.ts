import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import type { Server } from 'http';
import type { AddressInfo } from 'net';

// API d'analyse sans clé Gemini : elle ne doit jamais inventer de glucides.
let server: Server;
let baseUrl = '';

beforeAll(async () => {
  process.env.VERCEL = '1'; // empêche le démarrage automatique du serveur Vite
  // Clé vide plutôt que supprimée : `import 'dotenv/config'` (server.ts) recharge les variables
  // absentes depuis .env, mais n'écrase jamais une variable déjà définie. Sans cela, un .env local
  // avec une clé réelle ferait appeler Gemini (réseau) et rendrait ces tests non déterministes.
  process.env.GEMINI_API_KEY = '';
  process.env.AI_RELAY_API_KEY = '';
  // Limiteur en mémoire : jamais de Redis réel pendant les tests
  process.env.UPSTASH_REDIS_REST_URL = '';
  process.env.KV_REST_API_URL = '';
  const { app } = await import('../../server');
  server = app.listen(0);
  await new Promise<void>((resolve) => server.once('listening', () => resolve()));
  baseUrl = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});

afterAll(() => {
  server?.close();
});

async function analyze(body: Record<string, unknown>) {
  const res = await fetch(`${baseUrl}/api/analyze-meal`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  return { status: res.status, data: await res.json() };
}

describe('POST /api/analyze-meal sans IA disponible', () => {
  it('photo : erreur 503 au lieu d’un couscous fictif', async () => {
    const { status, data } = await analyze({ mode: 'photo', image: 'data:image/jpeg;base64,AAAA' });
    expect(status).toBe(503);
    expect(data.code).toBe('AI_UNAVAILABLE');
    expect(data.items).toBeUndefined();
    expect(data.total_carbs).toBeUndefined();
  });

  it('étiquette : erreur 503', async () => {
    const { status } = await analyze({ mode: 'label_photo', image: 'data:image/jpeg;base64,AAAA' });
    expect(status).toBe(503);
  });

  it('texte non reconnu : erreur 422 au lieu d’un repas par défaut', async () => {
    const { status, data } = await analyze({ mode: 'text', text: 'salade verte et poisson grillé' });
    expect(status).toBe(422);
    expect(data.code).toBe('NO_FOOD_RECOGNIZED');
  });

  it('texte reconnu localement : aliments détectés, confiance moyenne', async () => {
    const { status, data } = await analyze({ mode: 'text', text: 'couscous au poulet' });
    expect(status).toBe(200);
    expect(data.items.map((i: any) => [i.name_fr.split(' ')[0], i.calculated_carbs])).toEqual([
      ['Couscous', 62],
      ['Poulet', 0],
    ]);
    expect(data.overall_confidence).toBe('medium');
  });

  it('code-barres vide : erreur 400 au lieu d’un produit de démonstration', async () => {
    const { status, data } = await analyze({ mode: 'barcode', barcode: '' });
    expect(status).toBe(400);
    expect(data.code).toBe('BARCODE_MISSING');
  });

  it('code-barres inconnu : erreur 404 au lieu de 25 g par défaut', async () => {
    const { status, data } = await analyze({ mode: 'barcode', barcode: '1234567' });
    expect(status).toBe(404);
    expect(data.code).toBe('BARCODE_NOT_FOUND');
  });

  it('mode inconnu : erreur 400', async () => {
    const { status } = await analyze({ mode: 'photo' });
    expect(status).toBe(400);
  });
});

describe('API de synchronisation retirée', () => {
  it.each(['/api/sync/pull/GLUCO-AAAA-BBBB', '/api/sync/push'])('%s répond 410', async (path) => {
    const res = await fetch(`${baseUrl}${path}`, { method: path.endsWith('push') ? 'POST' : 'GET' });
    expect(res.status).toBe(410);
  });
});

describe('Durcissement HTTP', () => {
  it('refuse une description trop longue', async () => {
    const { status, data } = await analyze({ mode: 'text', text: 'couscous '.repeat(80) });
    expect(status).toBe(400);
    expect(data.code).toBe('TEXT_TOO_LONG');
  });

  it('exige une photo pour le test de vision du benchmark', async () => {
    const res = await fetch(`${baseUrl}/api/benchmark/live-vision`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mealId: 1 }),
    });
    expect(res.status).toBe(400);
  });

  it('n’autorise pas un site tiers en CORS', async () => {
    const res = await fetch(`${baseUrl}/api/analyze-meal`, {
      method: 'OPTIONS',
      headers: { Origin: 'https://site-malveillant.example', 'Access-Control-Request-Method': 'POST' },
    });
    expect(res.status).toBe(403);
    expect(res.headers.get('access-control-allow-origin')).toBeNull();
  });

  it('autorise l’origine de production', async () => {
    const res = await fetch(`${baseUrl}/api/analyze-meal`, {
      method: 'OPTIONS',
      headers: { Origin: 'https://glucomeal-ai.vercel.app', 'Access-Control-Request-Method': 'POST' },
    });
    expect(res.status).toBe(204);
    expect(res.headers.get('access-control-allow-origin')).toBe('https://glucomeal-ai.vercel.app');
  });

  it('envoie des en-têtes de sécurité sur l’API', async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    expect(res.headers.get('x-content-type-options')).toBe('nosniff');
    expect(res.headers.get('content-security-policy')).toContain("default-src 'none'");
    expect(res.headers.get('cache-control')).toBe('no-store');
  });
});
