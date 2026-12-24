import type { MealComponentItem } from '../types';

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

/**
 * Avis affiché sous un aliment quand son poids est supposé ou calculé par l'application, et non indiqué
 * par l'utilisateur. Rien une fois le poids corrigé à la main.
 */
export function portionNotice(item: MealComponentItem, language: 'fr' | 'ar'): string | null {
  if (item.is_corrected || !item.portion_basis) return null;
  const isArabic = language === 'ar';
  const weight = item.estimated_weight_g;
  if (item.portion_basis === 'out_of_bounds') {
    return isArabic ? 'الوزن المقدر خارج الحدود المعقولة: تحقق منه.' : 'Poids estimé hors des limites plausibles : vérifiez-le.';
  }
  if (item.portion_basis === 'count' && item.portion_count) {
    const portion = Math.round(weight / item.portion_count);
    const count = isArabic ? String(item.portion_count) : String(item.portion_count).replace('.', ',');
    return isArabic
      ? `${count} × حصة عادية من ${portion} غ: عدّل الوزن إذا لزم الأمر.`
      : `${count} × portion standard de ${portion} g : ajustez le poids si besoin.`;
  }
  return isArabic
    ? `الكمية غير مذكورة: حصة عادية من ${weight} غ، عدّلها حسب صحنك.`
    : `Quantité non indiquée : portion standard de ${weight} g, à ajuster à votre assiette.`;
}
