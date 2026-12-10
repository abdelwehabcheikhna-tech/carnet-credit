// Traductions français / arabe. La langue choisie est gardée dans le navigateur.
// Règles d'écriture : un bouton dit ce qu'il fait, un écran vide dit quoi faire,
// une erreur dit comment corriger, une confirmation dit ce qui sera perdu.
import { createContext, useContext, useEffect, useState } from 'react'

const fr = {
  locale: 'fr-FR',
  currency: 'MRU',
  appName: 'Carnet de crédit',
  pitch1: 'Le cahier de crédit de la boutique, sur votre téléphone : qui doit combien, en un coup d’œil.',
  pitch2: 'Relancez un client sur WhatsApp en un clic, avec un message en français et en arabe.',
  pitch3: 'Chaque boutique a son compte : vos données restent privées (Supabase).',
  configTitle: 'Base de données non configurée',
  configText: 'Créez un fichier .env à la racine du projet avec l’adresse et la clé publique de votre projet Supabase (Project Settings › API Keys) :',
  configRestart: 'Puis arrêtez et relancez « npm run dev ».',
  signupConfirm: 'Compte créé. Ouvrez l’e-mail de confirmation que vous avez reçu, puis connectez-vous.',
  myShop: 'Ma boutique',
  loading: 'Chargement…',
  logout: 'Se déconnecter',
  cancel: 'Annuler',
  keep: 'Garder',
  close: 'Fermer',

  // Connexion / inscription
  loginTab: 'Se connecter',
  signupTab: 'Créer un compte',
  loginTitle: 'Bon retour',
  loginSub: 'Connectez-vous pour retrouver le carnet de votre boutique.',
  signupTitle: 'Créez le carnet de votre boutique',
  signupSub: 'Notez les achats à crédit, suivez les paiements et relancez vos clients sur WhatsApp.',
  shopName: 'Nom de la boutique',
  shopNamePh: 'ex. Boutique Al Baraka',
  shopNameHint: 'Il apparaîtra dans les messages envoyés à vos clients.',
  email: 'E-mail',
  emailPh: 'vous@exemple.com',
  password: 'Mot de passe',
  passwordHint: '6 caractères minimum.',
  login: 'Se connecter',
  signup: 'Créer mon compte',
  loggingIn: 'Connexion…',
  signingUp: 'Création du compte…',

  // Accueil
  totalDue: 'Total à encaisser',
  owingCount: (n) => (n === 0 ? 'Personne ne vous doit d’argent.' : n === 1 ? '1 client vous doit de l’argent.' : `${n} clients vous doivent de l’argent.`),
  clientsCount: (n) => (n <= 1 ? `${n} client` : `${n} clients`),
  search: 'Rechercher un client par nom',
  newClient: 'Nouveau client',
  emptyTitle: 'Aucun client pour l’instant',
  emptyText: 'Ajoutez votre premier client pour noter ses achats à crédit.',
  addFirst: 'Ajouter un client',
  noMatch: (q) => `Aucun client ne correspond à « ${q} ».`,
  owes: 'doit',
  upToDate: 'À jour',
  inCredit: 'en avance',

  // Formulaire client
  clientName: 'Nom du client',
  clientNamePh: 'ex. Mohamed Ould Ahmed',
  phone: 'Téléphone (facultatif)',
  phonePh: 'ex. 36 00 00 01',
  phoneHint: 'Sert à relancer le client sur WhatsApp.',
  addClient: 'Ajouter le client',
  editClient: 'Modifier le client',
  saveChanges: 'Enregistrer les modifications',
  delClient: 'Supprimer le client',

  // Fiche client
  back: 'Tous les clients',
  stillOwes: 'Doit encore',
  allPaid: 'Ne doit rien',
  advance: 'A payé en avance',
  addDebt: 'Ajouter une dette',
  addPayment: 'Enregistrer un paiement',
  remind: 'Relancer sur WhatsApp',
  noPhone: 'Ajoutez un numéro de téléphone pour relancer ce client sur WhatsApp.',
  addPhone: 'Ajouter un numéro',
  edit: 'Modifier',
  history: 'Historique',
  noOpsTitle: 'Aucune opération pour l’instant',
  noOpsText: 'Ajoutez une dette quand ce client achète à crédit.',
  debt: 'Dette',
  payment: 'Paiement',

  // Formulaire dette / paiement
  newDebtTitle: (name) => `Nouvelle dette · ${name}`,
  newPaymentTitle: (name) => `Paiement de ${name}`,
  amount: 'Montant (MRU)',
  debtNote: 'Ce qui a été pris (facultatif)',
  debtNotePh: 'ex. Riz 25 kg, sucre',
  paymentNote: 'Note (facultatif)',
  paymentNotePh: 'ex. Acompte',
  saveDebt: 'Ajouter la dette',
  savePayment: 'Enregistrer le paiement',
  balanceAfter: (v) => `Nouveau solde : ${v}`,
  editOpTitle: (kind, d) => `Modifier ${kind === 'debt' ? 'la dette' : 'le paiement'} du ${d}`,
  delOp: (kind) => (kind === 'debt' ? 'Supprimer cette dette' : 'Supprimer ce paiement'),

  // Confirmations
  confirmDelOpTitle: (kind, amount) => (kind === 'debt' ? `Supprimer la dette de ${amount} ?` : `Supprimer le paiement de ${amount} ?`),
  confirmDelOpText: (name) => `Le solde de ${name} sera recalculé. Cette action est définitive.`,
  confirmDelOpBtn: (kind) => (kind === 'debt' ? 'Supprimer la dette' : 'Supprimer le paiement'),
  confirmDelClientTitle: (name) => `Supprimer ${name} ?`,
  confirmDelClientText: (n) => (n === 0
    ? 'Ce client n’a aucune opération. Cette action est définitive.'
    : `Ses ${n} opération${n > 1 ? 's' : ''} (dettes et paiements) seront aussi supprimées. Cette action est définitive.`),

  // Notifications
  toastClientAdded: (name) => `${name} a été ajouté.`,
  toastClientSaved: 'Modifications enregistrées.',
  toastClientDeleted: (name) => `${name} a été supprimé.`,
  toastDebtAdded: (v) => `Dette de ${v} ajoutée.`,
  toastPaymentAdded: (v) => `Paiement de ${v} enregistré.`,
  toastOpSaved: 'Opération modifiée.',
  toastOpDeleted: 'Opération supprimée.',
}

