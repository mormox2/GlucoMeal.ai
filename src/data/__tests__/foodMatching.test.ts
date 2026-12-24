import { describe, it, expect } from 'vitest';
import { TUNISIAN_FOOD_DATABASE, findFoodInDatabase, findFoodMatch } from '../tunisianFoodDatabase';

describe('Recherche d’aliments (findFoodInDatabase) : non-régression', () => {
  // Noms typiques renvoyés par l'IA → aliment attendu (id). Plusieurs de ces cas renvoyaient
  // auparavant un aliment sans rapport (ex. « Couscous au poulet » → poulet seul, 0 g de glucides).
  it.each([
    ['Couscous (semoule cuite vapeur)', 'fec-07'],
    ['Couscous au poulet', 'plat-new-couscous-poulet'],
    ['Couscous agneau légumes', 'plat-01'],
    ['Couscous Osban traditionnel', 'plat-new-couscous-osban'],
    ['Légumes de couscous', 'div-17'],
    ['Poulet mijoté', 'div-16'],
    ['Boisson gazeuse sucrée (ڤازوزة صغيرة)', 'div-07'],
    ['Coca zéro', 'div-08'],
    ['Boisson gazeuse sans sucre', 'div-08'],
    ['قازوزة لايت', 'div-08'],
    ['Pain tabouna', 'fec-04'],
    ['Pain', 'fec-01'],
    ['Pois chiches en bouillon', 'leg-01'],
    ['Pommes de terre', 'fec-10'],
    ['Lait', 'ind-09'],
    ['Dattes', 'div-01'],
    ['Ojja merguez', 'plat-04'],
    ['Riz', 'fec-09'],
    ['كسكسي', 'fec-07'],
    ['خبز', 'fec-01'],
    ['لبلابي', 'plat-03'],
    // Plats rattachés auparavant à la viande ou à l'œuf « cuit dans la sauce / lablabi » (≈ 0 g de glucides)
    ['Lablabi', 'plat-03'],
    ['Ojja', 'plat-04'],
    ['Jilbana', 'leg-06'],
    ['Mosli', 'plat-new-mosli-agneau'],
    ["Jus d'orange", 'ind-14'],
    ['jus d’orange pressé', 'ind-14'],
    ["Verre de jus d'orange", 'ind-14'],
    ['عصير برتقال', 'ind-14'],
    ['Pomme', 'div-18'],
    ['pommes', 'div-18'],
    ['Pomme verte', 'div-18'],
    ['تفاحة', 'div-18'],
    ['Oeuf', 'viande-oeuf-dur'],
  ])('« %s » → %s', (query, expectedId) => {
    expect(findFoodInDatabase(query)?.id).toBe(expectedId);
  });

  // Noms qui correspondaient à tort à un plat contenant le mot (glucides faux)
  it.each(['Sucre', 'Huile d’olive', 'Eau', 'Sauce tomate', 'Miel', 'Amandes', 'Tomates', 'سكر'])(
    '« %s » ne correspond plus à un plat sans rapport',
    (query) => {
      expect(findFoodInDatabase(query)).toBeUndefined();
    }
  );

  // Reconnus seulement par leur nom exact : une pomme (11 g/100 g) dans une tarte ou des frites ferait sous-estimer les glucides
  it.each([
    'Pomme de terre', 'Pommes de terre sautées', 'Pommes frites', 'Pommes dauphine', 'Pomme d’amour', 'Tarte aux pommes', 'Tarte pomme',
    'Compote de pommes', 'Jus de pomme', 'Vinaigre de pomme', 'عصير تفاح', 'تارت تفاح', 'خل التفاح',
  ])('« %s » n’est pas une pomme', (query) => {
    expect(findFoodInDatabase(query)?.id).not.toBe('div-18');
  });

  it.each(["Poulet au jus d'orange", "Gâteau au jus d'orange", "Salade d'orange au jus de citron", 'Jus de pomme', 'Jus de citron'])(
    '« %s » n’est pas un jus d’orange',
    (query) => {
      expect(findFoodInDatabase(query)?.id).not.toBe('ind-14');
    }
  );

  it('ne rattache jamais une négation (« sans sucre ») au mot nié', () => {
    const match = findFoodInDatabase('Yaourt sans sucre');
    expect(match?.carbs_per_100g ?? 0).toBeLessThan(6);
  });

  it('signale les correspondances approximatives (début de nom seulement)', () => {
    expect(findFoodMatch('Semoule')?.quality).toBe('prefix');
    expect(findFoodMatch('Couscous au poulet')?.quality).toBe('exact');
  });

  it('retrouve chaque aliment de la base par son nom et ses alias (ou un doublon portant exactement ce nom)', () => {
    for (const item of TUNISIAN_FOOD_DATABASE) {
      for (const name of [item.name_fr, ...(item.aliases || [])]) {
        const match = findFoodMatch(name);
        expect(match, name).toBeDefined();
        if (match!.item.id !== item.id) {
          // Égalité entre doublons de la base : l'aliment retenu porte exactement ce nom
          expect(match!.quality, `${name} → ${match!.item.id}`).toBe('exact');
        }
      }
    }
  });
});
