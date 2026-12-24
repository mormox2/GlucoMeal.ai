import { describe, it, expect } from 'vitest';
import { parseTextLocally } from '../../server/localParser';
import { parseMealAnalysisResponse, toAnalyzedMeal } from '../utils/mealAnalysis';

const ids = (text: string) => parseTextLocally(text)?.items.map((i) => i.food_id ?? i.name_fr);
const warnings = (text: string) => parseTextLocally(text)?.review_warnings?.join(' | ') ?? '';

describe('Parseur de secours : ce qu’il ne comprend pas est signalé', () => {
  it('n’ajoute pas un aliment nié', () => {
    expect(ids('ojja sans pain')).toEqual(['plat-04']);
    expect(ids('couscous sans légumes')).toEqual(['fec-07']);
    expect(ids('un coca, pas de pain')).toEqual(['div-07']);
    expect(ids('ojja sans pain tabouna')).toEqual(['plat-04']);
    expect(ids('un coca sans sucre')).toEqual(['div-08']);
  });

  it('nomme les aliments non reconnus', () => {
    expect(warnings('une pizza et un coca light')).toContain('pizza');
  });

  it('signale une quantité qu’il n’applique pas', () => {
    expect(warnings('10 dattes')).toContain('10');
    expect(warnings('deux briks')).toContain('deux');
    expect(warnings('2 tranches de pain')).not.toContain('Quantité');
  });

  it('demande toujours une vérification, sans fausse alerte sur une phrase comprise', () => {
    const analysis = parseTextLocally('صحن كسكسي بالخضرة و لحم دجاجة و ڤازوزة صغيرة');
    expect(analysis?.review_warnings).toHaveLength(1);
  });

  it('transmet la demande de vérification jusqu’au repas affiché', () => {
    const result = parseMealAnalysisResponse(parseTextLocally('lablabi'));
    expect(toAnalyzedMeal(result, 'text', 'Repas', 'u1').review_warnings).toHaveLength(1);
  });
});
