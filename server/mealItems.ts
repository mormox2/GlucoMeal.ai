import { findFoodMatch, calculateCarbsDeterministically, type FoodMatch } from '../src/data/tunisianFoodDatabase';
import { PORTION_BOUNDS_G } from '../src/utils/portion';
import { countedPortion, standardPortionG, type CountedPortion } from './standardPortions';

export type Confidence = 'high' | 'medium' | 'low';

export { PORTION_BOUNDS_G };

export interface AiComponent {
  name_fr?: string;
  name_ar?: string;
  estimated_weight_g?: number;
  confidence?: string;
  /** Mots de la description qui donnent la quantité de cet aliment (analyse de texte) */
  quantity_text?: string;
}

export interface MealItem {
  id: string;
  food_id?: string;
  name_fr: string;
  name_ar: string;
  category: string;
  estimated_weight_g: number;
  confirmed_weight_g: number;
  carbs_per_100g: number;
  calculated_carbs: number;
  confidence: Confidence;
  original_ai_weight_g: number;
  is_corrected: boolean;
  notes?: string;
  needs_carb_check?: boolean;
  /** D'où vient le poids quand il n'est pas une simple estimation (avis affiché sous l'aliment) */
  portion_basis?: 'standard' | 'count' | 'out_of_bounds';
  /** Nombre de portions standard comptées (portion_basis « count ») */
  portion_count?: number;
}

export interface MealAnalysis {
  meal_name: string;
  meal_name_ar?: string;
  notes: string;
  items: MealItem[];
  total_carbs: number;
  overall_confidence: Confidence;
  confidence_score: number;
  /** Points à relire avant toute dose (analyse de secours sans IA) */
  review_warnings?: string[];
  /** Fournisseur et modèle d'IA qui ont produit l'analyse (traçabilité), absent pour l'analyse locale */
  ai_model?: string;
}

