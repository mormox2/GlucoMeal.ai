import type { FoodItem } from '../src/types';
import { normalizeCulinaryTerm } from '../src/data/tunisianFoodDatabase';

/**
 * Portions standard d'une description de repas sans quantité (« un plat de couscous ») : le poids vient
 * de cette table ou de la base, jamais du modèle, dont l'estimation change d'un appel à l'autre pour la
 * même phrase. Une quantité indiquée par l'utilisateur n'est jamais remplacée par une portion standard.
 */

/** Minuscules, sans accents ni ponctuation (sauf dans les nombres), variantes arabes unifiées. */
export function fold(input: string): string {
  return normalizeCulinaryTerm(input)
    .replace(/œ/g, 'oe')
    .normalize('NFD')
    // Accents latins, puis hamza et madda arabes (« شرائح » resterait sinon coupé en deux mots)
    .replace(/[̀-ͯ\u0653-\u0655]/g, '')
    .replace(/[^\p{L}\p{N}.,]+/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Portions propres aux descriptions, communes à l'IA et à l'analyse de secours locale. Pour tout autre
// aliment, la portion standard est celle de la base (default_portion_g).
const DESCRIPTION_PORTIONS_G: Record<string, number> = {
  'fec-07': 220, // semoule de couscous
  'fec-08': 250, // assiette de makrouna ou de pâtes
  'fec-11': 150, // frites
  'plat-03': 350, // lablabi
  'plat-07': 270, // makrouna en sauce
  'plat-12': 80, // brik
  'div-16': 120, // poulet mijoté
  'div-17': 100, // légumes de couscous
  'viande-agneau-couscous': 120,
};

export function standardPortionG(food: FoodItem): number {
  return DESCRIPTION_PORTIONS_G[food.id] ?? food.default_portion_g;
}

const wordSet = (words: string) => new Set(words.split(/\s+/).filter(Boolean).map(fold));

// Mots qui précisent une quantité, une taille ou une unité. « un », « une », « plat » et « assiette »
// n'en font pas partie : ils désignent une portion standard.
const QUANTITY_WORDS = wordSet(`
  deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize
  vingt trente dizaine douzaine quinzaine vingtaine paire demi demie moitie tiers
  quart double triple petit petite petits petites grand grande grands grandes gros grosse grosses mini maxi xl xxl
  enorme enormes geant geante peu beaucoup trop plein pleine plusieurs quelques
  kg kilo kilos gramme grammes litre litres cl ml bouteille bouteilles verre verres canette canettes tasse tasses
  bol bols cuillere cuilleres cuiller cuillers louche louches poignee poignees pincee pincees tranche tranches
  morceau morceaux bout bouts part parts piece pieces boule boules sachet sachets paquet paquets boite boites
  pot pots assiettes plats portions
  zouz jouz noss barcha chwaya kbir kbira sghir sghira tarf
  زوز جوز ثلاثة ثلاث تلاثة اربعة اربع خمسة خمس ستة سبعة ثمانية تسعة عشرة نصف نص ربع ثلث ضعف دوبل
  شوية برشة قليل كثير كبير كبيرة صغير صغيرة كاس كيسان طاسة قطعة قطع طرف اطراف كعبة كعبات مغرفة مغارف
  شريحة شرائح ملعقة ملاعق دبوزة حكة كيلو لتر غرام صحون
`);

// Expressions où « petit » ou « grand » ne décrit pas une quantité
const NOT_A_QUANTITY = /(?<= )(?:petits? (?:dejeuners?|pois|beurres?|suisses?)|grands? (?:meres?|peres?))(?= )/g;

// Duel arabe : « خبزتين » (deux pains), « صحنين » (deux assiettes), sauf les aliments en « ين »
const ARABIC_DUAL = /^\p{L}{3,}ين$/u;
const NOT_A_DUAL = wordSet('سردين بروتين');

/** Quantité lue dans un mot (sans préfixe arabe collé), ou undefined. */
function asQuantity(word: string): string | undefined {
  if (/\p{N}/u.test(word) || QUANTITY_WORDS.has(word)) return word;
  const bare = word.replace(/^(?:[وبل]?ال|[وبل])/, '');
  if (bare !== word && QUANTITY_WORDS.has(bare)) return bare;
  return ARABIC_DUAL.test(word) && !NOT_A_DUAL.has(word) && !NOT_A_DUAL.has(bare) ? word : undefined;
}

function words(text: string): string[] {
  return ` ${fold(text).replace(/[.,](?!\p{N})/gu, ' ').replace(/\s+/g, ' ')} `
    .replace(NOT_A_QUANTITY, '')
    .split(' ')
    .filter(Boolean);
}

/** Quantités citées dans un texte, regroupées quand elles se suivent (« deux morceaux »). */
function quantityGroups(text: string): string[][] {
  const groups: string[][] = [];
  let previousIsQuantity = false;
  for (const word of words(text)) {
    const quantity = asQuantity(word);
    if (quantity && previousIsQuantity) groups[groups.length - 1].push(quantity);
    else if (quantity) groups.push([quantity]);
    previousIsQuantity = Boolean(quantity);
  }
  return groups;
}

export function quantityTokens(text: string): string[] {
  return quantityGroups(text).flat();
}

const NEUTRAL_WORDS = wordSet(`
  un une des du de la le les l d au aux avec et plat assiette portion normal normale moyen moyenne standard
  صحن واحد واحدة متاع من
`);

/** Vrai si la quantité relevée par le modèle ne dit rien de plus qu'une portion (« une assiette de »). */
export function hasOnlyNeutralWords(quantityText: string, foodNames = ''): boolean {
  const names = new Set(words(foodNames));
  return words(quantityText).every((word) => !asQuantity(word) && (NEUTRAL_WORDS.has(word) || names.has(word)));
}

const COUNT_WORDS = new Map(
  Object.entries({
    deux: 2, trois: 3, quatre: 4, cinq: 5, six: 6, sept: 7, huit: 8, neuf: 9, dix: 10,
    zouz: 2, jouz: 2, زوز: 2, جوز: 2, ثلاثة: 3, ثلاث: 3, تلاثة: 3, اربعة: 4, اربع: 4, خمسة: 5, خمس: 5, ستة: 6,
  }).map(([word, count]) => [fold(word), count])
);
const HALF_WORDS = wordSet('demi demie نصف نص');
const PLATE_WORDS = wordSet('assiette assiettes plat plats portion portions صحن صحون');
const LINK_WORDS = wordSet('de d du متاع');
const PIECE_WORDS = wordSet('piece pieces unite unites كعبة كعبات');
const TWO_PLATES = fold('صحنين');
const MAX_COUNT = 10;

interface BreadUnit {
  portionG: number;
  /** « Des morceaux » ne dit pas combien : seul le singulier vaut une unité sans nombre */
  one: Set<string>;
  several: Set<string>;
  foodIds: Set<string>;
}

// Poids validés par un soignant le 25/12/2026. Une rondelle de baguette est plus petite qu'une tranche de pain :
// sans poids validé, elle reste estimée par le modèle.
const BREAD_UNITS: BreadUnit[] = [
  {
    portionG: 50,
    one: wordSet('morceau bout tarf قطعة طرف'),
    several: wordSet('morceaux bouts قطع اطراف'),
    foodIds: new Set(['fec-01', 'fec-02', 'fec-03', 'fec-04']),
  },
  {
    portionG: 35,
    one: wordSet('tranche شريحة'),
    several: wordSet('tranches شرائح شريح'),
    foodIds: new Set(['fec-01', 'fec-02', 'fec-04']),
  },
];

/** Morceau ou tranche de pain désigné par un mot : « tranches », « وقطعتين » (duel). */
function breadUnitOf(word: string): { unit: BreadUnit; amount: 'one' | 'two' | 'several' } | undefined {
  const bare = word.replace(/^و/, '');
  const dualStem = ARABIC_DUAL.test(bare) ? bare.replace(/ت?ين$/, '') : undefined;
  for (const unit of BREAD_UNITS) {
    if (unit.one.has(bare)) return { unit, amount: 'one' };
    if (unit.several.has(bare)) return { unit, amount: 'several' };
    if (dualStem && (unit.one.has(dualStem) || unit.several.has(dualStem))) return { unit, amount: 'two' };
  }
  return undefined;
}

/** Pain de mie : ses tranches vont de 20 à 40 g selon le paquet, aucune portion standard ne convient. */
export function isSandwichBread(text: string): boolean {
  return words(text).some((word) => word === 'mie' || word.endsWith('توست'));
}

export const SANDWICH_BREAD_WARNING =
  'Pain de mie : vérifiez le poids d’une tranche et ses glucides sur l’étiquette du paquet.';

/** Vrai si la quantité est un nombre de morceaux ou de tranches. */
export function hasBreadUnit(quantityText: string): boolean {
  return words(quantityText).some((word) => breadUnitOf(word));
}

// Aliments dont la portion de la base est une pièce ou une assiette entière : « deux briks » vaut deux portions.
// « trois dattes » n'en vaut pas trois (la portion en compte déjà 3), ni « deux pains » (la portion est un morceau).
const WHOLE_SERVING =
  /^1 (?:grand )?(?:assiette|bol|plat|poêlon|brik|pot|orange|pomme|pièce|losange|beignet|galette|sandwich|makloub|chapati|baguette|œuf|merguez|boulette|côtelette|canette)(?= )/;

export interface CountedPortion {
  count: number;
  portionG: number;
}

/**
 * Portions citées par la description (« deux assiettes », « une demi-assiette », « 2 briks », « trois morceaux »
 * de pain), ou undefined si la quantité dit autre chose (« deux grandes assiettes », « 300 g ») : le poids du
 * modèle est alors gardé.
 */
export function countedPortion(quantityText: string, foodNames: string, food: FoodItem): CountedPortion | undefined {
  const singular = (word: string) => word.replace(/s$/, '');
  const names = words(foodNames).map(singular);
  const isWhole = WHOLE_SERVING.test(food.serving_unit_description);
  let count: number | undefined;
  let hasPlate = false;
  let bread: ReturnType<typeof breadUnitOf>;
  for (const word of words(quantityText)) {
    const bare = word.replace(/^و/, '');
    const dualStem = ARABIC_DUAL.test(word) ? word.replace(/ت?ين$/, '') : undefined;
    const found = breadUnitOf(word);
    const breadUnit = found?.unit.foodIds.has(food.id) ? found : undefined;
    let value: number | undefined;
    if (HALF_WORDS.has(word)) value = 0.5;
    else if (/^\p{Nd}+$/u.test(word)) value = Number(word.replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660)));
    else if (word === TWO_PLATES) {
      value = 2;
      hasPlate = true;
    } else if (breadUnit?.amount === 'two') value = 2;
    else if (dualStem && isWhole && names.some((name) => name.startsWith(dualStem))) value = 2;
    else value = COUNT_WORDS.get(word) ?? COUNT_WORDS.get(bare);

    if (breadUnit) {
      if (bread) return undefined;
      bread = breadUnit;
    }
    if (value !== undefined) {
      // Deux nombres (« deux ou trois ») ou un nombre hors limites (« 250 ») : pas un simple compte
      if (count !== undefined || !(value > 0 && value <= MAX_COUNT)) return undefined;
      count = value;
    } else if (PLATE_WORDS.has(word)) hasPlate = true;
    // « une assiette et demie » n'est pas une demi-assiette
    else if (word === 'et' || !(breadUnit || NEUTRAL_WORDS.has(word) || PIECE_WORDS.has(word) || names.includes(singular(word)))) return undefined;
  }
  if (bread) {
    const pieces = count ?? (bread.amount === 'one' ? 1 : undefined);
    return pieces === undefined ? undefined : { count: pieces, portionG: bread.unit.portionG };
  }
  return count !== undefined && (hasPlate || isWhole) ? { count, portionG: standardPortionG(food) } : undefined;
}

