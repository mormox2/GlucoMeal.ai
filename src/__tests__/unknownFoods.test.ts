import { describe, it, expect } from 'vitest';
import { componentToItem } from '../../server/mealItems';
import { findFoodMatch } from '../data/tunisianFoodDatabase';

const item = (name_fr: string) => componentToItem({ name_fr, estimated_weight_g: 120, confidence: 'high' }, 0, 'high');

describe('Aliment absent de la base : aucune valeur de glucides devinée', () => {
  it('demande la valeur au lieu d’en inventer une', () => {
    for (const name of ['Gâteau au beurre', 'Crêpe au fromage', 'Cake au café', 'Tarte maison', 'Cheesecake au miel']) {
      const res = item(name);
      expect(res.food_id, name).toBeUndefined();
      expect(res.needs_carb_check, name).toBe(true);
      expect(res.carbs_per_100g, name).toBe(0);
    }
  });

  it('propose ~0 g pour un aliment qui n’en contient presque pas, à confirmer', () => {
    const res = item('Omelette aux herbes');
    expect(res.carbs_per_100g).toBe(1);
    expect(res.needs_carb_check).toBe(true);
  });

  it('ne demande rien pour un aliment de la base', () => {
    expect(item('Couscous au poulet').needs_carb_check).toBeFalsy();
  });
});

describe('Un ingrédient secondaire ne désigne pas le plat', () => {
  it('ne prend pas un parfum ou une garniture pour l’aliment', () => {
    for (const name of ['Jus de fraise', 'Glace fraise', 'Pizza au thon', 'Tarte au citron']) {
      expect(findFoodMatch(name)?.item.name_fr, name).toBeUndefined();
    }
  });

  it('reconnaît toujours un aliment précédé de son contenant', () => {
    expect(findFoodMatch('Assiette de couscous au poulet')?.item.id).toBe('plat-new-couscous-poulet');
    expect(findFoodMatch('Tranche de pain')?.item.name_fr).toMatch(/pain/i);
  });
});

describe('Plats pris pour leur garniture', () => {
  it('ne confond pas une brik à l’œuf avec un œuf, ni une salade de poisson avec un couscous', () => {
    expect(findFoodMatch('Brik à l’oeuf')?.item.id).toBe('plat-12');
    expect(findFoodMatch('Salade de poisson')).toBeUndefined();
  });

  it('garde la semoule de couscous et la cuisse de poulet', () => {
    expect(findFoodMatch('Semoule de couscous')?.item.id).toBe('fec-07');
    expect(findFoodMatch('Cuisse de poulet')?.item.name_fr).toMatch(/poulet/i);
  });
});
