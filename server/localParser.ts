import { TUNISIAN_FOOD_DATABASE, calculateCarbsDeterministically } from '../src/data/tunisianFoodDatabase';
import { MealAnalysis, MealItem } from './mealItems';
import { breadPiecesIn, fold, isSandwichBread, SANDWICH_BREAD_WARNING, standardPortionG } from './standardPortions';

/**
 * Analyse locale (sans IA) d'une description de repas en français, derja ou arabe : reconnaissance par
 * mots entiers et portions standard. Les glucides viennent toujours de la base nutritionnelle.
 * Renvoie null si aucun aliment n'est reconnu (aucune estimation par défaut).
 */

interface Matcher {
  words?: string[]; // mots entiers (latin)
  phrases?: string[]; // expressions en mots entiers (latin)
  arabic?: string[]; // racines arabes (les préfixes ال، بال، و… sont collés au mot)
}

function matches(q: string, m: Matcher): boolean {
  const padded = ` ${q} `;
  return (
    (m.words || []).some((w) => padded.includes(` ${w} `)) ||
    (m.phrases || []).some((p) => padded.includes(` ${p} `)) ||
    (m.arabic || []).some((a) => q.includes(a))
  );
}

function dbItem(foodId: string) {
  const food = TUNISIAN_FOOD_DATABASE.find((f) => f.id === foodId);
  if (!food) throw new Error(`Aliment ${foodId} absent de la base`);
  return food;
}

/**
 * Volume explicite d'une boisson (ex. « 33 cl », « 1 l », « 500 ml ») en millilitres.
 * Un nombre sans unité de volume (ex. « 500 g de pâtes ») n'est jamais pris pour un volume.
 */
export function extractDrinkVolumeMl(q: string): number | undefined {
  const match = q.match(/(\d+(?:[.,]\d+)?)\s?(ml|cl|l)(?=\s|$)/);
  if (!match) return undefined;
  const value = parseFloat(match[1].replace(',', '.'));
  const ml = match[2] === 'l' ? value * 1000 : match[2] === 'cl' ? value * 10 : value;
  return ml >= 100 && ml <= 2000 ? Math.round(ml) : undefined;
}

const SODA: Matcher = {
  words: ['gazouza', 'gazouz', 'soda', 'coca', 'boga', 'fanta', 'viva', 'apla', 'canette', 'sprite', 'pepsi'],
  phrases: ['boisson gazeuse'],
  arabic: ['قازوز'],
};
const SODA_LIGHT: Matcher = { words: ['light', 'zero'], phrases: ['sans sucre'], arabic: ['لايت', 'زيرو', 'بدون سكر', 'بلا سكر'] };
const BIG: Matcher = { words: ['grande', 'grand', 'bouteille'], arabic: ['كبير'] };
const GLASS: Matcher = { words: ['verre'], arabic: ['كاس'] };
const COUSCOUS: Matcher = { words: ['couscous', 'kousksi', 'kosksi'], arabic: ['كسكسي'] };
const CHICKEN: Matcher = { words: ['poulet', 'djej', 'cuisse'], arabic: ['دجاج'] };
const VEGETABLES: Matcher = { words: ['legume', 'legumes', 'khodhra', 'khodra'], arabic: ['خضر', 'خضار'] };
const LAMB: Matcher = { words: ['agneau', 'allouch', 'viande', 'boeuf', 'veau'], arabic: ['علوش', 'لحم'] };
const POTATO: Matcher = { phrases: ['pomme de terre', 'pommes de terre'], words: ['batata'], arabic: ['بطاط'] };
const FRIES: Matcher = { words: ['frite', 'frites'], phrases: ['batata maklia'], arabic: ['مقلي'] };
const BREAD: Matcher = { words: ['pain', 'khobz', 'baguette', 'tabouna'], arabic: ['خبز', 'طابون'] };
const TABOUNA: Matcher = { words: ['tabouna'], arabic: ['طابون'] };
const LABLABI: Matcher = { words: ['lablabi'], arabic: ['لبلابي'] };
const OJJA: Matcher = { words: ['ojja'], arabic: ['عجة'] };
const PASTA: Matcher = { words: ['makrouna', 'pates', 'pate', 'spaghetti'], arabic: ['مقرون'] };
const BRIK: Matcher = { words: ['brik', 'briks', 'brika'], arabic: ['بريك'] };
const ORANGE_JUICE: Matcher = { phrases: ['jus d orange', 'jus orange'], arabic: ['عصير برتقال'] };
const ORANGE: Matcher = { words: ['orange', 'oranges'], arabic: ['برتقال'] };
const APPLE: Matcher = { words: ['pomme', 'pommes'], arabic: ['تفاح'] };
const DATES: Matcher = { words: ['datte', 'dattes', 'tmar'], arabic: ['تمر'] };

