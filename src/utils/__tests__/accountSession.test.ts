import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import type { AnalyzedMeal, UserProfileDT1 } from '../../types';

vi.mock('../../services/supabase', () => ({
  isCloudConfigured: true,
  onAuthChange: vi.fn(() => () => {}),
  getCurrentUser: vi.fn(() => ({ id: 'alice', email: 'alice@test.local' })),
  loginWithEmail: vi.fn(),
  logoutUser: vi.fn(),
  fetchUserDataFromCloud: vi.fn(),
  upsertMealsRemote: vi.fn(),
  upsertProfileRemote: vi.fn(),
  deleteMealRemote: vi.fn(),
  deleteAllMealsRemote: vi.fn(),
  pullSyncCode: vi.fn(),
  pushSyncCode: vi.fn(),
  stripSecretsFromProfile: ({ cgmConfig: _secret, ...rest }: any) => rest,
}));

import * as remote from '../../services/supabase';
import { CloudRestoreError, countUnsavedData, loginAndRestore, logoutAndClearDevice, uploadUnsavedMeals } from '../accountSession';
import { pullDataFromCloud } from '../cloudSync';
import { saveConsent } from '../consent';
import { flushSyncQueue, getPendingOperations } from '../syncQueue';
import { DEFAULT_USER_PROFILE, importUserDataBackup, loadSavedMeals, loadUserProfile, saveMeals, saveUserProfile } from '../storage';

const fetchRemote = vi.mocked(remote.fetchUserDataFromCloud);
const upsertProfile = vi.mocked(remote.upsertProfileRemote);
const upsertMeals = vi.mocked(remote.upsertMealsRemote);

let store: Map<string, string>;
const meal = (id: string, extra: Partial<AnalyzedMeal> = {}) =>
  ({ id, meal_name: `Repas ${id}`, total_carbs: 40, created_at: '2026-10-16T12:00:00Z', items: [], ...extra }) as unknown as AnalyzedMeal;
const cloudProfile: UserProfileDT1 = {
  ...DEFAULT_USER_PROFILE,
  name: 'Alice',
  icRatios: { ...DEFAULT_USER_PROFILE.icRatios, lunch: 15 },
  ratiosConfirmed: true,
};

beforeEach(() => {
  store = new Map();
  vi.stubGlobal('window', {});
  vi.stubGlobal(
    'localStorage',
    new Proxy(
      {
        getItem: (k: string) => store.get(k) ?? null,
        setItem: (k: string, v: string) => void store.set(k, String(v)),
        removeItem: (k: string) => void store.delete(k),
      },
      {
        ownKeys: () => [...store.keys()],
        getOwnPropertyDescriptor: () => ({ enumerable: true, configurable: true }),
      }
    )
  );
  vi.clearAllMocks();
  saveMeals([]);
  vi.mocked(remote.loginWithEmail).mockResolvedValue({ id: 'alice' } as any);
  vi.mocked(remote.logoutUser).mockResolvedValue(undefined);
  upsertMeals.mockResolvedValue(undefined);
  upsertProfile.mockResolvedValue(undefined);
  saveConsent({ cloudSync: true, analytics: false });
});
afterEach(() => vi.unstubAllGlobals());

describe('Connexion à un compte existant', () => {
  it('restaure le profil et les repas du compte', async () => {
    fetchRemote.mockResolvedValue({ profile: cloudProfile, meals: [meal('m1')] });
    const profile = await loginAndRestore('alice@test.local', 'x');
    expect(profile.icRatios.lunch).toBe(15);
    expect(profile.ratiosConfirmed).toBe(true);
    expect(loadSavedMeals().map((m) => m.id)).toEqual(['m1']);
  });

  it('n’envoie jamais les ratios de l’appareil si la restauration échoue', async () => {
    fetchRemote.mockRejectedValue(new TypeError('Failed to fetch'));
    await expect(loginAndRestore('alice@test.local', 'x')).rejects.toBeInstanceOf(CloudRestoreError);
    await flushSyncQueue();
    expect(upsertProfile).not.toHaveBeenCalled();
    expect(remote.logoutUser).toHaveBeenCalled();
  });

  it('n’envoie pas au compte un profil resté en attente sur l’appareil', async () => {
    upsertProfile.mockRejectedValueOnce(new TypeError('Failed to fetch'));
    saveUserProfile({ ...DEFAULT_USER_PROFILE, name: 'Ancien' });
    await flushSyncQueue();
    vi.mocked(remote.loginWithEmail).mockImplementation(async () => {
      expect(getPendingOperations().some((op) => op.type === 'upsertProfile')).toBe(false);
      return { id: 'alice' } as any;
    });
    fetchRemote.mockResolvedValue({ profile: cloudProfile, meals: [] });
    await loginAndRestore('alice@test.local', 'x');
    expect(vi.mocked(remote.loginWithEmail)).toHaveBeenCalled();
  });

  it('n’applique pas au compte le plafond de dose réglé sur l’appareil', async () => {
    saveUserProfile({ ...DEFAULT_USER_PROFILE, maxBolusUnits: 40 });
    fetchRemote.mockResolvedValue({ profile: cloudProfile, meals: [] });
    expect((await loginAndRestore('alice@test.local', 'x')).maxBolusUnits).toBeUndefined();
  });

  it('lire un appareil vierge n’envoie pas le profil par défaut', async () => {
    loadUserProfile();
    await flushSyncQueue();
    expect(upsertProfile).not.toHaveBeenCalled();
  });
});

