import { describe, it, expect } from 'vitest';
import { analyzeMealText } from '../../server/analysis';
import { parseTextLocally } from '../../server/localParser';
import { portionNotice } from '../utils/portion';

// Gemini simulé (aucun appel réseau) : un seul aliment, avec le poids estimé par le modèle
const analyzeBread = async (text: string, name_fr: string, quantity_text: string, estimated_weight_g: number, name_ar = '') => {
  const components = [{ name_fr, name_ar, quantity_text, estimated_weight_g, confidence: 'high' }];
  const gemini = { models: { generateContent: async () => ({ text: JSON.stringify({ meal_name: 'Repas', components }) }) } };
  const result = await analyzeMealText({ gemini, relay: null } as any, text, /[؀-ۿ]/.test(text));
  return result.items[0] as any;
};
const localBread = (text: string) => parseTextLocally(text)?.items.find((i) => /^fec-0[1-4]$/.test(i.food_id ?? ''));
const localWarnings = (text: string) => (parseTextLocally(text)?.review_warnings ?? []).join(' ');

// Valeur validée par un soignant le 25/12/2026 : un morceau de pain = 50 g
describe('Un morceau de pain pèse 50 g (analyse par l’IA)', () => {
  it.each([
    ['un morceau de pain', 'pain', 'un morceau', 30, 50],
    ['deux morceaux de pain', 'pain', 'deux morceaux', 80, 100],
    ['trois morceaux de pain', 'pain', 'trois morceaux', 90, 150],
    ['3 bouts de pain', 'pain', '3 bouts', 90, 150],
    ['deux morceaux de pain', 'pain', 'deux morceaux de pain', 80, 100],
    ['deux morceaux de pain complet', 'pain complet', 'deux morceaux', 80, 100],
    ['deux morceaux de baguette', 'baguette', 'deux morceaux', 80, 100],
    ['deux morceaux de pain tabouna', 'pain tabouna', 'deux morceaux', 80, 100],
    ['un demi morceau de pain', 'pain', 'un demi morceau', 40, 25],
  ])('« %s » (%s, « %s »)', async (text, name, quantity, modelWeight, weight) => {
    const item = await analyzeBread(text, name, quantity, modelWeight);
    expect(item.estimated_weight_g).toBe(weight);
    expect(item.confidence).not.toBe('high');
  });

  it.each([
    ['قطعتين خبز', 'قطعتين', 100],
    ['زوز قطع خبز', 'زوز قطع', 100],
    ['طرف خبز', 'طرف', 50],
    ['ثلاثة اطراف خبز', 'ثلاثة اطراف', 150],
  ])('« %s »', async (text, quantity, weight) => {
    expect((await analyzeBread(text, 'pain', quantity, 77, 'خبز')).estimated_weight_g).toBe(weight);
  });

  it('explique le calcul sous l’aliment', async () => {
    const item = await analyzeBread('deux morceaux de pain', 'pain', 'deux morceaux', 80);
    expect(portionNotice(item, 'fr')).toBe('2 × portion standard de 50 g : ajustez le poids si besoin.');
  });

  it.each([
    ['deux pains', 'pain', 'deux', 400],
    ['deux petits morceaux de pain', 'pain', 'deux petits morceaux', 60],
    ['des morceaux de pain', 'pain', 'des morceaux', 90],
    ['deux tranches de pain', 'pain', 'deux tranches', 60],
    ['80 g de pain', 'pain', '80 g', 80],
    ['deux morceaux de pizza', 'pizza', 'deux morceaux', 210],
  ])('garde le poids du modèle pour « %s »', async (text, name, quantity, weight) => {
    expect((await analyzeBread(text, name, quantity, weight)).estimated_weight_g).toBe(weight);
  });
});

describe('Un morceau de pain pèse 50 g (analyse de secours)', () => {
  it.each([
    ['un morceau de pain', 50],
    ['1 morceau de pain', 50],
    ['2 morceaux de pain', 100],
    ['2morceaux de pain', 100],
    ['deux morceaux de pain', 100],
    ['ojja et trois bouts de pain', 150],
    ['pain 2 morceaux', 100],
    ['deux morceaux de tabouna', 100],
    ['قطعتين خبز', 100],
    ['عجة وقطعتين خبز', 100],
  ])('« %s » : %i g, sans quantité ignorée', (text, weight) => {
    expect(localBread(text)?.estimated_weight_g).toBe(weight);
    expect(localWarnings(text)).not.toMatch(/Quantité|Non reconnu/);
  });

  it('sans quantité, compte la portion standard comme l’analyse par l’IA', () => {
    expect(localBread('ojja avec du pain')?.estimated_weight_g).toBe(50);
    expect(localBread('ojja avec du pain tabouna')?.estimated_weight_g).toBe(75);
  });

  it('ne donne pas au pain la quantité d’un autre aliment', () => {
    expect(localBread('2 morceaux de viande et du pain')?.estimated_weight_g).toBe(50);
    expect(localBread('du pain, 2 morceaux de viande')?.estimated_weight_g).toBe(50);
    expect(localWarnings('2 briks et 2 morceaux de pain')).toContain('Quantité non prise en compte : 2');
  });

  it('garde 35 g par tranche, valeur non concernée par la validation', () => {
    expect(localBread('2 tranches de pain')?.estimated_weight_g).toBe(70);
  });
});