// « sans pain », « pas de légumes », « بلا خبز » : aliment à ne pas compter (« sans sucre » reste lu)
const NEGATION =
  /(?<= )(?:sans|ni|pas de|pas d|بدون|بلا|من غير) (?:(?:de|d|du|des|la|le|les|l) )?(pommes? de terre|(?:pain|khobz|خبز)(?: (?:tabouna|طابونة))?|(?!sucre |سكر )\S+)(?= )/g;

// « حوت مقلي » (poisson frit), « بيض مقلي » (œufs au plat) : « مقلي » seul désigne sinon des frites
const FRIED_NOT_FRIES = /(?<= )(\S*(?:حوت|سمك|سردين|تريليا|بيض)\S*) \S*مقلي\S*(?= )/g;

// Mots qui ne désignent ni un aliment ni une quantité
const FILLER = new Set(
  (
    'un une des de du la le les l d et avec a au aux en j ai je mange manger mangé bu boire pris prendre puis aussi ' +
    'mon ma mes pour ce cette midi soir matin dejeuner diner repas petit petite grand grande moyen moyenne assiette ' +
    'plat bol verre canette bouteille tasse portion part morceau morceaux tranche tranches bout bouts sauce rouge ' +
    'complet sucre sans pas ni peu beaucoup ' +
    'و صحن كاس طاسة قطعة طرف كليت شربت مع متاع صغير صغيرة كبير كبيرة في الغداء العشا سكر'
  ).split(' ').map((word) => fold(word))
);

/** Ce qu'il reste de la phrase après les aliments reconnus : mots inconnus et quantités ignorées. */
function leftovers(q: string, consumed: Matcher[]) {
  let rest = ` ${q.replace(/[.,](?!\d)/g, ' ').replace(/\s+/g, ' ')} `;
  const latin = consumed.flatMap((m) => [...(m.phrases || []), ...(m.words || [])]).sort((a, b) => b.length - a.length);
  for (const term of latin) rest = rest.split(` ${term} `).join(' ');
  const roots = consumed.flatMap((m) => m.arabic || []);
  const tokens = rest.split(' ').filter((t) => t && !roots.some((root) => t.includes(root)) && !FILLER.has(t));
  return {
    unknown: tokens.filter((t) => !/\d/.test(t)),
    numbers: tokens.filter((t) => /\d/.test(t)),
  };
}

