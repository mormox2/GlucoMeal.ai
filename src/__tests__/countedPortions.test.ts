import { describe, it, expect } from 'vitest';
import { analyzeMealText } from '../../server/analysis';
import { portionNotice } from '../utils/portion';

type Component = { name_fr: string; name_ar?: string; estimated_weight_g: number; quantity_text: string };

// Gemini simulé (aucun appel réseau) : renvoie toujours les composants donnés
const analyze = (text: string, components: Component[]) =>
  analyzeMealText(
    {
      gemini: {
        models: {
          generateContent: async () => ({
            text: JSON.stringify({ meal_name: 'Repas', components: components.map((c) => ({ confidence: 'high', ...c })) }),
          }),
        },
      },
      relay: null,
    } as any,
    text,
    /[؀-ۿ]/.test(text)
  );

describe('Un nombre d’assiettes ou de pièces multiplie la portion standard', () => {
  // Poids du modèle : ceux observés le 24/12/2026 (« deux assiettes de makrouna » comptait 300 g, soit 75 g de glucides)
  it.each([
    ['deux assiettes de makrouna', 'makrouna', 'deux assiettes', 300, 500, 125],
    ['2 assiettes de makrouna', 'makrouna', '2 assiettes', 300, 500, 125],
    ['1 assiette de makrouna', 'makrouna', '1 assiette', 150, 250, 63],
    ['une demi-assiette de couscous', 'couscous', 'une demi-assiette', 90, 110, 31],
    ['trois portions de makrouna', 'makrouna', 'trois portions', 450, 750, 188],
    ['deux couscous', 'couscous', 'deux', 300, 440, 123],
    ['deux briks', 'brik', 'deux', 100, 160, 26],
    ['deux briks', 'brik', 'deux briks', 100, 160, 26],
    ['deux oranges', 'orange', 'deux', 260, 300, 29],
  ])('« %s » (%s, « %s »)', async (text, name_fr, quantity_text, modelWeight, weight, carbs) => {
    const result = await analyze(text, [{ name_fr, estimated_weight_g: modelWeight, quantity_text }]);
    expect(result.items[0].estimated_weight_g).toBe(weight);
    expect(result.total_carbs).toBe(carbs);
    expect(result.items[0].confidence).not.toBe('high');
    expect(result.review_warnings).toBeUndefined();
  });

  it.each([
    ['زوز صحون مقرونة', 'makrouna', 'مقرونة', 'زوز صحون', 500],
    ['٢ صحون مقرونة', 'makrouna', 'مقرونة', '٢ صحون', 500],
    ['صحنين مقرونة', 'makrouna', 'مقرونة', 'صحنين', 500],
    ['زوز كعبات بريك', 'brik', 'بريك', 'زوز كعبات', 160],
    ['برتقالتين', 'orange', 'برتقالة', 'برتقالتين', 300],
  ])('« %s »', async (text, name_fr, name_ar, quantity_text, weight) => {
    const result = await analyze(text, [{ name_fr, name_ar, estimated_weight_g: 120, quantity_text }]);
    expect(result.items[0].estimated_weight_g).toBe(weight);
  });
});

describe('Le poids du modèle est gardé quand la portion de la base ne correspond pas à l’unité citée', () => {
  it.each([
    ['trois dattes', 'dattes', 'trois', 30], // la portion de la base compte déjà 3 dattes
    ['trois morceaux de pain', 'pain', 'trois morceaux', 90],
    ['deux pains', 'pain', 'deux', 400], // la portion de la base est un morceau
    ['deux grandes assiettes de makrouna', 'makrouna', 'deux grandes assiettes', 700],
    ['deux verres de coca', 'coca', 'deux verres', 400],
    ['une assiette et demie de makrouna', 'makrouna', 'une assiette et demie', 375],
    ['300 g de makrouna', 'makrouna', '300 g', 300],
    ['ملعقتين كسكسي', 'couscous', 'ملعقتين', 40],
  ])('« %s »', async (text, name_fr, quantity_text, weight) => {
    const result = await analyze(text, [{ name_fr, estimated_weight_g: weight, quantity_text }]);
    expect(result.items[0].estimated_weight_g).toBe(weight);
  });
});

describe('Une quantité attribuée à plusieurs aliments', () => {
  it('demande une relecture au lieu de compter deux fois les glucides', async () => {
    const result = await analyze('deux assiettes de couscous et makrouna', [
      { name_fr: 'couscous', estimated_weight_g: 220, quantity_text: 'deux assiettes' },
      { name_fr: 'makrouna', estimated_weight_g: 250, quantity_text: 'deux assiettes' },
    ]);
    expect(result.items.map((i) => i.estimated_weight_g)).toEqual([220, 250]);
    expect(result.review_warnings?.[0]).toMatch(/deux assiettes/);
    expect(result.overall_confidence).toBe('low');
  });

  it('ne gêne pas un plat avec sa viande, sans glucides', async () => {
    const result = await analyze('deux assiettes de couscous agneau', [
      { name_fr: 'couscous', estimated_weight_g: 300, quantity_text: 'deux assiettes' },
      { name_fr: "viande d'agneau", estimated_weight_g: 100, quantity_text: 'deux assiettes' },
    ]);
    expect(result.items[0].estimated_weight_g).toBe(440);
    expect(result.review_warnings).toBeUndefined();
  });
});

describe('Avis de portion affiché sous l’aliment', () => {
  const first = async (text: string, component: Component) => (await analyze(text, [component])).items[0] as any;

  it('signale une portion standard supposée, en français et en arabe', async () => {
    const item = await first('makrouna', { name_fr: 'makrouna', estimated_weight_g: 200, quantity_text: '' });
    expect(portionNotice(item, 'fr')).toBe('Quantité non indiquée : portion standard de 250 g, à ajuster à votre assiette.');
    expect(portionNotice(item, 'ar')).toMatch(/250/);
    expect(portionNotice(item, 'ar')).not.toMatch(/[a-z]/i);
  });

  it('explique le calcul d’une quantité comptée', async () => {
    const item = await first('deux assiettes de makrouna', { name_fr: 'makrouna', estimated_weight_g: 300, quantity_text: 'deux assiettes' });
    expect(portionNotice(item, 'fr')).toBe('2 × portion standard de 250 g : ajustez le poids si besoin.');
  });

  it('signale un poids hors limites', async () => {
    const item = await first('9 assiettes de makrouna', { name_fr: 'makrouna', estimated_weight_g: 900, quantity_text: '9 assiettes' });
    expect(item.confidence).toBe('low');
    expect(portionNotice(item, 'fr')).toMatch(/hors des limites/);
  });

  it('disparaît quand l’utilisateur a corrigé le poids, ou l’a donné en grammes', async () => {
    const item = await first('makrouna', { name_fr: 'makrouna', estimated_weight_g: 200, quantity_text: '' });
    expect(portionNotice({ ...item, is_corrected: true }, 'fr')).toBeNull();
    const weighed = await first('300 g de makrouna', { name_fr: 'makrouna', estimated_weight_g: 300, quantity_text: '300 g' });
    expect(portionNotice(weighed, 'fr')).toBeNull();
  });
});
