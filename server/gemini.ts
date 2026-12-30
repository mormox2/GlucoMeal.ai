import { GoogleGenAI } from '@google/genai';
import type { AiInput, AiResult } from './ai';

// Modèles configurables (les modèles Gemini sont régulièrement retirés : ne pas les figer dans le code)
export function getGeminiModel(): string {
  return process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
}

function getGeminiFallbackModel(): string | undefined {
  return process.env.GEMINI_FALLBACK_MODEL || undefined;
}

function getGeminiTimeoutMs(): number {
  return Number(process.env.GEMINI_TIMEOUT_MS) || 25000;
}

// Panne passagère du service (« high demand ») : reprise courte avant de changer de modèle ou de passer à
// l'analyse locale, qui donnerait un autre résultat pour le même repas. Un quota épuisé (429) n'est pas
// repris : il dure jusqu'à une minute. Le délai global (abortSignal) couvre toutes les tentatives.
const RETRY_OPTIONS = { attempts: 3, initialDelay: 1, maxDelay: 4, httpStatusCodes: [408, 500, 502, 503, 504] };

const SEED = 42;

// Client initialisé à la demande pour ne pas planter si la clé est absente
let aiClient: GoogleGenAI | null = null;
export function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }
  return aiClient;
}

/**
 * Appelle Gemini en mode JSON structuré, avec délai d'expiration, puis un modèle de repli s'il est
 * configuré (GEMINI_FALLBACK_MODEL). Les consignes passent par systemInstruction : les données de
 * l'utilisateur (texte, image) restent séparées des instructions.
 */
export async function callGemini<T>(
  ai: GoogleGenAI,
  input: AiInput,
  responseSchema: any,
  systemInstruction?: string
): Promise<AiResult<T>> {
  const part = 'image' in input ? { inlineData: input.image } : { text: input.text };
  const models = [getGeminiModel(), getGeminiFallbackModel()].filter((m): m is string => Boolean(m));
  let lastError: unknown;
  for (const model of models) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: [{ role: 'user', parts: [part] }],
        config: {
          responseMimeType: 'application/json',
          responseSchema,
          systemInstruction,
          // Graine fixe : la même description donne la même réponse, au mieux (sans garantie du service).
          // Pas de température : les modèles Gemini 3 l'ignorent et Google déconseille de la fixer.
          seed: SEED,
          httpOptions: { retryOptions: RETRY_OPTIONS },
          abortSignal: AbortSignal.timeout(getGeminiTimeoutMs()),
        },
      });
      const raw = response.text?.trim();
      if (!raw) throw new Error('Réponse vide du modèle.');
      // Google peut répondre avec un autre modèle que celui demandé (modèle retiré) : garder le vrai nom
      return { data: JSON.parse(raw) as T, model: `gemini/${response.modelVersion || model}` };
    } catch (err) {
      lastError = err;
      console.warn(`Gemini (${model}) en échec:`, (err as Error)?.message);
    }
  }
  throw lastError instanceof Error ? lastError : new Error('Échec de l’appel Gemini.');
}