// Aliments pratiquement sans glucides, reconnus seulement en tête du nom (« cake au café » est un cake)
const NEGLIGIBLE_CARBS_HEAD = /^(omelettes?|oeufs?|œufs?|thon|poisson|viande|poulet|agneau|huile|beurre|eau)(?=$|[\s,.'’])/i;

// Farine ou chapelure : ces aliments contiennent des glucides, même si la viande ou le poisson n'en a pas
const COATED_FOOD = /(?:^|\s)(?:pan[ée]e?s?|frite?s?|beignets?|nuggets)(?=$|[\s,.'’])/i;

/**
 * Valeur proposée pour un aliment absent de la base : ~0 g pour les aliments qui n'en contiennent
 * presque pas, sinon aucune (0 = à renseigner). Dans les deux cas l'utilisateur doit la confirmer
 * avant qu'une dose soit calculée : aucune valeur de glucides n'est devinée.
 */
function suggestCarbsPer100g(name: string): number {
  return NEGLIGIBLE_CARBS_HEAD.test(name.trim()) && !COATED_FOOD.test(name) ? 1 : 0;
}

/**
 * Aliment de la base désigné par un composant : par son nom français, sinon par son nom arabe. Un nom arabe
 * approximatif ne contredit pas un nom français presque sans glucides : « omelette » se dit « عجة », qui est
 * aussi l'ojja, comptée 220 g. À l'inverse, « حوت » (poisson) ne fait pas d'un poisson pané un aliment sans glucides.
 */
export function matchComponent(comp: AiComponent): FoodMatch | undefined {
  const nameFr = String(comp.name_fr ?? '');
  const match = findFoodMatch(nameFr);
  if (match || !comp.name_ar) return match;
  const arabicMatch = findFoodMatch(String(comp.name_ar));
  const suggested = suggestCarbsPer100g(nameFr);
  if (!arabicMatch) return undefined;
  const arabicCarbs = arabicMatch.item.carbs_per_100g;
  const isTooHigh = suggested > 0 && arabicMatch.quality === 'prefix' && arabicCarbs > suggested;
  const isTooLow = COATED_FOOD.test(nameFr) && arabicCarbs < 1;
  return isTooHigh || isTooLow ? undefined : arabicMatch;
}

function normalizeConfidence(value: unknown, fallback: Confidence): Confidence {
  return value === 'high' || value === 'medium' || value === 'low' ? value : fallback;
}

/**
 * Convertit un composant renvoyé par l'IA en aliment du repas : les glucides sont toujours
 * calculés de façon déterministe à partir de la base. Un aliment absent ou approximatif de la base,
 * ou une portion hors bornes, est marqué en confiance faible.
 * portion : 'standard' si l'utilisateur n'a pas indiqué de quantité, 'counted' s'il en a indiqué une. Le poids d'un
 * aliment de la base est alors sa portion standard, multipliée par le nombre d'assiettes ou de morceaux cité, et non
 * l'estimation du modèle ; il n'est jamais en confiance élevée. 'model' garde l'estimation du modèle.
 */
export function componentToItem(
  comp: AiComponent,
  idx: number,
  defaultConfidence: Confidence,
  portion: 'model' | 'standard' | 'counted' = 'model'
): MealItem {
  const name = (comp.name_fr || comp.name_ar || 'Aliment').toString().slice(0, 120);
  const match = matchComponent(comp);
  const matchedFood = match?.item;
  const isApproximate = !match || match.quality === 'prefix' || Boolean(match.item.needs_carb_check);

  let counted: CountedPortion | undefined;
  if (matchedFood && portion === 'standard') counted = { count: 1, portionG: standardPortionG(matchedFood) };
  else if (matchedFood && portion === 'counted') {
    counted = countedPortion(String(comp.quantity_text ?? ''), `${comp.name_fr ?? ''} ${comp.name_ar ?? ''}`, matchedFood);
  }
  const rawWeight = counted ? counted.count * counted.portionG : Number(comp.estimated_weight_g);
  let weight = Number.isFinite(rawWeight) && rawWeight > 0 ? Math.round(rawWeight) : 100;
  let outOfBounds = !(Number.isFinite(rawWeight) && rawWeight > 0);
  if (weight < PORTION_BOUNDS_G.min || weight > PORTION_BOUNDS_G.max) {
    weight = Math.min(PORTION_BOUNDS_G.max, Math.max(PORTION_BOUNDS_G.min, weight));
    outOfBounds = true;
  }

  const carbsPer100g = matchedFood ? matchedFood.carbs_per_100g : suggestCarbsPer100g(name);
  let confidence: Confidence =
    isApproximate || outOfBounds ? 'low' : normalizeConfidence(comp.confidence, defaultConfidence);
  if (counted && confidence === 'high') confidence = 'medium';
  const basis = outOfBounds ? 'out_of_bounds' : !counted ? undefined : portion === 'standard' ? 'standard' : 'count';

  return {
    id: `item-${idx + 1}`,
    food_id: matchedFood?.id,
    name_fr: matchedFood?.name_fr || name,
    name_ar: (comp.name_ar || matchedFood?.name_ar || '').toString().slice(0, 120),
    category: matchedFood?.category || 'plats',
    estimated_weight_g: weight,
    confirmed_weight_g: weight,
    carbs_per_100g: carbsPer100g,
    calculated_carbs: calculateCarbsDeterministically(weight, carbsPer100g),
    confidence,
    original_ai_weight_g: weight,
    is_corrected: false,
    needs_carb_check: matchedFood ? matchedFood.needs_carb_check : true,
    portion_basis: basis,
    portion_count: basis === 'count' ? counted?.count : undefined,
    notes:
      basis === 'out_of_bounds'
        ? 'Portion estimée hors des bornes plausibles : vérifiez le poids.'
        : basis === 'standard'
          ? 'Quantité non indiquée : portion standard, à ajuster à votre assiette.'
          : undefined,
  };
}

export function totalCarbs(items: MealItem[]): number {
  return items.reduce((sum, item) => sum + item.calculated_carbs, 0);
}

export function hasLowConfidenceItem(items: MealItem[]): boolean {
  return items.some((item) => item.confidence === 'low');
}
