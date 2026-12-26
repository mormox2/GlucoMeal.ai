import { describe, it, expect } from 'vitest';
import { componentToItem } from '../../server/mealItems';

const item = (name_fr: string, name_ar: string) =>
  componentToItem({ name_fr, name_ar, estimated_weight_g: 120, quantity_text: '', confidence: 'high' }, 0, 'medium', 'standard');

// « عجة » désigne l'omelette en arabe et l'ojja en Tunisie : « une omelette » comptait 220 g d'ojja (9 g de glucides)
describe('Le nom arabe approximatif ne contredit pas un nom français presque sans glucides', () => {
  it.each([
    ['omelette', 'عجة'],
    ['Omelette nature', 'عجة'],
    ['œufs brouillés', 'عجة'],
  ])('« %s » (« %s ») n’est pas une ojja', (name_fr, name_ar) => {
    const omelette = item(name_fr, name_ar);
    expect(omelette.food_id).toBeUndefined();
    expect(omelette.name_fr).toBe(name_fr);
    expect(omelette.estimated_weight_g).toBe(120);
    expect(omelette.calculated_carbs).toBeLessThanOrEqual(1);
    // La valeur proposée reste à confirmer avant toute dose
    expect(omelette.needs_carb_check).toBe(true);
    expect(omelette.confidence).toBe('low');
  });
});

describe('Le nom arabe continue de servir quand il est utile', () => {
  it.each([
    ['ojja', 'عجة', 'plat-04'],
    ['', 'عجة', 'plat-04'],
    ['œufs', 'بيض', 'viande-oeuf-dur'],
    ['plat du jour', 'لبلابي', 'plat-03'],
    ['viande en sauce', 'دجاج', 'div-16'],
  ])('« %s » (« %s ») → %s', (name_fr, name_ar, id) => {
    expect(item(name_fr, name_ar).food_id).toBe(id);
  });
});