/**
 * Morceaux ou tranches de pain cités dans une phrase (« ojja et deux morceaux de pain », « pain 2 morceaux »),
 * pour l'analyse de secours. « Deux morceaux de viande et du pain » n'en cite pas. `text` reprend les mots de la quantité.
 */
export function breadPiecesIn(
  phrase: string,
  isBreadWord: (word: string) => boolean,
  food: FoodItem
): (CountedPortion & { text: string }) | undefined {
  const tokens = phrase.split(' ');
  const isLink = (word: string | undefined) => word !== undefined && LINK_WORDS.has(word);
  for (let i = 0; i < tokens.length; i++) {
    if (!breadUnitOf(tokens[i])) continue;
    const next = isLink(tokens[i + 1]) ? tokens[i + 2] : tokens[i + 1];
    const start = i > 0 && (asQuantity(tokens[i - 1]) || COUNT_WORDS.has(tokens[i - 1].replace(/^و/, ''))) ? i - 1 : i;
    const isBefore = next !== undefined && isBreadWord(next);
    const isAfter = start > 0 && isBreadWord(tokens[start - 1]) && !isLink(tokens[i + 1]);
    if (!isBefore && !isAfter) continue;
    const text = tokens.slice(start, i + 1).join(' ');
    const portion = countedPortion(text, '', food);
    if (portion) return { ...portion, text };
  }
  return undefined;
}

