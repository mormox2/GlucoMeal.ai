import { describe, it, expect, afterEach, vi } from 'vitest';
import { analyzeMealText } from '../../server/analysis';
import { hasOnlyNeutralWords, quantityTokens, standardPortionG } from '../../server/standardPortions';
import { parseTextLocally } from '../../server/localParser';
import { findFoodMatch } from '../data/tunisianFoodDatabase';
import { toJsonSchema } from '../../server/ai';

type Component = {
  name_fr: string;
  name_ar?: string;
  estimated_weight_g: number;
  confidence?: string;
  quantity_text?: string;
};

// Gemini simulé (aucun appel réseau) : renvoie toujours les composants donnés
const answering = (components: Component[], calls: any[] = []): any => ({
  gemini: {
    models: {
      generateContent: async (req: any) => {
        calls.push(req);
        return { text: JSON.stringify({ meal_name: 'Repas', components }) };
      },
    },
  },
  relay: null,
});
const analyze = (text: string, components: Component[]) =>
  analyzeMealText(answering(components.map((c) => ({ confidence: 'high', quantity_text: '', ...c }))), text, /[؀-ۿ]/.test(text));

const REPAS = 'Un plat de couscous agneau, deux morceaux de pain et une orange';
const PAIN = { name_fr: 'Pain', estimated_weight_g: 80, quantity_text: 'deux morceaux' };
const ORANGE = { name_fr: 'Orange', estimated_weight_g: 150, quantity_text: 'une' };

describe('Même description, réponses variables du modèle : mêmes glucides', () => {
  // Réponses observées ou reconstituées à partir des totaux relevés (116, 138 et 152 g), avec 80 g de pain.
  // Le total est de 126 g depuis que deux morceaux de pain pèsent 100 g (valeur validée par un soignant)
  it.each([
    ['semoule et viande séparées (116 g)', [{ name_fr: 'Couscous cuit', estimated_weight_g: 220, quantity_text: 'un plat' }, { name_fr: "Viande d'agneau", estimated_weight_g: 120 }]],
    ['plat fusionné à 300 g (138 g avant correction)', [{ name_fr: 'Couscous agneau', estimated_weight_g: 300, quantity_text: 'Un plat de' }]],
    ['plat fusionné à 350 g (152 g avant correction)', [{ name_fr: "Couscous à l'agneau", estimated_weight_g: 350, quantity_text: '' }]],
  ])('%s', async (_label, couscous) => {
    const result = await analyze(REPAS, [...couscous, PAIN, ORANGE]);
    expect(result.total_carbs).toBe(126);
    expect(result.review_warnings).toBeUndefined();
  });

  it('compte le jus d’orange et la pomme comme l’analyse de secours locale', async () => {
    const result = await analyze('jus d’orange et une pomme', [
      { name_fr: "jus d'orange", estimated_weight_g: 250 },
      { name_fr: 'pomme', estimated_weight_g: 180, quantity_text: 'une' },
    ]);
    expect(result.items.map((i) => i.needs_carb_check)).toEqual([undefined, undefined]);
    expect(result.items.map((i) => i.calculated_carbs)).toEqual([22, 16]);
    expect(result.total_carbs).toBe(parseTextLocally('jus d’orange et une pomme')!.total_carbs);
  });

  it('donne le même poids au même aliment que l’analyse de secours locale', async () => {
    const result = await analyze('lablabi et brik', [
      { name_fr: 'Lablabi', estimated_weight_g: 400 },
      { name_fr: 'Brik', estimated_weight_g: 70 },
    ]);
    expect(result.total_carbs).toBe(parseTextLocally('lablabi et brik')!.total_carbs);
  });
});

describe('Une quantité indiquée n’est jamais remplacée par une portion standard', () => {
  it('garde un poids en grammes', async () => {
    const result = await analyze('300 g de couscous et une orange', [
      { name_fr: 'Couscous', estimated_weight_g: 300, quantity_text: '300 g' },
      { ...ORANGE, estimated_weight_g: 170 },
    ]);
    expect(result.items.map((i) => i.estimated_weight_g)).toEqual([300, 150]);
    expect(result.items[0].confidence).toBe('high');
  });

  it.each([
    ['deux assiettes de couscous', 'deux assiettes', 440],
    ['une petite assiette de couscous', 'une petite assiette', 150],
    ['une demi-assiette de couscous', 'une demi-assiette', 110],
    ['زوز صحون كسكسي', 'زوز صحون', 440],
    ['صحن كبير كسكسي', 'صحن كبير', 320],
    ['٣٠٠ غ كسكسي', '٣٠٠ غ', 300],
  ])('« %s »', async (text, quantity_text, weight) => {
    const result = await analyze(text, [{ name_fr: 'Couscous', estimated_weight_g: weight, quantity_text }]);
    expect(result.items[0].estimated_weight_g).toBe(weight);
    expect(result.review_warnings).toBeUndefined();
  });

  it('garde un volume sans chiffre (« un litre de coca »)', async () => {
    const result = await analyze('un litre de coca', [{ name_fr: 'Coca', estimated_weight_g: 1000, quantity_text: 'un litre' }]);
    expect(result.items[0].estimated_weight_g).toBe(1000);
  });

  it.each(['un litre de coca', 'deux assiettes de couscous', 'برتقالتين', 'double portion de couscous'])(
    'si le modèle oublie la quantité (« %s »), garde son poids et demande une relecture',
    async (text) => {
      const result = await analyze(text, [{ name_fr: 'Couscous', estimated_weight_g: 440 }]);
      expect(result.items[0].estimated_weight_g).toBe(440);
      expect(result.review_warnings?.[0]).toMatch(/quantité/i);
      expect(result.overall_confidence).toBe('low');
    }
  );

  it('une même quantité citée deux fois doit être reprise deux fois', async () => {
    const pain = { name_fr: 'Pain', estimated_weight_g: 80, quantity_text: 'deux morceaux' };
    const oubli = await analyze('deux briks et deux morceaux de pain', [{ name_fr: 'Brik', estimated_weight_g: 160 }, pain]);
    expect(oubli.items[0].estimated_weight_g).toBe(160);
    expect(oubli.review_warnings).toHaveLength(1);
    const complet = await analyze('deux briks et deux morceaux de pain', [
      { name_fr: 'Brik', estimated_weight_g: 160, quantity_text: 'deux' },
      pain,
    ]);
    expect(complet.items[0].estimated_weight_g).toBe(160);
    expect(complet.review_warnings).toBeUndefined();
  });

  it('n’impose rien quand le modèle signale une quantité inconnue de la liste', async () => {
    const result = await analyze('une montagne de couscous', [
      { name_fr: 'Couscous', estimated_weight_g: 500, quantity_text: 'une montagne' },
    ]);
    expect(result.items[0].estimated_weight_g).toBe(500);
  });

  it('garde le poids du modèle pour un aliment absent de la base, à compléter avant toute dose', async () => {
    const result = await analyze('une papaye', [{ name_fr: 'Papaye', estimated_weight_g: 140, quantity_text: 'une' }]);
    expect(result.items[0].estimated_weight_g).toBe(140);
    expect(result.items[0].needs_carb_check).toBe(true);
  });
});

