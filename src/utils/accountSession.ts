import { AnalyzedMeal, UserProfileDT1 } from '../types';
import { fetchUserDataFromCloud, getCurrentUser, loginWithEmail, logoutUser, RemoteUserData } from '../services/supabase';
import {
  deleteAllLocalData,
  loadSavedMeals,
  loadUserProfile,
  mergeMeals,
  sanitizeUserProfile,
  saveMeals,
  saveUserProfile,
} from './storage';
import { flushSyncQueue, getPendingOperations, queueMealsUpsert, queueProfileUpsert, takePendingProfile } from './syncQueue';

const LANGUAGE_KEY = 'glucomal_language_pref';

/** Connexion réussie mais dossier illisible : la session est refermée pour ne rien écraser dans le compte. */
export class CloudRestoreError extends Error {}

/**
 * Connexion à un compte existant puis restauration de son dossier.
 * Les ratios de l'appareil ne sont jamais envoyés à la place de ceux du compte : si le dossier ne peut
 * pas être lu, l'utilisateur est déconnecté et rien n'est enregistré.
 */
export async function loginAndRestore(email: string, password: string): Promise<UserProfileDT1> {
  const localProfile = loadUserProfile();
  // Un profil en attente d'envoi partirait vers le compte dès la connexion
  const pendingProfile = takePendingProfile();

  let user: { id: string };
  try {
    user = await loginWithEmail(email, password);
  } catch (err) {
    if (pendingProfile) queueProfileUpsert(localProfile);
    throw err;
  }

  let remote: RemoteUserData;
  try {
    remote = await fetchUserDataFromCloud(user.id);
  } catch (err) {
    console.warn('Restauration des données cloud:', err);
    await logoutUser().catch((logoutErr) => console.warn('Déconnexion après échec:', logoutErr));
    throw new CloudRestoreError('Dossier cloud illisible');
  }

  // Le profil du compte remplace entièrement celui de l'appareil : un réglage absent (ex. plafond de dose)
  // ne doit pas venir d'un autre patient. Seule la configuration du capteur, propre à l'appareil, est gardée.
  const profile = sanitizeUserProfile({
    ...(remote.profile ?? localProfile),
    cgmConfig: localProfile.cgmConfig,
    parentEmail: email,
  });
  if (remote.meals.length > 0) saveMeals(mergeMeals(remote.meals, loadSavedMeals()));
  saveUserProfile(profile);
  return profile;
}

export interface UnsavedData {
  /** Faux si le compte n'a pas pu être consulté : tout est alors considéré comme non sauvegardé */
  verified: boolean;
  unsavedMeals: number;
  unsavedProfile: boolean;
}

/** Ce qui serait perdu en retirant les données de cet appareil. */
export async function countUnsavedData(): Promise<UnsavedData> {
  const local = loadSavedMeals();
  const user = getCurrentUser();
  try {
    if (!user) throw new Error('Aucune session');
    await flushSyncQueue();
    const remote = await fetchUserDataFromCloud(user.id);
    const pending = getPendingOperations();
    const pendingMeals = new Set(pending.flatMap((op) => (op.type === 'upsertMeal' ? [op.meal.id] : [])));
    const saved = new Set(remote.meals.map((meal: AnalyzedMeal) => meal.id));
    return {
      verified: true,
      unsavedMeals: local.filter((meal) => !saved.has(meal.id) || pendingMeals.has(meal.id)).length,
      unsavedProfile: !remote.profile || pending.some((op) => op.type === 'upsertProfile'),
    };
  } catch (err) {
    console.warn('Vérification avant déconnexion:', err);
    return { verified: false, unsavedMeals: local.length, unsavedProfile: true };
  }
}

/** Envoie dans le compte les repas de l'appareil qui n'y sont pas encore. */
export async function uploadUnsavedMeals(): Promise<void> {
  const user = getCurrentUser();
  if (!user) return;
  const { meals } = await fetchUserDataFromCloud(user.id);
  const saved = new Set(meals.map((meal) => meal.id));
  queueMealsUpsert(loadSavedMeals().filter((meal) => !saved.has(meal.id)));
  await flushSyncQueue();
}

/**
 * Déconnecte le compte et retire ses données de santé de l'appareil : la personne suivante ne doit ni les
 * voir, ni les envoyer dans son propre compte. Seule la langue est conservée.
 */
export async function logoutAndClearDevice(): Promise<void> {
  await logoutUser();
  const language = localStorage.getItem(LANGUAGE_KEY);
  deleteAllLocalData();
  if (language) localStorage.setItem(LANGUAGE_KEY, language);
}
