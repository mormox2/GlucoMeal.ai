// Bornes de plausibilité d'une portion (en grammes), pour l'IA comme pour la saisie manuelle
export const PORTION_BOUNDS_G = { min: 5, max: 1500 };

/**
 * Poids saisi à la main. Renvoie null tant que la saisie n'est pas un poids plausible : elle
 * n'est jamais corrigée en silence (« 1 » en cours de frappe ne devient pas « 5 »).
 */
export function parsePortionWeight(text: string): number | null {
  const trimmed = text.trim();
  if (!/^\d+([.,]\d+)?$/.test(trimmed)) return null;
  const weight = Math.round(Number(trimmed.replace(',', '.')));
  return weight >= PORTION_BOUNDS_G.min && weight <= PORTION_BOUNDS_G.max ? weight : null;
}

/** Glucides pour 100 g saisis à la main (étiquette, table). Une case vide ne vaut jamais 0 g. */
export function parseCarbsPer100g(text: string): number | null {
  const trimmed = text.trim();
  if (!/^\d+([.,]\d+)?$/.test(trimmed)) return null;
  const carbs = Math.round(Number(trimmed.replace(',', '.')) * 10) / 10;
  return carbs <= 100 ? carbs : null;
}