const ar = {
  locale: 'ar-MR-u-nu-latn', // chiffres latins, plus lisibles pour les montants
  currency: 'أوقية',
  appName: 'دفتر الديون',
  pitch1: 'دفتر ديون الدكان على هاتفك: من عليه كم، بنظرة واحدة.',
  pitch2: 'ذكّر زبونك عبر واتساب بنقرة واحدة، برسالة بالعربية والفرنسية.',
  pitch3: 'لكل دكان حسابه: بياناتك تبقى خاصة (Supabase).',
  configTitle: 'قاعدة البيانات غير مُعدّة',
  configText: 'أنشئ ملف ‎.env‎ في جذر المشروع يحتوي على عنوان مشروع Supabase ومفتاحه العام (Project Settings › API Keys):',
  configRestart: 'ثم أوقف «npm run dev» وأعد تشغيله.',
  signupConfirm: 'تم إنشاء الحساب. افتح رسالة التأكيد التي وصلتك على بريدك، ثم سجّل الدخول.',
  myShop: 'دكاني',
  loading: 'جارٍ التحميل…',
  logout: 'تسجيل الخروج',
  cancel: 'إلغاء',
  keep: 'إبقاء',
  close: 'إغلاق',

  loginTab: 'تسجيل الدخول',
  signupTab: 'إنشاء حساب',
  loginTitle: 'مرحباً بعودتك',
  loginSub: 'سجّل الدخول للوصول إلى دفتر دكانك.',
  signupTitle: 'أنشئ دفتر دكانك',
  signupSub: 'سجّل المشتريات بالدَّين، وتابع الدفعات، وذكّر زبائنك عبر واتساب.',
  shopName: 'اسم الدكان',
  shopNamePh: 'مثال: دكان البركة',
  shopNameHint: 'سيظهر في الرسائل التي تُرسل إلى زبائنك.',
  email: 'البريد الإلكتروني',
  emailPh: 'you@example.com',
  password: 'كلمة المرور',
  passwordHint: '6 أحرف على الأقل.',
  login: 'دخول',
  signup: 'إنشاء حسابي',
  loggingIn: 'جارٍ الدخول…',
  signingUp: 'جارٍ إنشاء الحساب…',

  totalDue: 'المبلغ المستحق لك',
  owingCount: (n) => (n === 0 ? 'لا أحد مدين لك.' : n === 1 ? 'زبون واحد مدين لك.' : `${n} زبائن مدينون لك.`),
  clientsCount: (n) => `${n} زبون`,
  search: 'ابحث عن زبون بالاسم',
  newClient: 'زبون جديد',
  emptyTitle: 'لا يوجد زبائن بعد',
  emptyText: 'أضف زبونك الأول لتسجيل مشترياته بالدَّين.',
  addFirst: 'إضافة زبون',
  noMatch: (q) => `لا يوجد زبون باسم «${q}».`,
  owes: 'عليه',
  upToDate: 'مُسدَّد',
  inCredit: 'دفع مقدماً',

  clientName: 'اسم الزبون',
  clientNamePh: 'مثال: محمد ولد أحمد',
  phone: 'الهاتف (اختياري)',
  phonePh: 'مثال: 36 00 00 01',
  phoneHint: 'يُستعمل لتذكير الزبون عبر واتساب.',
  addClient: 'إضافة الزبون',
  editClient: 'تعديل بيانات الزبون',
  saveChanges: 'حفظ التعديلات',
  delClient: 'حذف الزبون',

  back: 'كل الزبائن',
  stillOwes: 'ما زال عليه',
  allPaid: 'لا شيء عليه',
  advance: 'دفع مقدماً',
  addDebt: 'إضافة دَين',
  addPayment: 'تسجيل دفعة',
  remind: 'تذكير عبر واتساب',
  noPhone: 'أضف رقم هاتف لتذكير هذا الزبون عبر واتساب.',
  addPhone: 'إضافة رقم',
  edit: 'تعديل',
  history: 'السجل',
  noOpsTitle: 'لا توجد عمليات بعد',
  noOpsText: 'أضف دَيناً عندما يشتري هذا الزبون بالدَّين.',
  debt: 'دَين',
  payment: 'دفعة',

  newDebtTitle: (name) => `دَين جديد · ${name}`,
  newPaymentTitle: (name) => `دفعة من ${name}`,
  amount: 'المبلغ (أوقية)',
  debtNote: 'ما الذي أخذه (اختياري)',
  debtNotePh: 'مثال: أرز 25 كلغ، سكر',
  paymentNote: 'ملاحظة (اختياري)',
  paymentNotePh: 'مثال: دفعة أولى',
  saveDebt: 'إضافة الدَّين',
  savePayment: 'تسجيل الدفعة',
  balanceAfter: (v) => `الرصيد الجديد: ${v}`,
  editOpTitle: (kind, d) => `تعديل ${kind === 'debt' ? 'دَين' : 'دفعة'} ${d}`,
  delOp: (kind) => (kind === 'debt' ? 'حذف هذا الدَّين' : 'حذف هذه الدفعة'),

  confirmDelOpTitle: (kind, amount) => (kind === 'debt' ? `حذف دَين بقيمة ${amount}؟` : `حذف دفعة بقيمة ${amount}؟`),
  confirmDelOpText: (name) => `سيُعاد حساب رصيد ${name}. لا يمكن التراجع عن ذلك.`,
  confirmDelOpBtn: (kind) => (kind === 'debt' ? 'حذف الدَّين' : 'حذف الدفعة'),
  confirmDelClientTitle: (name) => `حذف ${name}؟`,
  confirmDelClientText: (n) => (n === 0
    ? 'ليس لهذا الزبون أي عملية. لا يمكن التراجع عن ذلك.'
    : `ستُحذف أيضاً عملياته (${n}) من ديون ودفعات. لا يمكن التراجع عن ذلك.`),

  toastClientAdded: (name) => `تمت إضافة ${name}.`,
  toastClientSaved: 'تم حفظ التعديلات.',
  toastClientDeleted: (name) => `تم حذف ${name}.`,
  toastDebtAdded: (v) => `تمت إضافة دَين بقيمة ${v}.`,
  toastPaymentAdded: (v) => `تم تسجيل دفعة بقيمة ${v}.`,
  toastOpSaved: 'تم تعديل العملية.',
  toastOpDeleted: 'تم حذف العملية.',
}