/**
 * Quantités de la description qu'aucun aliment n'a reprises. S'il y en a, le modèle a pu en oublier une :
 * aucune portion standard ne doit alors être appliquée. Une reprise ne vaut que pour une quantité : dans
 * « deux briks et deux morceaux de pain », un seul « deux morceaux » laisse les briks à vérifier.
 */
export function unclaimedQuantities(description: string, quantityTexts: string[]): string[] {
  return matchQuantities(description, quantityTexts).unclaimed;
}

/**
 * Quantités reprises par plus d'aliments que la description n'en cite : « deux assiettes de couscous et makrouna »
 * ne dit pas s'il y a deux ou quatre assiettes. Les compter pour chaque aliment pourrait doubler la dose.
 */
export function sharedQuantities(description: string, quantityTexts: string[]): string[] {
  return matchQuantities(description, quantityTexts).shared;
}

function matchQuantities(description: string, quantityTexts: string[]) {
  const claims = quantityTexts.flatMap(quantityGroups);
  const overlap = (group: string[], claim: string[]) => group.filter((quantity) => claim.includes(quantity)).length;
  const groups = quantityGroups(description);
  const pending = new Set(groups);
  // Les correspondances les plus complètes d'abord
  const pairs = groups
    .flatMap((group) => claims.map((claim) => ({ group, claim, score: overlap(group, claim) })))
    .filter((pair) => pair.score > 0)
    .sort((a, b) => b.score - a.score);
  const used = new Set<string[]>();
  for (const { group, claim } of pairs) {
    if (!pending.has(group) || used.has(claim)) continue;
    pending.delete(group);
    used.add(claim);
  }
  const join = (group: string[]) => group.join(' ');
  return {
    unclaimed: groups.filter((group) => pending.has(group)).map(join),
    shared: [...new Set(claims.filter((claim) => !used.has(claim)).map(join))],
  };
}