describe('L’incertitude reste visible', () => {
  it('une portion supposée n’est jamais affichée en confiance élevée', async () => {
    const result = await analyze('couscous', [{ name_fr: 'Couscous', estimated_weight_g: 250 }]);
    expect(result.items[0].confidence).toBe('medium');
    expect(result.items[0].notes).toMatch(/standard/);
    expect(result.overall_confidence).toBe('medium');
    expect(result.notes).toMatch(/standard/);
  });

  it('une confiance basse du modèle n’est pas relevée', async () => {
    const result = await analyze('couscous', [{ name_fr: 'Couscous', estimated_weight_g: 250, confidence: 'low' }]);
    expect(result.items[0].confidence).toBe('low');
  });

  it('une confiance illisible (« moyenne ») ne devient pas élevée', async () => {
    const result = await analyze('300 g de couscous', [
      { name_fr: 'Couscous', estimated_weight_g: 300, confidence: 'moyenne', quantity_text: '300 g' },
    ]);
    expect(result.items[0].confidence).toBe('medium');
  });

  it('limite la confiance aux valeurs attendues, aussi pour le relais', async () => {
    const calls: any[] = [];
    await analyzeMealText(answering([{ name_fr: 'Couscous', estimated_weight_g: 200 }], calls), 'couscous', false);
    const schema = calls[0].config.responseSchema.properties.components.items;
    expect(schema.properties.confidence.enum).toEqual(['high', 'medium', 'low']);
    expect(schema.required).toContain('quantity_text');
    const relay: any = toJsonSchema(schema);
    expect(relay.properties.confidence).toEqual({ type: 'string', enum: ['high', 'medium', 'low'] });
  });
});

describe('Lecture des quantités', () => {
  it.each([
    ['un plat de couscous et une orange', []],
    ['petit déjeuner : petits pois et pain', []],
    ['صحن كسكسي بالخضرة', []],
    ['deux morceaux de pain', ['deux', 'morceaux']],
    ['150g de riz', ['150g']],
    ['وزوز بريكات', ['زوز']],
    ['خبزتين', ['خبزتين']],
    ['une dizaine de dattes', ['dizaine']],
    ['½ baguette', ['½']],
    ['l’orange de grand-mère', []],
    ['ملاوي بالسردين', []],
  ])('« %s »', (text, expected) => {
    expect(quantityTokens(text as string)).toEqual(expected);
  });

  it('reconnaît une portion simple', () => {
    expect(hasOnlyNeutralWords('Une assiette de')).toBe(true);
    expect(hasOnlyNeutralWords('')).toBe(true);
    expect(hasOnlyNeutralWords('un bol')).toBe(false);
  });

  it('prend la portion de la base sauf règle propre aux descriptions', () => {
    expect(standardPortionG(findFoodMatch('Couscous')!.item)).toBe(220);
    expect(standardPortionG(findFoodMatch('Makrouna')!.item)).toBe(250);
    expect(standardPortionG(findFoodMatch('Pâtes cuites')!.item)).toBe(250);
    expect(standardPortionG(findFoodMatch('Riz')!.item)).toBe(180);
  });
});

describe('Appel à Gemini', () => {
  it('envoie toujours la même graine, sans température', async () => {
    const calls: any[] = [];
    const ai = answering([{ name_fr: 'Couscous', estimated_weight_g: 200 }], calls);
    await analyzeMealText(ai, 'couscous', false);
    await analyzeMealText(ai, 'couscous', false);
    expect(calls[0].config.seed).toEqual(expect.any(Number));
    expect(calls[1].config.seed).toBe(calls[0].config.seed);
    expect(calls[0].config.temperature).toBeUndefined();
  });
});

describe('Panne passagère de Gemini', () => {
  afterEach(() => vi.restoreAllMocks());

  it('demande une reprise sur les pannes du service, pas sur un quota épuisé', async () => {
    const calls: any[] = [];
    await analyzeMealText(answering([{ name_fr: 'Couscous', estimated_weight_g: 200 }], calls), 'couscous', false);
    const retry = calls[0].config.httpOptions.retryOptions;
    expect(retry.attempts).toBe(3);
    expect(retry.httpStatusCodes).toContain(503);
    expect(retry.httpStatusCodes).not.toContain(429);
    expect(calls[0].config.abortSignal).toBeDefined();
  });
});