// Messages du serveur → texte qui dit quoi faire, dans chaque langue [fr, ar]
const errors = {
  'E-mail invalide': ['Cet e-mail n’est pas valide. Vérifiez-le, ex. vous@exemple.com.', 'هذا البريد الإلكتروني غير صالح. تحقق منه، مثال: you@example.com.'],
  'Le mot de passe doit faire au moins 6 caractères': ['Le mot de passe est trop court. Utilisez au moins 6 caractères.', 'كلمة المرور قصيرة جداً. استعمل 6 أحرف على الأقل.'],
  'Indique le nom de la boutique': ['Indiquez le nom de votre boutique.', 'أدخل اسم دكانك.'],
  'Nom de boutique trop long (80 caractères max)': ['Le nom de la boutique est trop long. Raccourcissez-le à 80 caractères maximum.', 'اسم الدكان طويل جداً. اختصره إلى 80 حرفاً كحد أقصى.'],
  'Un compte existe déjà avec cet e-mail': ['Un compte existe déjà avec cet e-mail. Connectez-vous plutôt.', 'يوجد حساب بهذا البريد الإلكتروني. سجّل الدخول بدلاً من ذلك.'],
  'E-mail ou mot de passe incorrect': ['E-mail ou mot de passe incorrect. Vérifiez-les et réessayez.', 'البريد الإلكتروني أو كلمة المرور غير صحيحة. تحقق منهما وأعد المحاولة.'],
  'Non connecté': ['Votre session a expiré. Reconnectez-vous.', 'انتهت جلستك. سجّل الدخول من جديد.'],
  'Le nom est obligatoire': ['Indiquez le nom du client.', 'أدخل اسم الزبون.'],
  'Client introuvable': ['Ce client n’existe plus. Revenez à la liste des clients.', 'هذا الزبون لم يعد موجوداً. عُد إلى قائمة الزبائن.'],
  'Opération introuvable': ['Cette opération n’existe plus. Rechargez la page.', 'هذه العملية لم تعد موجودة. أعد تحميل الصفحة.'],
  'Le montant doit être positif': ['Indiquez un montant supérieur à 0.', 'أدخل مبلغاً أكبر من 0.'],
  'Erreur serveur': ['Un problème est survenu. Réessayez dans un instant.', 'حدثت مشكلة. أعد المحاولة بعد قليل.'],
  'Invalid login credentials': ['E-mail ou mot de passe incorrect. Vérifiez-les et réessayez.', 'البريد الإلكتروني أو كلمة المرور غير صحيحة. تحقق منهما وأعد المحاولة.'],
  'User already registered': ['Un compte existe déjà avec cet e-mail. Connectez-vous plutôt.', 'يوجد حساب بهذا البريد الإلكتروني. سجّل الدخول بدلاً من ذلك.'],
  'Email not confirmed': ['Votre e-mail n’est pas encore confirmé. Ouvrez le lien reçu par e-mail, puis reconnectez-vous.', 'لم يتم تأكيد بريدك بعد. افتح الرابط الذي وصلك ثم سجّل الدخول.'],
  'Password should be at least 6 characters': ['Le mot de passe est trop court. Utilisez au moins 6 caractères.', 'كلمة المرور قصيرة جداً. استعمل 6 أحرف على الأقل.'],
  'Unable to validate email address: invalid format': ['Cet e-mail n’est pas valide. Vérifiez-le, ex. vous@exemple.com.', 'هذا البريد الإلكتروني غير صالح. تحقق منه، مثال: you@example.com.'],
  'Email rate limit exceeded': ['Trop d’e-mails envoyés. Patientez quelques minutes, puis réessayez.', 'تم إرسال رسائل كثيرة. انتظر بضع دقائق ثم أعد المحاولة.'],
  'Signups not allowed for this instance': ['Les inscriptions sont fermées sur ce projet Supabase.', 'التسجيل مغلق في مشروع Supabase هذا.'],
  'JWT expired': ['Votre session a expiré. Reconnectez-vous.', 'انتهت جلستك. سجّل الدخول من جديد.'],
  'Failed to fetch': ['Impossible de joindre le serveur. Vérifiez votre connexion, puis réessayez.', 'تعذر الاتصال بالخادم. تحقق من اتصالك ثم أعد المحاولة.'],
}

