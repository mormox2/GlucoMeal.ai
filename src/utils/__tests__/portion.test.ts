import { describe, it, expect } from 'vitest';
import { parsePortionWeight, parseCarbsPer100g } from '../portion';

describe('Poids saisi à la main', () => {
  it('accepte un poids plausible tel qu’il est tapé', () => {
    expect(parsePortionWeight('120')).toBe(120);
    expect(parsePortionWeight(' 82,5 ')).toBe(83);
  });

  it('accepte des glucides de 0 à 100 g pour 100 g, jamais une case vide', () => {
    expect(parseCarbsPer100g('0')).toBe(0);
    expect(parseCarbsPer100g('13,5')).toBe(13.5);
    expect(parseCarbsPer100g('')).toBeNull();
    expect(parseCarbsPer100g('101')).toBeNull();
  });

  it('refuse une saisie incomplète ou hors bornes au lieu de la corriger en silence', () => {
    for (const text of ['', '1', '4', '5120', '-20', '12a', '1e3']) {
      expect(parsePortionWeight(text), text).toBeNull();
    }
  });
});
