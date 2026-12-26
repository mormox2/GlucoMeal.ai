import { describe, it, expect } from 'vitest';
import { componentToItem } from '../../server/mealItems';
import { parseTextLocally } from '../../server/localParser';
import { findFoodMatch } from '../data/tunisianFoodDatabase';

const item = (name_fr: string, name_ar = '') =>
  componentToItem({ name_fr, name_ar, estimated_weight_g: 200, quantity_text: '', confidence: 'high' }, 0, 'medium');

// Valeurs déclarées validées par un soignant le 2026-12-26
describe('Poisson frit : compté comme fariné (5 g / 100 g), enrobage à confirmer', () => {
  it.each([
    ['Poisson frit', ''],
    ['Poisson frit (rougets)', ''],
    ['Petits poissons frits', 'حوت مقلي'],
    ['Rougets frits', ''],
    ['Sardines frites', ''],
    ['', 'حوت مقلي'],
    ['', 'سمك مقلي'],
  ])('« %s » « %s »', (fr, ar) => {
    const fish = item(fr, ar);
    expect(fish.food_id).toBe('viande-poisson-frit');
    expect(fish.calculated_carbs).toBe(10);
    expect(fish.confidence).toBe('low');
    // Fariné ou pané ne se voit pas toujours : aucune dose avant confirmation
    expect(fish.needs_carb_check).toBe(true);
  });
});

describe('Poisson pané : 13 g / 100 g', () => {
  it.each(['Poisson pané', 'Poissons panés', 'Rouget pané', 'Filet de poisson pané', 'Filets de merlan panés', 'Poisson pané frit'])('« %s »', (name) => {
    const fish = item(name);
    expect(fish.food_id).toBe('viande-poisson-pane');
    expect(fish.calculated_carbs).toBe(26);
    expect(fish.needs_carb_check).toBeFalsy();
  });
});

describe('Légumes ajoutés', () => {
  it.each([
    ['Salade verte', 'legume-salade-verte', 3],
    ['Laitue', 'legume-salade-verte', 3],
    ['Salade et citron', 'legume-salade-verte', 3],
    ['Courge / Potiron', 'legume-courge', 9],
    ['Potiron', 'legume-courge', 9],
    ['قرع', 'legume-courge', 9],
    ['Navet', 'legume-navet', 7],
    ['navets', 'legume-navet', 7],
    ['لفت', 'legume-navet', 7],
  ])('« %s » → %s', (name, id, carbs) => {
    const vegetable = item(name);
    expect(vegetable.food_id).toBe(id);
    expect(vegetable.calculated_carbs).toBe(carbs);
    expect(vegetable.needs_carb_check).toBeFalsy();
  });
});

describe('Un plat qui contient ces aliments n’est pas compté comme eux', () => {
  it.each([
    'Riz au poisson frit',
    'Sandwich au poisson pané',
    'Poisson et frites',
    'Poisson frites',
    'Beignets de poisson',
    'Courge farcie au riz',
    'Soupe de potiron',
    'Gratin de potiron',
    'Graines de courge',
    'Navets farcis',
    'Salade verte au thon et riz',
  ])('« %s » reste inconnu', (name) => {
    expect(findFoodMatch(name)).toBeUndefined();
    expect(item(name).needs_carb_check).toBe(true);
  });
});

describe('Analyse de secours', () => {
  const names = (text: string) => (parseTextLocally(text)?.items ?? []).map((i) => i.name_fr);

  it('ne compte pas un poisson frit en arabe comme des frites', () => {
    expect(names('حوت مقلي')).toEqual([]);
    expect(names('سمك مقلي و خبز')).toEqual(['Pain blanc standard']);
    expect(parseTextLocally('سمك مقلي و خبز')?.review_warnings?.join(' ')).toContain('سمك');
  });

  it('compte toujours les frites', () => {
    expect(names('بطاطا مقلية')).toEqual(['Frites maison']);
    expect(names('حوت مشوي و بطاطا مقلية')).toEqual(['Frites maison']);
  });
});
