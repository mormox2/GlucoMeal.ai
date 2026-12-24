import React, { useState, useEffect } from 'react';
import { User, ShieldCheck, Clock, Activity, Target, Save, X, RotateCcw, Sparkles, CheckCircle2, Moon, AlertTriangle, LogOut, Cloud } from 'lucide-react';
import { ProfileValidationIssue, UserProfileDT1 } from '../types';
import {
  DEFAULT_USER_PROFILE,
  deleteAllLocalData,
  sanitizeUserProfile,
  validateTherapeuticProfile,
  getMaxBolusUnits,
  isChildProfile,
} from '../utils/storage';
import { getCurrentUser, onAuthChange, deleteAllCloudData, clearLocalCloudSession, isCloudConfigured } from '../services/supabase';
import { countUnsavedData, logoutAndClearDevice, uploadUnsavedMeals } from '../utils/accountSession';
import { ConsentState, updateConsent } from '../utils/consent';
import { PrivacyPolicyModal } from './PrivacyPolicyModal';
import { useLanguage } from '../i18n/LanguageContext';

interface UserProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile?: UserProfileDT1;
  currentProfile?: UserProfileDT1;
  onSave: (updatedProfile: UserProfileDT1) => void;
  consent?: ConsentState | null;
  onConsentChange?: (consent: ConsentState | null) => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  isOpen,
  onClose,
  profile: propProfile,
  currentProfile,
  onSave,
  consent,
  onConsentChange,
}) => {
  const { language, isRtl } = useLanguage();
  const profile = propProfile || currentProfile || DEFAULT_USER_PROFILE;
  const [formData, setFormData] = useState<UserProfileDT1>(() => sanitizeUserProfile(profile));
  const [savedFeedback, setSavedFeedback] = useState(false);
  const [profileIssues, setProfileIssues] = useState<ProfileValidationIssue[]>([]);
  const [isPolicyOpen, setIsPolicyOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const cloudActive = isCloudConfigured && Boolean(consent?.cloudSync);

  const handleConsentToggle = (changes: { cloudSync?: boolean; analytics?: boolean }) => {
    const updated = updateConsent(changes);
    if (onConsentChange) onConsentChange(updated);
  };

  // Droit à l'effacement : cloud (données + compte), puis appareil
  const handleDeleteAllData = async () => {
    const confirmed = window.confirm(
      language === 'ar'
        ? 'حذف كل بياناتك نهائياً (الوجبات، الملف العلاجي، الحساب السحابي) ؟ لا يمكن التراجع عن هذا الإجراء.'
        : 'Supprimer définitivement toutes vos données (repas, profil, compte cloud) ? Cette action est irréversible.'
    );
    if (!confirmed) return;
    setIsDeleting(true);
    setDeleteError(null);
    try {
      await deleteAllCloudData();
    } catch {
      setIsDeleting(false);
      setDeleteError(
        language === 'ar'
          ? 'تعذر حذف البيانات السحابية. تحقق من الاتصال وأعد المحاولة.'
          : 'Suppression des données cloud impossible. Vérifiez la connexion et réessayez.'
      );
      return;
    }
    deleteAllLocalData();
    await clearLocalCloudSession();
    window.location.reload();
  };
  const [currentUserEmail, setCurrentUserEmail] = useState<string | null>(
    () => getCurrentUser()?.email || profile?.parentEmail || null
  );

  useEffect(() => {
    const active = propProfile || currentProfile;
    if (active) {
      setFormData(sanitizeUserProfile(active));
      setProfileIssues([]);
      setCurrentUserEmail(getCurrentUser()?.email || active?.parentEmail || null);
    }
  }, [propProfile, currentProfile, isOpen]);

  useEffect(() => {
    const unsubscribe = onAuthChange((user) => {
      const active = propProfile || currentProfile;
      setCurrentUserEmail(user?.email || active?.parentEmail || null);
    });
    return () => unsubscribe();
  }, [propProfile, currentProfile]);

  const handleLogout = async () => {
    // Profil local portant un e-mail, sans compte connecté : rien n'est dans le cloud, on ne supprime rien
    if (!getCurrentUser()?.email) {
      const cleared = { ...formData, parentEmail: undefined };
      setCurrentUserEmail(null);
      setFormData(cleared);
      onSave(cleared);
      onClose();
      return;
    }
    setIsLoggingOut(true);
    setDeleteError(null);
    const isAr = language === 'ar';
    try {
      let unsaved = await countUnsavedData();
      if (
        unsaved.verified &&
        unsaved.unsavedMeals > 0 &&
        cloudActive &&
        window.confirm(
          isAr
            ? `${unsaved.unsavedMeals} وجبة على هذا الجهاز غير محفوظة في حسابك. هل تريد إرسالها إلى حسابك قبل تسجيل الخروج ؟`
            : `Repas de cet appareil absents de votre compte : ${unsaved.unsavedMeals}. Les envoyer dans votre compte avant la déconnexion ?`
        )
      ) {
        await uploadUnsavedMeals();
        unsaved = await countUnsavedData();
      }
      const lines = [
        isAr
          ? 'تسجيل الخروج يحذف من هذا الجهاز وجباتك وملفك العلاجي وإعدادات المستشعر. ما هو محفوظ في حسابك يبقى فيه.'
          : 'Se déconnecter retire de cet appareil vos repas, votre profil et la configuration du capteur. Ce qui est sauvegardé dans votre compte y reste.',
      ];
      if (!unsaved.verified) {
        lines.push(
          isAr
            ? `⚠️ تعذّر التحقق من حسابك : قد تفقد ${unsaved.unsavedMeals} وجبة نهائياً.`
            : `⚠️ Votre compte n’a pas pu être vérifié : ${unsaved.unsavedMeals} repas pourraient être perdus définitivement.`
        );
      } else {
        if (unsaved.unsavedMeals > 0) {
          lines.push(
            isAr
              ? `⚠️ ${unsaved.unsavedMeals} وجبة غير محفوظة في حسابك وستُفقد نهائياً. لحفظها : ألغِ ثم صدّر نسخة احتياطية من السجل.`
              : `⚠️ Repas absents de votre compte, qui seraient perdus définitivement : ${unsaved.unsavedMeals}. Pour les garder : annulez, puis exportez une sauvegarde depuis l’Historique.`
          );
        }
        if (unsaved.unsavedProfile) {
          lines.push(
            isAr
              ? '⚠️ آخر تعديلات ملفك العلاجي غير محفوظة في حسابك.'
              : '⚠️ Les derniers réglages de votre profil ne sont pas dans votre compte.'
          );
        }
      }
      lines.push(isAr ? 'هل تريد المتابعة ؟' : 'Continuer ?');
      if (!window.confirm(lines.join('\n\n'))) return;
      await logoutAndClearDevice();
      window.location.reload();
    } catch (err) {
      console.error('Erreur déconnexion:', err);
      setDeleteError(
        isAr ? 'تعذّر تسجيل الخروج. لم يُحذف شيء من هذا الجهاز.' : 'Déconnexion impossible. Rien n’a été retiré de cet appareil.'
      );
    } finally {
      setIsLoggingOut(false);
    }
  };

  if (!isOpen) return null;

  const handleUnitChange = (unit: 'g/L' | 'mg/dL') => {
    if (unit === formData.glucoseUnit) return;
    if (unit === 'mg/dL') {
      setFormData({
        ...formData,
        glucoseUnit: 'mg/dL',
        targetGlucose: Math.round(formData.targetGlucose * 100),
        isf: Math.round(formData.isf * 100),
      });
    } else {
      setFormData({
        ...formData,
        glucoseUnit: 'g/L',
        targetGlucose: Number((formData.targetGlucose / 100).toFixed(2)),
        isf: Number((formData.isf / 100).toFixed(2)),
      });
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanProfile = sanitizeUserProfile(formData);
    // Garde-fou clinique : un profil hors bornes (ex. ISF 0.4 dans un profil mg/dL) n'est jamais enregistré
    const issues = validateTherapeuticProfile(cleanProfile);
    setProfileIssues(issues);
    if (issues.length > 0) return;
    onSave(cleanProfile);
    setSavedFeedback(true);
    setTimeout(() => {
      setSavedFeedback(false);
      onClose();
    }, 900);
  };

  const handleReset = () => {
    setFormData({ ...DEFAULT_USER_PROFILE });
  };

  // Calcul démonstratif pour 60g de glucides à midi avec glycémie légèrement élevée
  const demoCarbs = 60;
  const demoCurrentGlucose =
    formData.glucoseUnit === 'g/L' ? formData.targetGlucose + 0.4 : formData.targetGlucose + 40;
  const demoLunchRatio = formData?.icRatios?.lunch || 10;
  const demoMealBolus = demoCarbs / demoLunchRatio;
  const demoCorrection =
    formData.isf > 0 ? (demoCurrentGlucose - formData.targetGlucose) / formData.isf : 0;
  const demoTotalRaw = demoMealBolus + demoCorrection;
  const demoTotal =
    Math.round(demoTotalRaw / (formData.roundingStep || 0.5)) * (formData.roundingStep || 0.5);

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in overflow-y-auto ${isRtl ? 'font-arabic' : ''}`} dir={isRtl ? 'rtl' : 'ltr'}>
      <div className="bg-white rounded-3xl max-w-xl w-full my-6 overflow-hidden shadow-2xl border border-slate-200 flex flex-col">
        {/* Modal Header */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-emerald-700 to-teal-800 text-white flex items-start justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/30 text-emerald-100 text-[11px] font-semibold mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              {language === 'ar' ? 'العلاج بالإنسولين الوظيفي (ITF)' : 'Insulinothérapie Fonctionnelle (ITF)'}
            </span>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">
              {language === 'ar' ? 'الملف العلاجي للسكري النوع الأول' : 'Profil Thérapeutique Diabète Type 1'}
            </h2>
            <p className="text-xs text-emerald-100/90 mt-1 max-w-md">
              {language === 'ar'
                ? 'معاملات الكربوهيدرات/الإنسولين حسب أوقات اليوم، وحساسية الإنسولين (ISF) وجرعات التصحيح.'
                : 'Ratios glucides/insuline selon le moment de la journée, sensibilité (ISF) et bolus de correction.'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Form Content */}
        <form onSubmit={handleSave} className="p-5 sm:p-6 space-y-6 text-xs text-slate-700 max-h-[75vh] overflow-y-auto">
          {/* PARENT / CHILD PROFILE CARD */}
          <div className="p-4 rounded-2xl bg-rose-50/80 border border-rose-200/90 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-base">👨‍👩‍👧</span>
                <div>
                  <span className="font-extrabold text-sm text-rose-950 block">
                    {language === 'ar'
                      ? `نوع الحساب : ${formData.accountType === 'parent' ? 'ولي أمر طفل سكري' : 'مريض سكري مستقل'}`
                      : `Mode Utilisateur : ${formData.accountType === 'parent' ? "Parent d'un enfant DT1" : 'Patient Autonome'}`}
                  </span>
                  <p className="text-[11px] text-rose-900/80">
                    {language === 'ar'
                      ? formData.accountType === 'parent'
                        ? 'أنت تدير وجبات طفلك وجرعات الإنسولين بأمان ودقة'
                        : 'أنت تحسب وجباتك وجرعاتك بنفسك'
                      : formData.accountType === 'parent'
                      ? "Vous gérez les repas et les doses d'insuline pour votre enfant"
                      : "Vous calculez vos propres repas et doses d'insuline"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() =>
                    setFormData({
                      ...formData,
                      accountType: formData.accountType === 'parent' ? 'patient' : 'parent',
                      roundingStep: formData.accountType === 'parent' ? 1.0 : 0.5,
                      childProfile:
                        formData.childProfile || {
                          childName: 'Sarah',
                          age: 8,
                          insulinDeliveryType: 'pen_half_unit',
                          cgmSharingActive: true,
                        },
                    })
                  }
                  className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-white border border-rose-300 text-rose-800 hover:bg-rose-100 transition-colors cursor-pointer"
                >
                  {language === 'ar'
                    ? formData.accountType === 'parent'
                      ? 'التحويل إلى مريض بالغ'
                      : 'تفعيل ملف طفل سكري'
                    : formData.accountType === 'parent'
                    ? 'Basculer en Patient Adulte'
                    : 'Activer Profil Enfant'}
                </button>
              </div>
            </div>

            {formData.accountType === 'parent' && (
              <div className="pt-2 border-t border-rose-200/70 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <div>
                  <label className="text-[10px] font-bold uppercase text-rose-900 block mb-1">
                    {language === 'ar' ? 'اسم الطفل' : "Prénom de l'enfant"}
                  </label>
                  <input
                    type="text"
                    value={formData.childProfile?.childName || ''}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        childProfile: {
                          ...(formData.childProfile || {
                            age: 8,
                            insulinDeliveryType: 'pen_half_unit',
                            cgmSharingActive: true,
                          }),
                          childName: e.target.value,
                        },
                      })
                    }
                    placeholder={language === 'ar' ? 'مثال: سارة، يوسف' : 'Ex: Sarah'}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-rose-200 font-bold text-rose-950 text-xs outline-none"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold uppercase text-rose-900 block mb-1">
                    {language === 'ar' ? 'عمر الطفل' : "Âge de l'enfant"}
                  </label>
                  <input
                    type="number"
                    min="2"
                    max="18"
                    value={formData.childProfile?.age || 8}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        childProfile: {
                          ...(formData.childProfile || {
                            childName: 'Enfant',
                            insulinDeliveryType: 'pen_half_unit',
                            cgmSharingActive: true,
                          }),
                          age: Number(e.target.value) || 8,
                        },
                      })
                    }
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-rose-200 font-bold text-rose-950 text-xs outline-none"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold uppercase text-rose-900 block mb-1">
                    {language === 'ar' ? 'جهاز حقن الطفل' : 'Injection Enfant'}
                  </label>
                  <select
                    value={formData.childProfile?.insulinDeliveryType || 'pen_half_unit'}
                    onChange={(e) => {
                      const val = e.target.value as any;
                      setFormData({
                        ...formData,
                        roundingStep: val === 'pen_half_unit' ? 0.5 : val === 'pump' ? 0.1 : 1.0,
                        childProfile: {
                          ...(formData.childProfile || {
                            childName: 'Enfant',
                            age: 8,
                            cgmSharingActive: true,
                          }),
                          insulinDeliveryType: val,
                        },
                      });
                    }}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-rose-200 font-bold text-rose-950 text-xs outline-none"
                  >
                    <option value="pen_half_unit">
                      {language === 'ar' ? 'قلم 0.5 وحدة للأطفال (NovoPen Echo)' : 'Stylo 0.5 U (NovoPen Echo)'}
                    </option>
                    <option value="pump">
                      {language === 'ar' ? 'مضخة إنسولين أطفال (0.1 وحدة)' : 'Pompe à insuline pédiatrique'}
                    </option>
                    <option value="standard_pen">
                      {language === 'ar' ? 'قلم عادي (1.0 وحدة)' : 'Stylo standard 1.0 U'}
                    </option>
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* Unit selection */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="font-bold text-slate-800 block text-xs">
                {language === 'ar' ? 'وحدة قياس السكر' : 'Unité de mesure glycémique'}
              </span>
              <p className="text-[11px] text-slate-500">
                {language === 'ar' ? 'صيغة العرض المعتمدة في جهازك أو مستشعرك' : "Format d'affichage de votre lecteur ou capteur de glycémie"}
              </p>
            </div>
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => handleUnitChange('g/L')}
                className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                  formData.glucoseUnit === 'g/L'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {language === 'ar' ? 'غ/ل (تونس / فرنسا)' : 'g/L (Tunisie / France)'}
              </button>
              <button
                type="button"
                onClick={() => handleUnitChange('mg/dL')}
                className={`px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                  formData.glucoseUnit === 'mg/dL'
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {language === 'ar' ? 'مغ/دل (أمريكا / دولي)' : 'mg/dL (USA / Int.)'}
              </button>
            </div>
          </div>

          {/* Section Période de Lune de Miel (Rémission Clinique Partielle DT1) */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-50 via-amber-50/70 to-orange-50/80 border border-amber-200/90 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">🍯</span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-sm text-amber-950 block">
                      {language === 'ar' ? 'مرحلة شهر العسل (تشخيص حديث للسكري)' : 'Phase de Lune de Miel (Nouveau Patient DT1)'}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-200 text-amber-900 border border-amber-300">
                      {language === 'ar' ? 'هدأة سريرية جزئية' : 'Rémission partielle'}
                    </span>
                  </div>
                  <p className="text-[11px] text-amber-900/80">
                    {language === 'ar'
                      ? 'احتياجات مخفضة للأنسولين بفضل الإفراز المتبقي للبنكرياس بعد التشخيص'
                      : 'Besoins réduits en insuline grâce au reliquat de sécrétion pancréatique post-diagnostic'}
                  </p>
                </div>
              </div>

              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={!!formData.isHoneymoonPhase}
                  onChange={(e) => setFormData({ ...formData, isHoneymoonPhase: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-600"></div>
              </label>
            </div>

            {formData.isHoneymoonPhase && (
              <div className="space-y-3 pt-2 border-t border-amber-200/80 animate-in fade-in">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-bold uppercase text-amber-900 block mb-1">
                      {language === 'ar' ? 'شهر وسنة تشخيص السكري' : 'Mois & Année de découverte du DT1'}
                    </label>
                    <input
                      type="month"
                      value={formData.diagnosisDate || ''}
                      onChange={(e) => setFormData({ ...formData, diagnosisDate: e.target.value })}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-amber-200 font-bold text-amber-950 text-xs outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="flex flex-col justify-end">
                    <button
                      type="button"
                      onClick={() => {
                        setFormData({
                          ...formData,
                          icRatios: {
                            ...formData.icRatios,
                            morning: 15,
                            lunch: 18,
                            dinner: 20,
                            snack: 18,
                            ...(formData.ramadanMode ? { iftar: 15, sahriya: 16, shor: 20 } : {}),
                          },
                          isf: formData.glucoseUnit === 'g/L' ? 0.6 : 60,
                        });
                      }}
                      className="w-full py-1.5 px-3 rounded-lg bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-950 text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-1.5 shadow-2xs"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-amber-700" />
                      <span>{language === 'ar' ? 'تطبيق معاملات الأمان لشهر العسل (1 و / 15-20غ)' : 'Appliquer ratios prudents Lune de Miel (1 UI / 15-20g)'}</span>
                    </button>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-white/90 border border-amber-200 text-[11px] text-amber-950 space-y-1.5">
                  <div className="flex items-center gap-1.5 font-bold text-amber-900">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span>{language === 'ar' ? 'التوصيات السريرية العلاجية (توصيات ISPAD / SFD) :' : 'Consignes Thérapeutiques Cliniques (Consensus ISPAD / SFD) :'}</span>
                  </div>
                  <ul className={`list-disc ${isRtl ? 'pr-4' : 'pl-4'} space-y-1 text-amber-900/90 leading-relaxed text-[10.5px]`}>
                    <li>
                      <strong>{language === 'ar' ? 'الحذر من هبوط السكر :' : 'Vigilance Hypoglycémie :'}</strong>{' '}
                      {language === 'ar'
                        ? 'احتياجاتك لجرعات الطعام منخفضة لأن خلايا بيتا المتبقية ما زالت تفرز الأنسولين.'
                        : 'Vos besoins en insuline bolus sont allégés car vos cellules bêta résiduelles couvrent une part des glucides.'}
                    </li>
                    <li>
                      <strong>{language === 'ar' ? 'عدم إيقاف الإنسولين البطيء أبداً :' : 'Ne jamais stopper la basale :'}</strong>{' '}
                      {language === 'ar'
                        ? 'حتى وإن كانت الجرعات خفيفة جداً، حافظ على جرعة الإنسولين القاعدي المحددة من طبيبك لحماية خلايا بيتا وتفادي الحماض الكيتوني.'
                        : "Même si vos besoins sont très faibles, conservez une insuline basale (lente) minimale selon la prescription de votre médecin pour préserver la fonction bêta et prévenir l'acidocétose."}
                    </li>
                    <li>
                      <strong>{language === 'ar' ? 'نهاية تدريجية للمرحلة :' : 'Fin de phase progressive :'}</strong>{' '}
                      {language === 'ar'
                        ? 'تدوم مرحلة شهر العسل عادة عدة أشهر. سيتعرف جلوكوميل على أي ارتفاع متكرر للسكر بعد الأكل لتنبيهك ببدء تراجع الإفراز الطبيعي.'
                        : 'La lune de miel dure généralement plusieurs mois. GlucoMeal détectera toute hausse des glycémies post-prandiales pour vous alerter sur le déclin de la rémission.'}
                    </li>
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Section 1: Ratios Glucides / Insuline (I:C) par moment de la journée */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Clock className="w-4 h-4 text-emerald-600" />
              <h3 className="font-extrabold text-sm text-slate-900">
                {language === 'ar' ? '1. معاملات الكربوهيدرات / الإنسولين (معامل I:C)' : '1. Ratios Glucides / Insuline (Ratio I:C)'}
              </h3>
            </div>
            <p className="text-[11px] text-slate-500 mb-3">
              {language === 'ar'
                ? 'كمية الكربوهيدرات بالغرام التي تغطيها 1 وحدة إنسولين سريع (مثال: 1 وحدة لكل 10 غ).'
                : 'Nombre de grammes de glucides couverts par 1 unité d’insuline rapide (ex : 1 UI pour 10 g).'}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {/* Matin */}
              <div className="p-3 rounded-2xl bg-white border border-slate-200 shadow-2xs hover:border-emerald-300 transition-colors">
                <span className="text-[10px] font-bold uppercase text-slate-500 block mb-1">
                  🌅 {language === 'ar' ? 'الصباح' : 'Matin'}
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-slate-400">{language === 'ar' ? '1 و /' : '1 UI /'}</span>
                  <input
                    type="number"
                    min="2"
                    max="30"
                    step="0.5"
                    value={formData.icRatios.morning}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        icRatios: { ...formData.icRatios, morning: Number(e.target.value) || 8 },
                      })
                    }
                    className="w-14 px-2 py-1 rounded-lg border border-slate-200 font-black text-slate-900 text-sm text-center outline-none focus:border-emerald-500"
                  />
                  <span className="text-xs font-semibold text-slate-600">{language === 'ar' ? 'غ' : 'g'}</span>
                </div>
                <span className="text-[10px] text-slate-400 mt-1 block">{language === 'ar' ? 'فطور الصباح' : 'Petit-déjeuner'}</span>
              </div>

              {/* Midi */}
              <div className="p-3 rounded-2xl bg-white border border-slate-200 shadow-2xs hover:border-emerald-300 transition-colors">
                <span className="text-[10px] font-bold uppercase text-slate-500 block mb-1">
                  ☀️ {language === 'ar' ? 'منتصف النهار' : 'Midi'}
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-slate-400">{language === 'ar' ? '1 و /' : '1 UI /'}</span>
                  <input
                    type="number"
                    min="2"
                    max="30"
                    step="0.5"
                    value={formData.icRatios.lunch}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        icRatios: { ...formData.icRatios, lunch: Number(e.target.value) || 10 },
                      })
                    }
                    className="w-14 px-2 py-1 rounded-lg border border-slate-200 font-black text-slate-900 text-sm text-center outline-none focus:border-emerald-500"
                  />
                  <span className="text-xs font-semibold text-slate-600">{language === 'ar' ? 'غ' : 'g'}</span>
                </div>
                <span className="text-[10px] text-slate-400 mt-1 block">{language === 'ar' ? 'الغداء' : 'Déjeuner'}</span>
              </div>

              {/* Soir */}
              <div className="p-3 rounded-2xl bg-white border border-slate-200 shadow-2xs hover:border-emerald-300 transition-colors">
                <span className="text-[10px] font-bold uppercase text-slate-500 block mb-1">
                  🌙 {language === 'ar' ? 'المساء' : 'Soir'}
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-slate-400">{language === 'ar' ? '1 و /' : '1 UI /'}</span>
                  <input
                    type="number"
                    min="2"
                    max="30"
                    step="0.5"
                    value={formData.icRatios.dinner}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        icRatios: { ...formData.icRatios, dinner: Number(e.target.value) || 12 },
                      })
                    }
                    className="w-14 px-2 py-1 rounded-lg border border-slate-200 font-black text-slate-900 text-sm text-center outline-none focus:border-emerald-500"
                  />
                  <span className="text-xs font-semibold text-slate-600">{language === 'ar' ? 'غ' : 'g'}</span>
                </div>
                <span className="text-[10px] text-slate-400 mt-1 block">{language === 'ar' ? 'العشاء' : 'Dîner'}</span>
              </div>

              {/* Collation */}
              <div className="p-3 rounded-2xl bg-white border border-slate-200 shadow-2xs hover:border-emerald-300 transition-colors">
                <span className="text-[10px] font-bold uppercase text-slate-500 block mb-1">
                  🍎 {language === 'ar' ? 'وجبة خفيفة' : 'Collation'}
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-slate-400">{language === 'ar' ? '1 و /' : '1 UI /'}</span>
                  <input
                    type="number"
                    min="2"
                    max="30"
                    step="0.5"
                    value={formData.icRatios.snack}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        icRatios: { ...formData.icRatios, snack: Number(e.target.value) || 10 },
                      })
                    }
                    className="w-14 px-2 py-1 rounded-lg border border-slate-200 font-black text-slate-900 text-sm text-center outline-none focus:border-emerald-500"
                  />
                  <span className="text-xs font-semibold text-slate-600">{language === 'ar' ? 'غ' : 'g'}</span>
                </div>
                <span className="text-[10px] text-slate-400 mt-1 block">{language === 'ar' ? 'لمجة' : 'Goûter'}</span>
              </div>
            </div>
          </div>

          {/* Section 1-bis: Mode Ramadan & Jeûne Intermittent */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-900/10 via-purple-900/5 to-slate-50 border border-indigo-200/80 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-indigo-700 text-amber-300 flex items-center justify-center">
                  <Moon className="w-4 h-4" />
                </div>
                <div>
                  <span className="font-extrabold text-sm text-slate-900 block">
                    {language === 'ar' ? 'نظام رمضان والصيام' : 'Mode Ramadan & Jeûne Intermittent'}
                  </span>
                  <p className="text-[11px] text-slate-500">
                    {language === 'ar' ? 'تعديل الفترات لتناسب الوجبات الليلية (الإفطار، السهرية، السحور)' : 'Adaptation des créneaux aux repas nocturnes (Iftar, Sahriya, Shor)'}
                  </p>
                </div>
              </div>

              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={!!formData.ramadanMode}
                  onChange={(e) => setFormData({ ...formData, ramadanMode: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
              </label>
            </div>

            {formData.ramadanMode && (
              <div className="space-y-3 pt-2 border-t border-indigo-100 animate-in fade-in">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {/* Iftar */}
                  <div className="p-3 rounded-2xl bg-white border border-indigo-200 shadow-2xs">
                    <span className="text-[10px] font-extrabold uppercase text-indigo-700 block mb-1">
                      🌙 {language === 'ar' ? 'الإفطار (شق الفطر)' : 'Iftar (Rupture)'}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs text-slate-400">{language === 'ar' ? '1 و /' : '1 UI /'}</span>
                      <input
                        type="number"
                        min="2"
                        max="30"
                        step="0.5"
                        value={formData.icRatios.iftar ?? 8}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            icRatios: {
                              ...formData.icRatios,
                              iftar: Number(e.target.value) || 8,
                            },
                          })
                        }
                        className="w-14 px-2 py-1 rounded-lg border border-slate-200 font-black text-slate-900 text-sm text-center outline-none focus:border-indigo-500"
                      />
                      <span className="text-xs font-semibold text-slate-600">{language === 'ar' ? 'غ' : 'g'}</span>
                    </div>
                    <span className="text-[9px] text-slate-400 mt-1 block">
                      {language === 'ar' ? 'شربة، بريك، تمر' : 'Chorba, brik, dattes'}
                    </span>
                  </div>

                  {/* Sahriya */}
                  <div className="p-3 rounded-2xl bg-white border border-indigo-200 shadow-2xs">
                    <span className="text-[10px] font-extrabold uppercase text-purple-700 block mb-1">
                      🍵 {language === 'ar' ? 'السهرية' : 'Sahriya (Soirée)'}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs text-slate-400">{language === 'ar' ? '1 و /' : '1 UI /'}</span>
                      <input
                        type="number"
                        min="2"
                        max="30"
                        step="0.5"
                        value={formData.icRatios.sahriya ?? 9}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            icRatios: {
                              ...formData.icRatios,
                              sahriya: Number(e.target.value) || 9,
                            },
                          })
                        }
                        className="w-14 px-2 py-1 rounded-lg border border-slate-200 font-black text-slate-900 text-sm text-center outline-none focus:border-indigo-500"
                      />
                      <span className="text-xs font-semibold text-slate-600">{language === 'ar' ? 'غ' : 'g'}</span>
                    </div>
                    <span className="text-[9px] text-slate-400 mt-1 block">
                      {language === 'ar' ? 'حلويات وشاي' : 'Pâtisseries & thé'}
                    </span>
                  </div>

                  {/* Shor */}
                  <div className="p-3 rounded-2xl bg-white border border-indigo-200 shadow-2xs">
                    <span className="text-[10px] font-extrabold uppercase text-amber-700 block mb-1">
                      🌅 {language === 'ar' ? 'السحور (أذان الفجر)' : 'Shor (Aube)'}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs text-slate-400">{language === 'ar' ? '1 و /' : '1 UI /'}</span>
                      <input
                        type="number"
                        min="2"
                        max="30"
                        step="0.5"
                        value={formData.icRatios.shor ?? 12}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            icRatios: {
                              ...formData.icRatios,
                              shor: Number(e.target.value) || 12,
                            },
                          })
                        }
                        className="w-14 px-2 py-1 rounded-lg border border-slate-200 font-black text-slate-900 text-sm text-center outline-none focus:border-indigo-500"
                      />
                      <span className="text-xs font-semibold text-slate-600">{language === 'ar' ? 'غ' : 'g'}</span>
                    </div>
                    <span className="text-[9px] text-slate-400 mt-1 block">
                      {language === 'ar' ? 'سكريات بطيئة (بسيسة)' : 'Sucres lents (Bsaissa)'}
                    </span>
                  </div>
                </div>

                <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>{language === 'ar' ? "تنبيه طبي طارئ (توصيات DAR / ADA) :" : "Consigne médicale d'urgence (Consensus DAR / ADA) :"}</strong>{' '}
                    {language === 'ar'
                      ? <>يجب كسر الصيام فوراً إذا انخفض السكر عن <strong>0.70 غ/ل (70 مغ/دل)</strong> أو تجاوز <strong>3.00 غ/ل</strong> في أي وقت خلال اليوم.</>
                      : <>Rompre impérativement le jeûne si votre glycémie descend en dessous de <strong>0.70 g/L (70 mg/dL)</strong> ou dépasse <strong>3.00 g/L</strong> à tout moment de la journée.</>}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Section 2: Sensibilité & Cible glycémique */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Activity className="w-4 h-4 text-emerald-600" />
              <h3 className="font-extrabold text-sm text-slate-900">
                {language === 'ar' ? "2. حساسية الإنسولين (ISF) والهدف السكري" : "2. Sensibilité à l'Insuline (ISF) & Cible Glycémique"}
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Facteur de sensibilité (ISF) */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800">
                    {language === 'ar' ? 'معامل حساسية الإنسولين (ISF)' : 'Facteur de Sensibilité (ISF)'}
                  </span>
                  <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-bold">
                    {language === 'ar' ? 'التصحيح' : 'Correction'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500">
                  {language === 'ar'
                    ? 'كم ينخفض السكر بفضل وحدة واحدة من الإنسولين :'
                    : 'De combien 1 UI d’insuline fait baisser votre glycémie :'}
                </p>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={formData.glucoseUnit === 'g/L' ? '0.1' : '10'}
                    max={formData.glucoseUnit === 'g/L' ? '1.5' : '150'}
                    step={formData.glucoseUnit === 'g/L' ? '0.05' : '5'}
                    value={formData.isf}
                    onChange={(e) =>
                      setFormData({ ...formData, isf: Number(e.target.value) || 0.4 })
                    }
                    className="w-24 px-3 py-1.5 rounded-xl border border-slate-200 font-black text-slate-900 text-base text-center outline-none focus:border-emerald-500"
                  />
                  <span className="text-xs font-bold text-slate-600">
                    {language === 'ar'
                      ? `${formData.glucoseUnit} لكل وحدة إنسولين`
                      : `${formData.glucoseUnit} par unité d’insuline`}
                  </span>
                </div>
              </div>

              {/* Cible glycémique */}
              <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800">
                    {language === 'ar' ? 'الهدف السكري المنشود' : 'Cible Glycémique Visée'}
                  </span>
                  <span className="text-[10px] text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full font-bold">
                    {language === 'ar' ? 'الهدف' : 'Objectif'}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500">
                  {language === 'ar'
                    ? 'مستوى السكر المثالي المستهدف قبل الأكل (قبل الوجبة) :'
                    : 'Votre glycémie idéale avant le repas (pré-prandiale) :'}
                </p>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min={formData.glucoseUnit === 'g/L' ? '0.7' : '70'}
                    max={formData.glucoseUnit === 'g/L' ? '1.8' : '180'}
                    step={formData.glucoseUnit === 'g/L' ? '0.05' : '5'}
                    value={formData.targetGlucose}
                    onChange={(e) =>
                      setFormData({ ...formData, targetGlucose: Number(e.target.value) || 1.0 })
                    }
                    className="w-24 px-3 py-1.5 rounded-xl border border-slate-200 font-black text-slate-900 text-base text-center outline-none focus:border-emerald-500"
                  />
                  <span className="text-xs font-bold text-slate-600">{formData.glucoseUnit}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Section sécurité : plafond de bolus et durée d'action de l'insuline */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
              <span className="font-bold text-slate-800 block">
                {language === 'ar' ? 'سقف الجرعة القصوى' : 'Plafond de bolus'}
              </span>
              <p className="text-[11px] text-slate-500">
                {language === 'ar'
                  ? `يُحدد مع طبيبك. افتراضياً : ${getMaxBolusUnits({ ...formData, maxBolusUnits: undefined })} وحدة.`
                  : `À régler avec votre diabétologue. Par défaut : ${getMaxBolusUnits({ ...formData, maxBolusUnits: undefined })} UI${
                      isChildProfile(formData) ? ' (profil enfant)' : ''
                    }.`}
              </p>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min="1"
                  max="50"
                  step="0.5"
                  placeholder={String(getMaxBolusUnits({ ...formData, maxBolusUnits: undefined }))}
                  value={formData.maxBolusUnits ?? ''}
                  onChange={(e) =>
                    setFormData({ ...formData, maxBolusUnits: e.target.value === '' ? undefined : Number(e.target.value) })
                  }
                  className="w-24 px-3 py-1.5 rounded-xl border border-slate-200 font-black text-slate-900 text-base text-center outline-none focus:border-emerald-500"
                />
                <span className="text-xs font-bold text-slate-600">{language === 'ar' ? 'وحدة كحد أقصى' : 'UI maximum'}</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
              <span className="font-bold text-slate-800 block">
                {language === 'ar' ? 'مدة مفعول الإنسولين السريع' : "Durée d'action de l'insuline rapide"}
              </span>
              <p className="text-[11px] text-slate-500">
                {language === 'ar'
                  ? 'تُستعمل لحساب الإنسولين النشط وتجنب تراكم جرعات التصحيح.'
                  : "Sert à estimer l'insuline encore active et éviter l'empilement des corrections."}
              </p>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min="2"
                  max="8"
                  step="0.5"
                  value={formData.insulinActionHours ?? 4}
                  onChange={(e) => setFormData({ ...formData, insulinActionHours: Number(e.target.value) })}
                  className="w-24 px-3 py-1.5 rounded-xl border border-slate-200 font-black text-slate-900 text-base text-center outline-none focus:border-emerald-500"
                />
                <span className="text-xs font-bold text-slate-600">{language === 'ar' ? 'ساعات' : 'heures'}</span>
              </div>
            </div>
          </div>

          {/* Section 3: Pas d'arrondi */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="font-bold text-slate-800 block text-xs">
                {language === 'ar' ? 'تدرج الجرعة (القلم / المضخة)' : "Incrément de dose (Stylo / Pompe)"}
              </span>
              <p className="text-[11px] text-slate-500">
                {language === 'ar' ? 'التقريب العملي لجرعة الحقن' : "Arrondi pratique pour l'injection"}
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              {[
                { val: 0.5, label: language === 'ar' ? '0.5 وحدة (نصف وحدة)' : '0.5 UI (Demi-unité)' },
                { val: 1.0, label: language === 'ar' ? '1.0 وحدة (قلم عادي)' : '1.0 UI (Stylo adulte)' },
                { val: 0.1, label: language === 'ar' ? '0.1 وحدة (مضخة)' : '0.1 UI (Pompe)' },
              ].map((step) => (
                <button
                  key={step.val}
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, roundingStep: step.val as 0.5 | 1 | 0.1 })
                  }
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    formData.roundingStep === step.val
                      ? 'bg-slate-900 text-white'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {step.label}
                </button>
              ))}
            </div>
          </div>

          {/* Démonstrateur pédagogique en direct */}
          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-2">
            <span className="font-bold text-emerald-900 block text-xs flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              {language === 'ar' ? 'مثال حي لحساب الجرعة (وجبة الغداء) :' : 'Exemple de calcul personnalisé en direct (Repas du midi) :'}
            </span>
            <p className="text-[11px] text-emerald-800 leading-relaxed">
              {language === 'ar' ? (
                <>
                  لوجبة تحتوي على <strong>60 غ كربوهيدرات</strong> مع سكر قبل الأكل{' '}
                  <strong>
                    {demoCurrentGlucose.toFixed(2)} {formData.glucoseUnit}
                  </strong>{' '}
                  (الهدف: {formData.targetGlucose} {formData.glucoseUnit}) :
                </>
              ) : (
                <>
                  Pour un repas de <strong>60 g de glucides</strong> avec une glycémie pré-prandiale de{' '}
                  <strong>
                    {demoCurrentGlucose.toFixed(2)} {formData.glucoseUnit}
                  </strong>{' '}
                  (cible : {formData.targetGlucose} {formData.glucoseUnit}) :
                </>
              )}
            </p>
            <div className="grid grid-cols-3 gap-2 text-center pt-1 font-bold">
              <div className="bg-white/90 p-2 rounded-xl border border-emerald-200">
                <span className="text-[10px] text-slate-500 block font-medium">
                  {language === 'ar' ? 'جرعة الوجبة' : 'Bolus repas'}
                </span>
                <span className="text-emerald-800 text-sm">{demoMealBolus.toFixed(1)} {language === 'ar' ? 'وحدة' : 'UI'}</span>
                <span className="text-[9px] text-slate-400 block">60{language === 'ar' ? 'غ' : 'g'} ÷ {formData?.icRatios?.lunch ?? 10}</span>
              </div>
              <div className="bg-white/90 p-2 rounded-xl border border-emerald-200">
                <span className="text-[10px] text-slate-500 block font-medium">
                  {language === 'ar' ? 'جرعة التصحيح' : 'Correction'}
                </span>
                <span className="text-blue-800 text-sm">+{demoCorrection.toFixed(1)} {language === 'ar' ? 'وحدة' : 'UI'}</span>
                <span className="text-[9px] text-slate-400 block">
                  {language === 'ar' ? 'فارق السكر ÷ الحساسية' : 'Δ glycémie ÷ ISF'}
                </span>
              </div>
              <div className="bg-emerald-600 p-2 rounded-xl text-white">
                <span className="text-[10px] text-emerald-100 block font-medium">
                  {language === 'ar' ? 'الجرعة الإجمالية' : 'Bolus total'}
                </span>
                <span className="text-sm font-black">{demoTotal.toFixed(1)} {language === 'ar' ? 'وحدة' : 'UI'}</span>
                <span className="text-[9px] text-emerald-200 block">
                  {language === 'ar' ? `تقريب ${formData.roundingStep} وحدة` : `arrondi ${formData.roundingStep} UI`}
                </span>
              </div>
            </div>
          </div>

          {/* Section 4: Statut du compte cloud & Déconnexion */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-100 border border-sky-200 flex items-center justify-center shrink-0">
                <Cloud className="w-5 h-5 text-sky-700" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-800 block">
                  {currentUserEmail
                    ? (language === 'ar' ? 'الحساب السحابي متصل' : 'Compte cloud connecté')
                    : (language === 'ar' ? 'الوضع المحلي' : 'Mode local')}
                </span>
                <span className="text-[11px] text-slate-500 block truncate max-w-[220px] sm:max-w-xs">
                  {currentUserEmail
                    ? currentUserEmail
                    : cloudActive
                      ? (language === 'ar' ? 'البيانات محفوظة على هذا الجهاز ومزامنة مع السحابة' : 'Données sur cet appareil, sauvegardées dans le cloud')
                      : (language === 'ar' ? 'البيانات محفوظة على هذا الجهاز فقط' : 'Données sur cet appareil uniquement')}
                </span>
              </div>
            </div>

            {currentUserEmail ? (
              <button
                type="button"
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="disabled:opacity-50 px-3.5 py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors shrink-0"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{language === 'ar' ? 'تسجيل الخروج' : 'Se déconnecter'}</span>
              </button>
            ) : (
              <div className="flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 shrink-0">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>{cloudActive ? (language === 'ar' ? 'حفظ سحابي مفعل' : 'Sauvegarde cloud active') : (language === 'ar' ? 'بدون حفظ سحابي' : 'Sans sauvegarde cloud')}</span>
              </div>
            )}
          </div>

          {/* Confidentialité : consentements et droit à l'effacement */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
            <span className="font-bold text-slate-800 block text-xs">
              {language === 'ar' ? 'الخصوصية' : 'Confidentialité'}
            </span>
            {isCloudConfigured && (
              <label className="flex items-center justify-between gap-3 text-[11px] text-slate-700">
                <span>{language === 'ar' ? 'الحفظ السحابي (Supabase)' : 'Sauvegarde cloud (Supabase)'}</span>
                <input
                  type="checkbox"
                  checked={Boolean(consent?.cloudSync)}
                  onChange={(e) => handleConsentToggle({ cloudSync: e.target.checked })}
                  className="w-4 h-4 accent-emerald-600"
                />
              </label>
            )}
            <label className="flex items-center justify-between gap-3 text-[11px] text-slate-700">
              <span>{language === 'ar' ? 'قياس الزيارات المجهول (Vercel Analytics)' : 'Mesure d’audience anonyme (Vercel Analytics)'}</span>
              <input
                type="checkbox"
                checked={Boolean(consent?.analytics)}
                onChange={(e) => handleConsentToggle({ analytics: e.target.checked })}
                className="w-4 h-4 accent-emerald-600"
              />
            </label>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setIsPolicyOpen(true)}
                className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-[11px] font-bold cursor-pointer"
              >
                {language === 'ar' ? 'سياسة الخصوصية' : 'Politique de confidentialité'}
              </button>
              <button
                type="button"
                onClick={handleDeleteAllData}
                disabled={isDeleting}
                className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white text-[11px] font-bold cursor-pointer"
              >
                {isDeleting
                  ? language === 'ar' ? 'جاري الحذف…' : 'Suppression…'
                  : language === 'ar' ? 'حذف كل بياناتي' : 'Supprimer toutes mes données'}
              </button>
            </div>
            {deleteError && (
              <p role="alert" className="text-[11px] text-rose-700 font-semibold">{deleteError}</p>
            )}
          </div>

          {profileIssues.length > 0 && (
            <div role="alert" className="w-full p-3 rounded-xl bg-rose-50 border border-rose-300 text-rose-900 text-[11px] space-y-1">
              <p className="font-extrabold flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />
                {language === 'ar' ? 'لم يتم الحفظ : قيم خارج الحدود السريرية' : 'Profil non enregistré : valeurs hors bornes cliniques'}
              </p>
              <ul className="list-disc ps-4 space-y-0.5">
                {profileIssues.map((issue) => (
                  <li key={`${issue.field}-${issue.slot || ''}`}>{language === 'ar' ? issue.ar : issue.fr}</li>
                ))}
              </ul>
            </div>
          )}
          {/* Aucune dose n'est calculée sans cette confirmation */}
          <label className="flex items-start gap-2.5 p-3 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-900 cursor-pointer">
            <input
              type="checkbox"
              id="confirm-ratios"
              checked={formData.ratiosConfirmed === true}
              onChange={(e) => setFormData({ ...formData, ratiosConfirmed: e.target.checked })}
              className="mt-0.5 w-4 h-4 accent-emerald-600 shrink-0"
            />
            <span className="font-bold leading-relaxed">
              {language === 'ar'
                ? 'أؤكد أن المعاملات والحساسية والهدف هي التي حددتها مع طبيبي. بدون هذا التأكيد لا يتم حساب أي جرعة.'
                : 'Je confirme que ces ratios, cette sensibilité et cette cible sont ceux fixés avec mon médecin. Sans cette confirmation, aucune dose n’est calculée.'}
            </span>
          </label>

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={handleReset}
              className="px-3.5 py-2 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-100 text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'القيم الافتراضية' : 'Valeurs par défaut'}</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 cursor-pointer"
              >
                {language === 'ar' ? 'إلغاء' : 'Annuler'}
              </button>

              <button
                type="submit"
                id="btn-save-dt1-profile"
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-md shadow-emerald-600/20 flex items-center gap-2 cursor-pointer transition-all"
              >
                {savedFeedback ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-200" />
                    <span>{language === 'ar' ? 'تم حفظ الملف بنجاح!' : 'Profil enregistré !'}</span>
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    <span>{language === 'ar' ? 'حفظ ملفي العلاجي' : 'Enregistrer mon profil'}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
      <PrivacyPolicyModal isOpen={isPolicyOpen} onClose={() => setIsPolicyOpen(false)} />
    </div>
  );
};
