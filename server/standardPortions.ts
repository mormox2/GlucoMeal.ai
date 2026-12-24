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
    .replace(/[̀-ͯ]/g, '')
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
  'ind-14': 250, // jus d'orange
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
  ملعقة ملاعق دبوزة حكة كيلو لتر غرام صحون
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

/**
 * Quantités de la description qu'aucun aliment n'a reprises. S'il y en a, le modèle a pu en oublier une :
 * aucune portion standard ne doit alors être appliquée. Une reprise ne vaut que pour une quantité : dans
 * « deux briks et deux morceaux de pain », un seul « deux morceaux » laisse les briks à vérifier.
 */
export function unclaimedQuantities(description: string, quantityTexts: string[]): string[] {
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
  return groups.filter((group) => pending.has(group)).map((group) => group.join(' '));
}
