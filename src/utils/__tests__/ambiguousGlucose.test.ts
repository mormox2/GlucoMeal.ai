import { describe, it, expect } from 'vitest';
import { calculatePersonalizedBolus, isAmbiguousGlucose, DEFAULT_USER_PROFILE } from '../storage';
import { UserProfileDT1 } from '../../types';

const gl: UserProfileDT1 = { ...DEFAULT_USER_PROFILE, ratiosConfirmed: true };
const mg: UserProfileDT1 = { ...gl, glucoseUnit: 'mg/dL', targetGlucose: 100, isf: 40 };

describe('Glycémie en g/L qui pourrait être en mmol/L', () => {
  // 5.5 mmol/L est une glycémie normale (0.99 g/L) ; lue comme 5.5 g/L elle ajoute plus de 11 UI
  it.each([3, 3.5, 5.5, 6])('bloque la dose pour %s g/L tant que l’unité n’est pas confirmée', (value) => {
    const res = calculatePersonalizedBolus(60, gl, 'lunch', value);
    expect(res.blockReason).toBe('unconfirmed_glucose');
    expect(res.totalBolus).toBe(0);
  });

  it('calcule la correction une fois l’unité confirmée', () => {
    const res = calculatePersonalizedBolus(60, gl, 'lunch', 3.4, 'none', { glucoseUnitConfirmed: true });
    expect(res.isBlocked).toBe(false);
    expect(res.totalBolus).toBe(12); // 6 (repas) + (3.4 - 1) / 0.4
  });

  it('ne demande rien pour une valeur courante ou saisie en mg/dL', () => {
    expect(calculatePersonalizedBolus(60, gl, 'lunch', 2.5).isBlocked).toBe(false);
    expect(calculatePersonalizedBolus(60, gl, 'lunch', 300).isBlocked).toBe(false);
    expect(calculatePersonalizedBolus(60, mg, 'lunch', 300).isBlocked).toBe(false);
  });

  it('isAmbiguousGlucose ne concerne que les profils en g/L', () => {
    expect(isAmbiguousGlucose(5.5, 'g/L')).toBe(true);
    expect(isAmbiguousGlucose(1.4, 'g/L')).toBe(false);
    expect(isAmbiguousGlucose(undefined, 'g/L')).toBe(false);
    expect(isAmbiguousGlucose(300, 'mg/dL')).toBe(false);
  });
});