const NUMBER_WORDS = new Set(
  ['deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'double', 'demi', 'moitie', 'زوز', 'ثلاثة', 'نصف'].map((w) => fold(w))
);

export function parseTextLocally(input: string): MealAnalysis | null {
  const original = fold(input).replace(/[.,](?!\d)/g, ' ').replace(/\s+/g, ' ').trim();
  const negated: string[] = [];
  const q = ` ${original} `
    .replace(NEGATION, (_match, food: string) => {
      negated.push(food);
      return '';
    })
    .replace(FRIED_NOT_FRIES, '$1')
    .replace(/(\d)(?=(?:morceau|bout|tranche))/g, '$1 ')
    .replace(/\s+/g, ' ')
    .trim();
  const consumed: Matcher[] = [];
  const has = (matcher: Matcher) => {
    const found = matches(q, matcher);
    if (found) consumed.push(matcher);
    return found;
  };
  const items: MealItem[] = [];
  const notes: string[] = [];

  const add = (
    weight: number,
    food: { id?: string; name_fr: string; name_ar: string; category: string; carbs_per_100g: number },
    nameOverride?: { fr: string; ar: string }
  ) => {
    items.push({
      id: `item-${items.length + 1}`,
      food_id: food.id,
      name_fr: nameOverride?.fr || food.name_fr,
      name_ar: nameOverride?.ar || food.name_ar,
      category: food.category,
      estimated_weight_g: weight,
      confirmed_weight_g: weight,
      carbs_per_100g: food.carbs_per_100g,
      calculated_carbs: calculateCarbsDeterministically(weight, food.carbs_per_100g),
      confidence: 'medium',
      original_ai_weight_g: weight,
      is_corrected: false,
    });
  };

  const addStandard = (foodId: string) => {
    const food = dbItem(foodId);
    add(standardPortionG(food), food);
  };

  // Boissons gazeuses (sucre rapide)
  if (has(SODA)) {
    const isLight = has(SODA_LIGHT);
    const volume = extractDrinkVolumeMl(q) ?? (has(BIG) ? 500 : has(GLASS) ? 200 : 250);
    add(volume, dbItem(isLight ? 'div-08' : 'div-07'), {
      fr: isLight ? `Boisson gazeuse sans sucre (${volume} ml)` : `Boisson gazeuse sucrée (${volume} ml)`,
      ar: isLight ? 'ڤازوزة لايت / بدون سكر' : 'ڤازوزة',
    });
  }

  if (has(COUSCOUS)) addStandard('fec-07');
  const hasChicken = has(CHICKEN);
  if (hasChicken) addStandard('div-16');
  if (has(VEGETABLES)) addStandard('div-17');
  if (!hasChicken && has(LAMB)) addStandard('viande-agneau-couscous');
  // « لحم دجاجة », « viande de poulet » : la viande est celle du poulet
  if (hasChicken) consumed.push({ words: ['viande'], arabic: ['لحم'] });

  if (has(FRIES)) addStandard('fec-11');
  else if (has(POTATO)) addStandard('fec-10');

  const hasLablabi = has(LABLABI);
  if (has(BREAD)) {
    const bread = dbItem(has(TABOUNA) ? 'fec-04' : 'fec-01');
    const pieces = breadPiecesIn(q, (word) => matches(word, BREAD), bread);
    if (hasLablabi && !pieces) {
      // Le lablabi complet contient déjà son pain trempé : pas de double comptage
      notes.push('Pain du lablabi déjà inclus dans le plat.');
    } else if (pieces) {
      consumed.push({ words: [pieces.text] });
      add(pieces.count * pieces.portionG, bread);
    } else {
      add(standardPortionG(bread), bread);
    }
  }

  if (hasLablabi) addStandard('plat-03');
  if (has(OJJA)) addStandard('plat-04');
  if (has(PASTA)) addStandard('plat-07');
  if (has(BRIK)) addStandard('plat-12');

  if (has(ORANGE_JUICE)) addStandard('ind-14');
  else if (has(ORANGE)) addStandard('div-02');
  // « pomme de terre » n'est pas une pomme
  if (matches(q, APPLE) && !matches(q, POTATO)) {
    consumed.push(APPLE);
    addStandard('div-18');
  }
  if (has(DATES)) add(35, dbItem('div-01'), { fr: 'Dattes Deglet Nour (3 dattes)', ar: 'دقلة النور (3 تمرات)' });

  if (items.length === 0) return null;

  const volumeText = q.match(/(\d+(?:[.,]\d+)?)\s?(ml|cl|l)(?=\s|$)/);
  if (volumeText && extractDrinkVolumeMl(q) && matches(q, SODA)) {
    consumed.push({ words: [volumeText[0], volumeText[1], volumeText[2]] });
  }
  const hasSandwichBread = isSandwichBread(q);
  if (hasSandwichBread) consumed.push({ words: ['mie'], arabic: ['توست'] });
  const { unknown, numbers } = leftovers(q, consumed);
  const quantities = [...numbers, ...unknown.filter((t) => NUMBER_WORDS.has(t))];
  const unknownWords = unknown.filter((t) => !NUMBER_WORDS.has(t));

  const reviewWarnings = ['Analyse IA indisponible : portions standard, vérifiez chaque aliment et son poids.'];
  if (unknownWords.length) reviewWarnings.push(`Non reconnu, à ajouter à la main si c’est un aliment : ${unknownWords.join(', ')}.`);
  if (quantities.length) reviewWarnings.push(`Quantité non prise en compte : ${quantities.join(', ')}. Corrigez le poids.`);
  if (hasSandwichBread) reviewWarnings.push(SANDWICH_BREAD_WARNING);
  if (negated.length) reviewWarnings.push(`Non compté, comme demandé : ${negated.join(', ')}.`);
  if (hasLablabi && negated.some((food) => /pain|khobz|خبز/.test(food))) {
    reviewWarnings.push('Le lablabi standard contient du pain : ajustez son poids ou ses glucides.');
  }

  return {
    review_warnings: reviewWarnings,
    meal_name: input.slice(0, 60),
    items,
    total_carbs: items.reduce((sum, item) => sum + item.calculated_carbs, 0),
    overall_confidence: 'medium',
    confidence_score: 70,
    notes: [
      `Décomposition locale par mots-clés (sans IA) : ${items.length} aliment(s) détecté(s) avec des portions standard. Vérifiez chaque portion.`,
      ...notes,
    ].join(' '),
  };
}
