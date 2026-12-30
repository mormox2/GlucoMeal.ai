import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createElement, type ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { analyzeMealText } from '../../server/analysis';
import { getGeminiModel } from '../../server/gemini';
import { ConsentScreen } from '../components/ConsentScreen';
import { LiveVisionTester } from '../components/LiveVisionTester';
import { PrivacyPolicyModal } from '../components/PrivacyPolicyModal';
import { BENCHMARK_100_MEALS } from '../data/benchmarkDataset';
import { LanguageProvider } from '../i18n/LanguageContext';
import { loadConsent } from '../utils/consent';

// Version d'essai : la clé Gemini gratuite autorise Google à réutiliser les repas et à les faire relire
const noop = () => {};
// La langue vient de la préférence enregistrée, comme dans un navigateur
const render = (element: ReactElement, language: 'fr' | 'ar') => {
  vi.stubGlobal('window', {});
  vi.stubGlobal('localStorage', { getItem: () => language });
  try {
    return renderToStaticMarkup(createElement(LanguageProvider, { children: element }));
  } finally {
    vi.unstubAllGlobals();
  }
};
const consent = (language: 'fr' | 'ar') => render(createElement(ConsentScreen, { onAccept: noop, onDecline: noop }), language);
const policy = (language: 'fr' | 'ar') => render(createElement(PrivacyPolicyModal, { isOpen: true, onClose: noop }), language);

describe('Information sur la clé Gemini gratuite', () => {
  it.each([['consentement', consent], ['politique de confidentialité', policy]])(
    'annonce la réutilisation et la relecture des repas par Google (%s)',
    (_nom, screen) => {
      const fr = screen('fr');
      expect(fr).toMatch(/Google peut réutiliser/);
      expect(fr).toMatch(/des personnes peuvent les relire/);
      expect(fr).toMatch(/Ne photographiez personne/);
      const ar = screen('ar');
      expect(ar).toContain('إعادة استخدام');
      expect(ar).toContain('لا تصوّر أشخاصاً');
    }
  );

  describe('après l’ancien texte', () => {
    beforeEach(() => {
      vi.stubGlobal('window', {});
      vi.stubGlobal('localStorage', {
        getItem: () => JSON.stringify({ version: 4, acceptedAt: '2026-12-01', healthData: true, cloudSync: false, analytics: false }),
      });
    });
    afterEach(() => vi.unstubAllGlobals());

    it('redemande l’accord donné sans cette information', () => {
      expect(loadConsent()).toBeNull();
    });
  });
});

describe('Nom du modèle affiché', () => {
  const answer = { meal_name: 'Couscous', components: [{ name_fr: 'Couscous', estimated_weight_g: 200, confidence: 'high' }] };
  const gemini = (modelVersion?: string): any => ({
    models: { generateContent: async () => ({ text: JSON.stringify(answer), modelVersion }) },
  });

  afterEach(() => vi.unstubAllEnvs());

  it('indique le modèle qui a répondu, même si Google en a substitué un autre', async () => {
    vi.stubEnv('GEMINI_MODEL', 'gemini-2.5-flash');
    const result = await analyzeMealText({ gemini: gemini('gemini-3.5-flash-lite'), relay: null }, 'couscous', false);
    expect(result.ai_model).toBe('gemini/gemini-3.5-flash-lite');
  });

  it('garde le modèle demandé si Google n’indique pas lequel a répondu', async () => {
    vi.stubEnv('GEMINI_MODEL', 'gemini-test');
    const result = await analyzeMealText({ gemini: gemini(), relay: null }, 'couscous', false);
    expect(result.ai_model).toBe('gemini/gemini-test');
  });

  it('n’utilise plus par défaut un modèle retiré par Google', () => {
    vi.stubEnv('GEMINI_MODEL', '');
    expect(getGeminiModel()).toBe('gemini-3.5-flash-lite');
  });

  it('n’affiche pas de modèle figé avant l’analyse', () => {
    const html = render(createElement(LiveVisionTester, { benchmarkMeals: BENCHMARK_100_MEALS }), 'fr');
    expect(html).not.toContain('gemini-2.5-flash');
  });
});
