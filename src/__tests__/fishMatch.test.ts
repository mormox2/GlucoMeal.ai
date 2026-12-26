import { describe, it, expect } from 'vitest';
import { componentToItem } from '../../server/mealItems';
import { findFoodMatch } from '../data/tunisianFoodDatabase';

const item = (name_fr: string, name_ar = '') =>
  componentToItem({ name_fr, name_ar, estimated_weight_g: 150, quantity_text: '', confidence: 'high' }, 0, 'medium', 'standard');

// « Un poisson » était compté comme 300 g de couscous au poisson (72 g de glucides), sans alerte
describe('Un poisson n’est pas un couscous', () => {
  it.each(['poisson', 'Poissons', 'assiette de poisson', 'حوت', 'سمك'])('« %s » ne compte aucun glucide', (name) => {
    expect(findFoodMatch(name)?.item.id).toBe('viande-poisson-grille');
    expect(item(name).calculated_carbs).toBe(0);
  });

  it.each([
    ['poisson frit', 'حوت', 'viande-poisson-frit'],
    ['poissons panés', 'سمك', 'viande-poisson-pane'],
  ])('« %s » (« %s ») n’est pas un poisson sans glucides', (name_fr, name_ar, id) => {
    expect(item(name_fr, name_ar).food_id).toBe(id);
  });

  it('demande les glucides d’un beignet de poisson, absent de la base', () => {
    const fish = item('beignets de poisson', 'حوت');
    expect(fish.food_id).toBeUndefined();
    expect(fish.needs_carb_check).toBe(true);
    expect(fish.carbs_per_100g).toBe(0); // 0 = à renseigner, et non une valeur proposée
  });
});

describe('Les plats de poisson restent reconnus', () => {
  it.each([
    ['couscous au poisson', 'plat-02'],
    ['كسكسي بالحوت', 'plat-02'],
    ['couscous au mérou', 'reg-16'],
    ['Couscous au mérou de Djerba', 'reg-16'],
    ['كسكسي بالمناني', 'reg-16'],
    ['poisson grillé', 'viande-poisson-grille'],
    ['حوت مشوي', 'viande-poisson-grille'],
    ['poisson au four', 'viande-poisson-four'],
    ['mosli poisson', 'plat-new-mosli-poisson'],
    ['chorba frik poisson', 'plat-new-chorba-frik-poisson'],
  ])('« %s » → %s', (name, id) => {
    expect(findFoodMatch(name)?.item.id).toBe(id);
  });

  it('ne prend pas un plat inconnu pour un poisson sans glucides', () => {
    for (const name of ['Riz au poisson', 'Salade de poisson', 'Soupe de poisson']) {
      expect(findFoodMatch(name), name).toBeUndefined();
    }
  });
});
