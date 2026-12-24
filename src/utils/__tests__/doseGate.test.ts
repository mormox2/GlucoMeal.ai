import { describe, it, expect } from 'vitest';
import { calculatePersonalizedBolus, sanitizeUserProfile, DEFAULT_USER_PROFILE } from '../storage';
import { toCloudProfile } from '../../services/supabase';
import { UserProfileDT1 } from '../../types';

const profile: UserProfileDT1 = { ...DEFAULT_USER_PROFILE, ratiosConfirmed: true };

describe('Aucune dose avant que les ratios soient confirmés', () => {
  it('ne calcule rien avec le profil par défaut', () => {
    const res = calculatePersonalizedBolus(60, DEFAULT_USER_PROFILE, 'lunch');
    expect(res.blockReason).toBe('unconfirmed_profile');
    expect(res.totalBolus).toBe(0);
  });

  it('calcule la dose une fois les ratios confirmés', () => {
    expect(calculatePersonalizedBolus(60, profile, 'lunch').totalBolus).toBe(6);
  });

  it('n’accepte qu’une confirmation explicite', () => {
    expect(sanitizeUserProfile({ ratiosConfirmed: 'oui' as unknown as boolean }).ratiosConfirmed).toBe(false);
    expect(sanitizeUserProfile(profile).ratiosConfirmed).toBe(true);
  });

  it('conserve la confirmation dans la sauvegarde cloud', () => {
    const user = { id: 'u1', email: 'a@b.test' } as Parameters<typeof toCloudProfile>[1];
    expect(toCloudProfile(profile, user).ratiosConfirmed).toBe(true);
    expect(toCloudProfile(DEFAULT_USER_PROFILE, user).ratiosConfirmed).toBe(false);
  });

  it('conserve la phase de lune de miel dans la sauvegarde cloud', () => {
    const user = { id: 'u1', email: 'a@b.test' } as Parameters<typeof toCloudProfile>[1];
    const honeymoon = { isHoneymoonPhase: true, diagnosisDate: '2026-01', honeymoonNotes: 'Besoins réduits' };
    expect(toCloudProfile({ ...profile, ...honeymoon }, user)).toMatchObject(honeymoon);
  });
});

describe('Aucune dose tant qu’une donnée reste à vérifier', () => {
  it('bloque pendant qu’un poids saisi n’est pas validé', () => {
    const res = calculatePersonalizedBolus(60, profile, 'lunch', undefined, 'none', { unconfirmedPortion: true });
    expect(res.blockReason).toBe('unconfirmed_portion');
    expect(res.totalBolus).toBe(0);
  });

  it('bloque tant que les glucides d’un aliment inconnu ne sont pas renseignés', () => {
    const res = calculatePersonalizedBolus(60, profile, 'lunch', undefined, 'none', { unverifiedFoods: ['Zlebia'] });
    expect(res.blockReason).toBe('unverified_carbs');
    expect(res.safetyWarning).toContain('Zlebia');
  });

  it('bloque tant qu’une analyse de secours n’a pas été relue', () => {
    const res = calculatePersonalizedBolus(60, profile, 'lunch', undefined, 'none', { pendingReview: true });
    expect(res.blockReason).toBe('unreviewed_meal');
    expect(res.totalBolus).toBe(0);
  });
});
