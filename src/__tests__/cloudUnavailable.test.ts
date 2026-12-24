import { beforeEach, describe, it, expect, vi } from 'vitest';
import { createElement, type ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

// Comptes et sauvegarde cloud : proposés seulement si Supabase est configuré sur ce déploiement
const cloud = vi.hoisted(() => ({ configured: false }));
vi.mock('../services/supabase', async (importOriginal) => {
  const original = await importOriginal<typeof import('../services/supabase')>();
  return Object.defineProperty({ ...original }, 'isCloudConfigured', { get: () => cloud.configured, enumerable: true });
});

import { AuthScreen } from '../components/AuthScreen';
import { ConsentScreen } from '../components/ConsentScreen';
import { LandingPageView } from '../components/LandingPageView';
import { UserProfileModal } from '../components/UserProfileModal';
import { LanguageProvider } from '../i18n/LanguageContext';
import { DEFAULT_USER_PROFILE } from '../utils/storage';

const noop = () => {};
const render = (element: ReactElement) => renderToStaticMarkup(createElement(LanguageProvider, { children: element }));
const auth = () =>
  render(createElement(AuthScreen, { initialMode: 'login', onSuccess: noop, onCancel: noop, onBackToLanding: noop }));
const consentScreen = () => render(createElement(ConsentScreen, { onAccept: noop, onDecline: noop }));
const profile = () =>
  render(
    createElement(UserProfileModal, {
      isOpen: true,
      onClose: noop,
      onSave: noop,
      profile: DEFAULT_USER_PROFILE,
      consent: { version: 1, cloudSync: true, analytics: false } as any,
    } as any)
  );

describe('Cloud non configuré', () => {
  beforeEach(() => void (cloud.configured = false));

  it('ne demande ni e-mail ni mot de passe, et propose un profil sur l’appareil', () => {
    const html = auth();
    expect(html).not.toContain('type="password"');
    expect(html).not.toContain('type="email"');
    expect(html).toContain('Votre profil et vos repas restent sur cet appareil');
  });

  it('ne propose pas la sauvegarde cloud dans les consentements', () => {
    expect(consentScreen()).not.toContain('Sauvegarde cloud');
  });

  it('n’annonce pas une sauvegarde cloud active dans le profil', () => {
    const html = profile();
    expect(html).not.toContain('Sauvegarde cloud active');
    expect(html).not.toContain('Sauvegarde cloud (Supabase)');
  });

  it('retire la connexion de la page d’accueil', () => {
    const html = render(createElement(LandingPageView, { onStartSignUp: noop, onEnterAppDirectly: noop } as any));
    expect(html).not.toContain('Connexion</button>');
    expect(html).not.toContain('Créer un compte');
    expect(html).not.toContain('Créer mon compte');
  });
});

describe('Cloud configuré', () => {
  beforeEach(() => void (cloud.configured = true));

  it('garde la connexion et la sauvegarde cloud', () => {
    expect(auth()).toContain('type="password"');
    expect(consentScreen()).toContain('Sauvegarde cloud');
    expect(profile()).toContain('Sauvegarde cloud active');
  });
});
