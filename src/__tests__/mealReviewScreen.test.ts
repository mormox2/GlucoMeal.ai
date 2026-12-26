import { describe, it, expect } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { PortionAdjustmentView } from '../components/PortionAdjustmentView';
import { LanguageProvider } from '../i18n/LanguageContext';
import { DEFAULT_USER_PROFILE } from '../utils/storage';
import { AnalyzedMeal, UserProfileDT1 } from '../types';
import { componentToItem } from '../../server/mealItems';

const meal = (names: string[], extra: Partial<AnalyzedMeal> = {}): AnalyzedMeal => {
  const items = names.map((name_fr, i) =>
    componentToItem({ name_fr, estimated_weight_g: 200, confidence: 'high' }, i, 'high')
  ) as AnalyzedMeal['items'];
  return {
    id: 'm1',
    user_id: 'u1',
    meal_name: 'Couscous au poulet',
    created_at: new Date().toISOString(),
    input_type: 'text',
    total_carbs: items.reduce((sum, item) => sum + item.calculated_carbs, 0),
    overall_confidence: 'high',
    confidence_score: 90,
    items,
    ...extra,
  };
};

const render = (value: AnalyzedMeal, profile: UserProfileDT1) =>
  renderToStaticMarkup(
    createElement(LanguageProvider, {
      children: createElement(PortionAdjustmentView, {
        meal: value,
        userProfile: profile,
        onUpdateMeal: () => {},
        onConfirmMeal: () => {},
        onCancel: () => {},
        onOpenProfileModal: () => {},
      }),
    })
  );

const confirmed: UserProfileDT1 = { ...DEFAULT_USER_PROFILE, ratiosConfirmed: true };

describe('Écran de vérification du repas', () => {
  it('n’invente aucune habitude du patient', () => {
    expect(render(meal(['Couscous au poulet']), confirmed)).not.toMatch(/habituel/i);
  });

  it('demande de confirmer les ratios avant toute dose', () => {
    const html = render(meal(['Couscous au poulet']), DEFAULT_USER_PROFILE);
    expect(html).toContain('Confirmer mes ratios');
    expect(html).toContain('Dose bloquée');
  });

  it('demande de vérifier l’enrobage d’un poisson frit', () => {
    const html = render(meal(['Poisson frit']), confirmed);
    expect(html).toContain('Vérifiez l’enrobage');
    expect(html).not.toContain('Aliment absent de la base');
    expect(html).toContain('Dose bloquée');
  });

  it('demande les glucides d’un aliment inconnu', () => {
    const html = render(meal(['Gâteau au beurre']), confirmed);
    expect(html).toContain('Glucides pour 100 g de Gâteau au beurre');
    expect(html).toContain('Dose bloquée');
  });

  it('demande de relire une analyse de secours', () => {
    const html = render(meal(['Couscous au poulet'], { review_warnings: ['Non reconnu : pizza.'] }), confirmed);
    expect(html).toContain('Non reconnu : pizza.');
    expect(html).toContain('Dose bloquée');
  });

  it('propose la dose quand tout est vérifié', () => {
    expect(render(meal(['Couscous au poulet']), confirmed)).not.toContain('Dose bloquée');
  });
});