describe('Déconnexion d’un appareil partagé', () => {
  it('retire les données de santé et garde la langue', async () => {
    saveMeals([meal('m1')]);
    store.set('glucomal_language_pref', 'ar');
    store.set('glucomal_cgm_config_v1', '{"apiKey":"secret"}');
    await logoutAndClearDevice();
    expect(loadSavedMeals()).toEqual([]);
    expect([...store.keys()]).toEqual(['glucomal_language_pref']);
  });

  it('garde les données si la déconnexion échoue', async () => {
    saveMeals([meal('m1')]);
    vi.mocked(remote.logoutUser).mockRejectedValue(new Error('refus'));
    await expect(logoutAndClearDevice()).rejects.toThrow('refus');
    expect(loadSavedMeals()).toHaveLength(1);
  });

  it('compte les repas absents du compte', async () => {
    saveMeals([meal('m1'), meal('m2')]);
    fetchRemote.mockResolvedValue({ profile: cloudProfile, meals: [meal('m1')] });
    expect(await countUnsavedData()).toEqual({ verified: true, unsavedMeals: 1, unsavedProfile: false });
  });

  it('envoie dans le compte seulement les repas qui y manquent', async () => {
    saveMeals([meal('m1'), meal('m2')]);
    fetchRemote.mockResolvedValue({ profile: cloudProfile, meals: [meal('m1')] });
    await uploadUnsavedMeals();
    expect(upsertMeals.mock.calls.flatMap(([meals]) => meals.map((m) => m.id))).toEqual(['m2']);
  });

  it('signale qu’il n’a pas pu vérifier', async () => {
    saveMeals([meal('m1')]);
    fetchRemote.mockRejectedValue(new TypeError('Failed to fetch'));
    expect(await countUnsavedData()).toMatchObject({ verified: false, unsavedMeals: 1 });
  });
});

describe('Import d’un dossier', () => {
  const received = (meals: AnalyzedMeal[]) =>
    vi.mocked(remote.pullSyncCode).mockResolvedValue({
      success: true,
      message: 'ok',
      record: { meals, learnedPortions: [], userProfile: {} },
    });

  it('ajoute les repas reçus sans effacer ceux de l’appareil', async () => {
    saveMeals([meal('local'), meal('commun', { post_prandial_glucose: 1.2 })]);
    received([meal('recu'), meal('commun')]);
    const res = await pullDataFromCloud('GLUCO-7K2X-9B4F-QM3T-H8WZ', () => true);
    expect(res.success).toBe(true);
    expect(loadSavedMeals().map((m) => m.id).sort()).toEqual(['commun', 'local', 'recu']);
    expect(loadSavedMeals().find((m) => m.id === 'commun')?.post_prandial_glucose).toBe(1.2);
  });

  it('ne change rien si l’utilisateur refuse', async () => {
    saveMeals([meal('local')]);
    received([meal('recu')]);
    const confirm = vi.fn(() => false);
    const res = await pullDataFromCloud('GLUCO-7K2X-9B4F-QM3T-H8WZ', confirm);
    expect(confirm).toHaveBeenCalledWith({ newMeals: 1, localMeals: 1 });
    expect(res.success).toBe(false);
    expect(loadSavedMeals().map((m) => m.id)).toEqual(['local']);
  });

  it('un fichier de sauvegarde n’efface pas les repas de l’appareil', () => {
    saveMeals([meal('local')]);
    const res = importUserDataBackup(JSON.stringify({ meals: [meal('fichier')] }));
    expect(res).toMatchObject({ success: true, count: 1 });
    expect(loadSavedMeals().map((m) => m.id).sort()).toEqual(['fichier', 'local']);
  });

  it('des ratios venus d’un fichier doivent être reconfirmés', () => {
    saveUserProfile({ ...DEFAULT_USER_PROFILE, ratiosConfirmed: true });
    importUserDataBackup(JSON.stringify({ meals: [], profile: cloudProfile }));
    expect(loadUserProfile().icRatios.lunch).toBe(15);
    expect(loadUserProfile().ratiosConfirmed).toBe(false);
  });
});