// Messages techniques de Supabase / Postgres ramenés à un message connu
function matchError(msg = '') {
  if (/single JSON object|0 rows/i.test(msg)) return 'Client introuvable'
  if (/amount/i.test(msg) && /check/i.test(msg)) return 'Le montant doit être positif'
  if (/name/i.test(msg) && /check/i.test(msg)) return 'Le nom est obligatoire'
  if (/shop_name/i.test(msg)) return 'Indique le nom de la boutique'
  if (/network|fetch/i.test(msg)) return 'Failed to fetch'
  if (/rate limit/i.test(msg)) return 'Email rate limit exceeded'
  if (/row-level security|permission denied/i.test(msg)) return 'Non connecté'
  return null
}

const dicts = { fr, ar }
const LangContext = createContext(null)

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('carnet-lang') || 'fr')

  useEffect(() => {
    localStorage.setItem('carnet-lang', lang)
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    document.title = dicts[lang].appName
  }, [lang])

  const t = dicts[lang]
  const nf = new Intl.NumberFormat(t.locale, { maximumFractionDigits: 2 })
  const value = {
    lang,
    setLang,
    t,
    money: (n) => `${nf.format(Math.abs(Number(n)) || 0)} ${t.currency}`,
    date: (iso) => new Date(iso).toLocaleDateString(t.locale, { day: 'numeric', month: 'short', year: 'numeric' }),
    err: (msg) => (errors[msg] || errors[matchError(msg)])?.[lang === 'ar' ? 1 : 0] || msg,
  }
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export const useLang = () => useContext(LangContext)

// Bouton pour passer d'une langue à l'autre
export function LangSwitch({ className = '' }) {
  const { lang, setLang } = useLang()
  return (
    <button type="button" className={`lang-switch ${className}`} lang={lang === 'ar' ? 'fr' : 'ar'}
            aria-label={lang === 'ar' ? 'Français' : 'العربية'}
            onClick={() => setLang(lang === 'ar' ? 'fr' : 'ar')}>
      <span className="lang-long">{lang === 'ar' ? 'Français' : 'العربية'}</span>
      <span className="lang-short" aria-hidden="true">{lang === 'ar' ? 'FR' : 'ع'}</span>
    </button>
  )
}
