import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import community from "@/assets/people-grid.jpg";
import { supabase } from "./supabase";
export { community };
export type Locale = "fr" | "ar" | "en";
export type UserCoordinates = { latitude: number; longitude: number };
export type LocationStatus = "pending" | "granted" | "denied" | "unavailable";
const words = {
  fr: {
    feed: "Accueil",
    videos: "Vidéos",
    map: "Autour de moi",
    messages: "Messages",
    profile: "Mon profil",
    following: "Abonnements",
    foryou: "Pour vous",
    nearby: "À proximité",
    search: "Rechercher sur C.C.NEWS",
    write: "Quoi de neuf, {name} ?",
    firstName: "Prénom",
    middleName: "Deuxième prénom",
    lastName: "Nom de famille",
    publish: "Publier",
    create: "Créer une publication",
    photo: "Photo",
    video: "Vidéo",
    event: "Événement",
    location: "Lieu",
    expires: "Expiration",
    forever: "Sans expiration",
    day: "24 heures",
    week: "7 jours",
    comment: "Commenter",
    share: "Partager",
    like: "J’aime",
    follow: "Suivre",
    unfollow: "Abonné·e",
    comments: "Commentaires",
    reply: "Répondre",
    viewReplies: "Voir {count} réponses",
    hideReplies: "Masquer les réponses",
    send: "Envoyer",
    sending: "Envoi…",
    delivered: "Distribué",
    seen: "Vu",
    message: "Écrire un message",
    people: "Des voix à découvrir",
    events: "Ça se passe près de vous",
    all: "Tout voir",
    welcome: "Bienvenue sur C.C.NEWS",
    choose: "Vous êtes…",
    civilian: "Citoyen·ne",
    journalist: "Journaliste",
    civilhint: "Votre regard compte.",
    prohint: "Articles · études · reportages",
    maintenance: "L’espace journaliste arrive bientôt.",
    back: "Retour",
    login: "Se connecter",
    signup: "Créer un compte",
    google: "Continuer avec Google",
    apple: "Continuer avec Apple",
    email: "E-mail",
    phone: "Téléphone",
    password: "Mot de passe",
    name: "Nom complet",
    username: "Nom d’utilisateur",
    usernameChecking: "Vérification du nom…",
    usernameAvailable: "Nom disponible",
    usernameTaken: "Ce nom est déjà utilisé",
    usernameInvalid: "3 à 24 caractères : lettres, chiffres, point, tiret ou tiret bas.",
    usernameError: "Impossible de vérifier ce nom",
    preview: "Explorer l’aperçu",
    previewnotice: "Aperçu uniquement : aucune connexion réelle.",
    continue: "Continuer",
    justNow: "À l’instant",
    joinPromptTitle: "Rejoignez C.C.NEWS",
    joinPromptBody:
      "Créez un compte pour aimer, commenter, partager, enregistrer et envoyer des messages.",
    save: "Enregistrer",
    edit: "Modifier le profil",
    editPost: "Modifier la publication",
    saveChanges: "Enregistrer les modifications",
    postUpdated: "Publication mise à jour",
    followers: "Abonnés",
    posts: "Publications",
    saved: "Enregistrés",
    bio: "Bio",
    bioEmpty: "Quelques mots sur vous rendent votre profil plus accueillant.",
    bioEmptyOther: "Aucune bio pour le moment.",
    addBio: "Ajouter une bio",
    online: "En ligne",
    join: "Participer",
    joined: "Vous participez",
    newEvent: "Créer un événement",
    title: "Titre",
    when: "Date et heure",
    empty: "Rien ici pour le moment.",
    notifications: "Notifications",
    notificationReaction: "reacted to your post",
    notificationComment: "commented on your post",
    notificationFollow: "started following you",
    notificationEvent: "is going to your event",
    notificationMessage: "sent you a message",
    noNotifications: "You’re all caught up.",
    markAllRead: "Mark all as read",
    settings: "Réglages",
    settingsPrivacy: "Réglages et confidentialité",
    yourAccount: "Votre compte",
    toolsResources: "Outils et ressources",
    preferences: "Préférences",
    searchSettings: "Rechercher dans les réglages",
    noSettingsResults: "Aucun réglage trouvé.",
    settingsAccountDescription: "Vos informations personnelles et votre profil",
    settingsRoleDescription: "Choisissez votre façon de participer à C.C.NEWS",
    settingsToolsDescription: "Gérez la langue et les outils de votre expérience.",
    settingsLanguageDescription: "Choisissez la langue de C.C.NEWS",
    settingsPreferencesDescription: "Personnalisez votre expérience sur C.C.NEWS.",
    settingsAppearanceDescription: "Choisissez un thème clair ou sombre",
    settingsSoundDescription: "Activer ou désactiver les sons de l’interface",
    appearance: "Apparence",
    light: "Clair",
    dark: "Sombre",
    sound: "Sons",
    role: "Changer de profil",
    copied: "Lien copié",
    shared: "Partagé sur votre profil",
    delete: "Supprimer",
    deleteConversation: "Supprimer la conversation",
    block: "Bloquer",
    unblock: "Débloquer",
    blockedNotice: "Cette conversation est bloquée.",
    selectConversation: "Choisissez une conversation pour afficher les messages.",
    more: "Plus d’options",
    language: "Langue",
    reactions: "Réactions",
    addTag: "Ajouter un tag",
    tagPlaceholder: "Ajouter un sujet…",
    removeTag: "Supprimer le tag",
    showingTag: "Publications avec #{tag}",
    clearTagFilter: "Effacer le filtre",
    duration: "Durée",
    emoji: "Emoji",
    bold: "Gras",
    italic: "Italique",
    list: "Liste",
    quote: "Citation",
    postplaceholder: "Partagez ce qui se passe…",
    commentplaceholder: "Écrire un commentaire…",
    replyplaceholder: "Écrire une réponse…",
    showPostText: "Voir plus",
    hidePostText: "Voir moins",
    latest: "Plus récents",
    popular: "Populaires",
    close: "Fermer",
    demo: "Aperçu",
    mutual: "abonnés en commun",
    eventpreview: "Événement de démonstration",
    expired: "Expiré",
    details: "Détails",
    selectLocation: "Choisir un lieu",
    mapPreview: "Carte temporairement indisponible",
    upload: "Ajouter un média",
    cancel: "Annuler",
    start: "Début",
    end: "Fin",
    chooseDate: "Choisir une date",
    time: "Heure",
    dailyInfo: "Météo et prières",
    localTime: "Heure locale",
    nextPrayer: "Prochaine prière",
    prayerTimes: "Horaires des prières",
    locationBlocked: "Autorisez la position pour afficher la météo et les horaires de prière.",
    retryLocation: "Réessayer",
    prayerUnavailable: "Horaires indisponibles",
    weatherUnavailable: "Météo indisponible",
    loading: "Chargement…",
    hoursShort: "h",
    minutesShort: "min",
    weatherClear: "Ensoleillé",
    weatherCloudy: "Nuageux",
    weatherFog: "Brouillard",
    weatherRain: "Pluie",
    weatherSnow: "Neige",
    weatherStorm: "Orage",
    prayerFajr: "Sobh",
    prayerDhuhr: "Dohr",
    prayerAsr: "Asr",
    prayerMaghrib: "Maghreb",
    prayerIsha: "Icha",
    aboutUs: "À propos de nous",
    contactUs: "Nous contacter",
    authorsPublishers: "Auteurs et éditeurs",
    privacyPolicy: "Politique de confidentialité",
    terms: "Conditions d'utilisation",
    aboutContact: "À propos et contact",
    website: "Site web",
    aboutMission: "Plateforme d'actualités communautaire",
    publicProfile: "Profil",
    updatedAt: "Mis à jour",
    publishedBy: "Source",
    publishedOn: "Publié le",
    authorsTitle: "Auteurs et éditeurs",
    authorsSubtitle: "Contributeurs de C.C.NEWS",
    viewProfile: "Voir le profil",
    contactEmailLabel: "E-mail",
    contactPhoneLabel: "Téléphone",
    contactFormTitle: "Envoyer un message",
    contactFormName: "Votre nom",
    contactFormMessage: "Votre message",
    contactFormSend: "Envoyer",
    contactFormSent: "Message envoyé !",    aboutOwner: "Propriétaire et éditeur",
    aboutContent: "C.C.NEWS est une plateforme d'actualités communautaire qui connecte les citoyens algériens et met en valeur les voix locales, les événements et les histoires de terrain.",
    aboutSourcing: "Le contenu est publié par des contributeurs enregistrés, des journalistes et des reporters citoyens. Tout le contenu est modéré par notre équipe éditoriale.",
    aboutCorrections: "Pour signaler une erreur ou demander une correction, contactez notre rédaction à",
    contactTitle: "Coordonnées directes",
  },
  en: {
    feed: "News feed",
    videos: "Videos",
    map: "Around me",
    messages: "Messages",
    profile: "My profile",
    following: "Following",
    foryou: "For you",
    nearby: "Nearby",
    search: "Search C.C.NEWS",
    write: "What’s happening, {name}?",
    firstName: "First name",
    middleName: "Middle name",
    lastName: "Last name",
    publish: "Publish",
    create: "Create a post",
    photo: "Photo",
    video: "Video",
    event: "Event",
    location: "Location",
    expires: "Expires",
    forever: "Never",
    day: "24 hours",
    week: "7 days",
    comment: "Comment",
    share: "Share",
    like: "Like",
    follow: "Follow",
    unfollow: "Following",
    comments: "Comments",
    reply: "Reply",
    viewReplies: "View {count} replies",
    hideReplies: "Hide replies",
    send: "Send",
    sending: "Sending…",
    delivered: "Delivered",
    seen: "Seen",
    message: "Write a message",
    people: "Voices to discover",
    events: "Happening near you",
    all: "View all",
    welcome: "Welcome to C.C.NEWS",
    choose: "You are…",
    civilian: "Citizen",
    journalist: "Journalist",
    civilhint: "Your perspective matters.",
    prohint: "Articles · studies · reports",
    maintenance: "The journalist space is coming soon.",
    back: "Back",
    login: "Sign in",
    signup: "Create an account",
    google: "Continue with Google",
    apple: "Continue with Apple",
    email: "Email",
    phone: "Phone",
    password: "Password",
    name: "Full name",
    username: "Username",
    usernameChecking: "Checking username…",
    usernameAvailable: "Username available",
    usernameTaken: "This username is already taken",
    usernameInvalid: "3–24 characters: letters, numbers, dot, hyphen, or underscore.",
    usernameError: "Could not check this username",
    preview: "Explore preview",
    previewnotice: "Preview only: no real sign-in.",
    continue: "Continue",
    justNow: "Just now",
    joinPromptTitle: "Join C.C.NEWS",
    joinPromptBody: "Create an account to like, comment, share, save posts, and send messages.",
    save: "Save",
    edit: "Edit profile",
    editPost: "Edit post",
    saveChanges: "Save changes",
    postUpdated: "Post updated",
    followers: "Followers",
    posts: "Posts",
    saved: "Saved",
    bio: "Bio",
    bioEmpty: "A few words about you make your profile feel more personal.",
    bioEmptyOther: "No bio yet.",
    addBio: "Add bio",
    online: "Online",
    join: "Interested",
    joined: "Interested",
    newEvent: "Create an event",
    title: "Title",
    when: "Date and time",
    empty: "Nothing here yet.",
    notifications: "Notifications",
    notificationReaction: "a réagi à votre publication",
    notificationComment: "a commenté votre publication",
    notificationFollow: "vous suit maintenant",
    notificationEvent: "participe à votre événement",
    notificationMessage: "vous a envoyé un message",
    noNotifications: "Vous êtes à jour.",
    markAllRead: "Tout marquer comme lu",
    settings: "Settings",
    settingsPrivacy: "Settings & privacy",
    yourAccount: "Your account",
    toolsResources: "Tools and resources",
    preferences: "Preferences",
    searchSettings: "Search settings",
    noSettingsResults: "No settings found.",
    settingsAccountDescription: "Your personal details and profile information",
    settingsRoleDescription: "Choose how you participate in C.C.NEWS",
    settingsToolsDescription: "Manage the language and tools for your experience.",
    settingsLanguageDescription: "Choose the language used across C.C.NEWS",
    settingsPreferencesDescription: "Customize your experience on C.C.NEWS.",
    settingsAppearanceDescription: "Choose a light or dark appearance",
    settingsSoundDescription: "Turn interface sounds on or off",
    appearance: "Appearance",
    light: "Light",
    dark: "Dark",
    sound: "Sounds",
    role: "Switch role",
    copied: "Link copied",
    shared: "Shared to your profile",
    delete: "Delete",
    deleteConversation: "Delete conversation",
    block: "Block",
    unblock: "Unblock",
    blockedNotice: "This conversation is blocked.",
    selectConversation: "Choose a conversation to view its messages.",
    more: "More options",
    language: "Language",
    reactions: "Reactions",
    addTag: "Add tags",
    tagPlaceholder: "Add a topic…",
    removeTag: "Remove tag",
    showingTag: "Posts tagged #{tag}",
    clearTagFilter: "Clear filter",
    duration: "Duration",
    emoji: "Emoji",
    bold: "Bold",
    italic: "Italic",
    list: "List",
    quote: "Quote",
    postplaceholder: "Share what’s happening…",
    commentplaceholder: "Write a comment…",
    replyplaceholder: "Write a reply…",
    showPostText: "See more",
    hidePostText: "See less",
    latest: "Latest",
    popular: "Popular",
    close: "Close",
    demo: "Preview",
    mutual: "mutual followers",
    eventpreview: "Sample event",
    expired: "Expired",
    details: "Details",
    selectLocation: "Choose a place",
    mapPreview: "Map temporarily unavailable",
    upload: "Add media",
    cancel: "Cancel",
    start: "Starts",
    end: "Ends",
    chooseDate: "Choose a date",
    time: "Time",
    dailyInfo: "Weather and prayer times",
    localTime: "Local time",
    nextPrayer: "Next prayer",
    prayerTimes: "Prayer times",
    locationBlocked: "Allow location access to see local weather and prayer times.",
    retryLocation: "Try again",
    prayerUnavailable: "Prayer times unavailable",
    weatherUnavailable: "Weather unavailable",
    loading: "Loading…",
    hoursShort: "h",
    minutesShort: "min",
    weatherClear: "Clear",
    weatherCloudy: "Cloudy",
    weatherFog: "Fog",
    weatherRain: "Rain",
    weatherSnow: "Snow",
    weatherStorm: "Storm",
    prayerFajr: "Fajr",
    prayerDhuhr: "Dhuhr",
    prayerAsr: "Asr",
    prayerMaghrib: "Maghrib",
    prayerIsha: "Isha",
    aboutUs: "About Us",
    contactUs: "Contact Us",
    authorsPublishers: "Authors & Publishers",
    privacyPolicy: "Privacy Policy",
    terms: "Terms of Use",
    aboutContact: "About & Contact",
    website: "Website",
    aboutMission: "Community news platform",
    publicProfile: "Profile",
    updatedAt: "Updated",
    publishedBy: "Source",
    publishedOn: "Published on",
    authorsTitle: "Authors & Publishers",
    authorsSubtitle: "C.C.NEWS contributors",
    viewProfile: "View profile",
    contactEmailLabel: "Email",
    contactPhoneLabel: "Phone",
    contactFormTitle: "Send a message",
    contactFormName: "Your name",
    contactFormMessage: "Your message",
    contactFormSend: "Send",
    contactFormSent: "Message sent!",    aboutOwner: "Owner & Publisher",
    aboutContent: "C.C.NEWS is a community-first news platform connecting Algerian citizens and amplifying local voices, events, and ground-level stories.",
    aboutSourcing: "Content is published by registered contributors, journalists, and citizen reporters. All content is moderated by our editorial team.",
    aboutCorrections: "To report an error or request a correction, contact our editorial team at",
    contactTitle: "Direct contact details",
  },
  ar: {
    feed: "آخر الأخبار",
    videos: "فيديوهات",
    map: "بالقرب مني",
    messages: "الرسائل",
    profile: "ملفي الشخصي",
    following: "أتابعهم",
    foryou: "لك",
    nearby: "بالقرب منك",
    search: "ابحث في نوى",
    write: "ما الجديد يا {name}؟",
    firstName: "الاسم الأول",
    middleName: "الاسم الأوسط",
    lastName: "اسم العائلة",
    publish: "نشر",
    create: "إنشاء منشور",
    photo: "صورة",
    video: "فيديو",
    event: "فعالية",
    location: "المكان",
    expires: "انتهاء النشر",
    forever: "بدون انتهاء",
    day: "24 ساعة",
    week: "7 أيام",
    comment: "تعليق",
    share: "مشاركة",
    like: "إعجاب",
    follow: "متابعة",
    unfollow: "متابَع",
    comments: "التعليقات",
    reply: "رد",
    viewReplies: "عرض {count} من الردود",
    hideReplies: "إخفاء الردود",
    send: "إرسال",
    sending: "جارٍ الإرسال…",
    delivered: "تم التسليم",
    seen: "تمت المشاهدة",
    message: "اكتب رسالة",
    people: "أصوات تستحق المتابعة",
    events: "فعاليات بالقرب منك",
    all: "عرض الكل",
    welcome: "مرحباً بك في نوى",
    choose: "أنت…",
    civilian: "مواطن",
    journalist: "صحفي",
    civilhint: "وجهة نظرك مهمة.",
    prohint: "مقالات · دراسات · تقارير",
    maintenance: "مساحة الصحفيين قيد الصيانة حالياً.",
    back: "رجوع",
    login: "تسجيل الدخول",
    signup: "إنشاء حساب",
    username: "اسم المستخدم",
    usernameChecking: "جارٍ التحقق من اسم المستخدم…",
    usernameAvailable: "اسم المستخدم متاح",
    usernameTaken: "اسم المستخدم مستخدم بالفعل",
    usernameInvalid: "من 3 إلى 24 حرفاً: أحرف لاتينية أو أرقام أو نقطة أو شرطة.",
    usernameError: "تعذر التحقق من اسم المستخدم",
    preview: "استكشاف المعاينة",
    previewnotice: "معاينة فقط: لا يتم تسجيل الدخول فعلياً.",
    continue: "متابعة",
    justNow: "الآن",
    joinPromptTitle: "انضم إلى C.C.NEWS",
    joinPromptBody: "أنشئ حساباً للإعجاب والتعليق والمشاركة والحفظ وإرسال الرسائل.",
    save: "حفظ",
    edit: "تعديل الملف",
    editPost: "تعديل المنشور",
    saveChanges: "حفظ التغييرات",
    postUpdated: "تم تحديث المنشور",
    followers: "المتابعون",
    posts: "المنشورات",
    saved: "المحفوظات",
    bio: "نبذة",
    bioEmpty: "أضف كلمات بسيطة لتعرّف الآخرين بك.",
    bioEmptyOther: "لا توجد نبذة بعد.",
    addBio: "إضافة نبذة",
    online: "متصل",
    join: "مهتم",
    joined: "أنت مهتم",
    newEvent: "إنشاء فعالية",
    title: "العنوان",
    when: "التاريخ والوقت",
    empty: "لا يوجد شيء هنا بعد.",
    notifications: "الإشعارات",
    notificationReaction: "تفاعل مع منشورك",
    notificationComment: "علّق على منشورك",
    notificationFollow: "بدأ بمتابعتك",
    notificationEvent: "سيحضر فعاليتك",
    notificationMessage: "أرسل إليك رسالة",
    noNotifications: "أنت على اطلاع بكل جديد.",
    markAllRead: "تحديد الكل كمقروء",
    settings: "الإعدادات",
    settingsPrivacy: "الإعدادات والخصوصية",
    yourAccount: "حسابك",
    toolsResources: "الأدوات والموارد",
    preferences: "التفضيلات",
    searchSettings: "البحث في الإعدادات",
    noSettingsResults: "لم يتم العثور على إعدادات.",
    settingsAccountDescription: "بياناتك الشخصية ومعلومات ملفك الشخصي",
    settingsRoleDescription: "اختر طريقة مشاركتك في C.C.NEWS",
    settingsToolsDescription: "إدارة اللغة والأدوات في تجربتك.",
    settingsLanguageDescription: "اختر اللغة المستخدمة في C.C.NEWS",
    settingsPreferencesDescription: "خصص تجربتك على C.C.NEWS.",
    settingsAppearanceDescription: "اختر المظهر الفاتح أو الداكن",
    settingsSoundDescription: "تشغيل أصوات الواجهة أو إيقافها",
    appearance: "المظهر",
    light: "فاتح",
    dark: "داكن",
    sound: "الأصوات",
    role: "تغيير نوع الحساب",
    copied: "تم نسخ الرابط",
    shared: "تمت المشاركة في ملفك",
    delete: "حذف",
    deleteConversation: "حذف المحادثة",
    block: "حظر",
    unblock: "إلغاء الحظر",
    blockedNotice: "تم حظر هذه المحادثة.",
    selectConversation: "اختر محادثة لعرض الرسائل.",
    more: "خيارات إضافية",
    language: "اللغة",
    reactions: "التفاعلات",
    addTag: "إضافة وسوم",
    tagPlaceholder: "أضف موضوعاً…",
    removeTag: "حذف الوسم",
    showingTag: "منشورات بوسم #{tag}",
    clearTagFilter: "مسح التصفية",
    duration: "المدة",
    emoji: "رمز تعبيري",
    bold: "عريض",
    italic: "مائل",
    list: "قائمة",
    quote: "اقتباس",
    postplaceholder: "شارك ما يحدث…",
    commentplaceholder: "اكتب تعليقاً…",
    replyplaceholder: "اكتب رداً…",
    showPostText: "عرض المزيد",
    hidePostText: "عرض أقل",
    latest: "الأحدث",
    popular: "الأكثر تفاعلاً",
    close: "إغلاق",
    demo: "معاينة",
    mutual: "متابعون مشتركون",
    eventpreview: "فعالية تجريبية",
    expired: "انتهى",
    details: "التفاصيل",
    selectLocation: "اختر مكاناً",
    mapPreview: "الخريطة غير متاحة مؤقتًا",
    upload: "إضافة وسائط",
    cancel: "إلغاء",
    start: "البداية",
    end: "النهاية",
    chooseDate: "اختر تاريخاً",
    time: "الوقت",
    dailyInfo: "الطقس ومواقيت الصلاة",
    localTime: "التوقيت المحلي",
    nextPrayer: "الصلاة القادمة",
    prayerTimes: "مواقيت الصلاة",
    locationBlocked: "فعّل إذن الموقع لعرض الطقس ومواقيت الصلاة.",
    retryLocation: "إعادة المحاولة",
    prayerUnavailable: "مواقيت الصلاة غير متاحة",
    weatherUnavailable: "الطقس غير متاح",
    loading: "جارٍ التحميل…",
    hoursShort: "س",
    minutesShort: "د",
    weatherClear: "صافٍ",
    weatherCloudy: "غائم",
    weatherFog: "ضباب",
    weatherRain: "ممطر",
    weatherSnow: "ثلوج",
    weatherStorm: "عواصف",
    prayerFajr: "الفجر",
    prayerDhuhr: "الظهر",
    prayerAsr: "العصر",
    prayerMaghrib: "المغرب",
    prayerIsha: "العشاء",
    aboutUs: "من نحن",
    contactUs: "اتصل بنا",
    authorsPublishers: "المؤلفون والناشرون",
    privacyPolicy: "سياسة الخصوصية",
    terms: "شروط الاستخدام",
    aboutContact: "حول التطبيق والتواصل",
    website: "الموقع الإلكتروني",
    aboutMission: "منصة أخبار مجتمعية",
    publicProfile: "الملف الشخصي",
    updatedAt: "تم التحديث",
    publishedBy: "المصدر",
    publishedOn: "نُشر في",
    authorsTitle: "المؤلفون والناشرون",
    authorsSubtitle: "مساهمو C.C.NEWS",
    viewProfile: "عرض الملف",
    contactEmailLabel: "البريد الإلكتروني",
    contactPhoneLabel: "الهاتف",
    contactFormTitle: "أرسل رسالة",
    contactFormName: "اسمك",
    contactFormMessage: "رسالتك",
    contactFormSend: "إرسال",
    contactFormSent: "تم إرسال الرسالة!",    aboutOwner: "المالك والناشر",
    aboutContent: "C.C.NEWS منصة أخبار مجتمعية تربط المواطنين الجزائريين وتبرز الأصوات المحلية والأحداث والقصص الميدانية.",
    aboutSourcing: "يتم نشر المحتوى من قِبل مساهمين مسجلين وصحفيين ومراسلين مواطنين. يخضع جميع المحتوى للمراجعة من قبل فريق التحرير.",
    aboutCorrections: "للإبلاغ عن خطأ أو طلب تصحيح، اتصل بفريق التحرير لدينا على",
    contactTitle: "معلومات الاتصال المباشر",
  },
};
export type Word = keyof typeof words.fr;
const POST_SELECT =
  "*,author:news_profiles!news_posts_author_id_fkey(*),comments:news_comments(id,post_id,author_id,parent_comment_id,body,created_at,author:news_profiles!news_comments_author_id_fkey(name,avatar_url),reactions:news_comment_reactions(user_id,emoji)),reactions:news_reactions(user_id,emoji),saves:news_saves(user_id)";
const POST_PAGE_SIZE = 20;
export type Person = {
  id: string;
  name: string;
  firstName?: string;
  middleName?: string;
  lastName?: string;
  handle: string;
  avatar: number;
  bio: string;
  city: string;
  followers: number;
  photo?: string | undefined;
  banner?: string | undefined;
};
export type Post = {
  id: string;
  person: string;
  text: string;
  tags?: string[];
  image?: string;
  images?: string[];
  video?: string;
  location?: string;
  likes: number;
  views: number;
  comments: NewsComment[];
  liked?: string;
  reactionSummary?: string[];
  saved?: boolean;
  shared?: boolean;
  expires?: number;
  created: number;
  publishedAt?: string;
  updatedAt?: string;
  sourceName?: string;
  sourceUrl?: string;
};
export type NewsComment = {
  id?: string;
  authorId?: string;
  createdAt?: string;
  name: string;
  text: string;
  photo?: string;
  reactions?: { userId: string; emoji: string }[];
  replies?: NewsComment[];
};
export type NewsEvent = {
  id: string;
  title: string;
  location: string;
  image: string;
  x: number;
  y: number;
  date: string;
  category: string;
  latitude?: number;
  longitude?: number;
  author?: string;
  joined?: boolean;
  end?: number;
};
export type NewsNotification = {
  id: string;
  actorId: string;
  actorName: string;
  kind: "reaction" | "comment" | "follow" | "event" | "message";
  entityId: string;
  createdAt: string;
  read: boolean;
};
type Message = {
  id: string;
  person: string;
  text: string;
  mine: boolean;
  createdAt: string;
  readAt: string | null;
  status?: "sending" | "delivered" | "seen";
};
type ConversationPreference = { personId: string; blocked: boolean; hiddenAt: string | null };
type ProfileRow = {
  id: string;
  name: string;
  first_name: string | null;
  middle_name: string | null;
  last_name: string | null;
  handle: string;
  bio: string | null;
  city: string | null;
  avatar_url: string | null;
  banner_url: string | null;
};
type PostRow = {
  id: string;
  author_id: string;
  body: string;
  tags?: string[];
  media_url: string | null;
  media_urls?: string[] | null;
  media_type: "image" | "video" | null;
  location: string | null;
  created_at: string;
  expires_at: string | null;
  source_name: string | null;
  source_url: string | null;
  published_at: string | null;
  updated_at: string | null;
  author: ProfileRow | null;
  comments: {
    id: string;
    post_id: string;
    author_id: string;
    parent_comment_id: string | null;
    body: string;
    created_at: string;
    author: { name: string; avatar_url: string | null } | null;
    reactions: { user_id: string; emoji: string }[];
  }[];
  reactions: { user_id: string; emoji: string }[];
  saves: { user_id: string }[];
};
type EventRow = {
  id: string;
  author_id: string;
  title: string;
  location: string;
  latitude: number;
  longitude: number;
  category: string;
  image_url: string | null;
  starts_at: string;
  ends_at: string | null;
  attendees: { user_id: string }[];
};
function mapPostRows(rows: PostRow[], userId: string): Post[] {
  return rows.map((post) => {
    const reaction = post.reactions.find((item) => item.user_id === userId);
    const reactionCounts = new Map<string, number>();
    post.reactions.forEach(({ emoji }) => {
      reactionCounts.set(emoji, (reactionCounts.get(emoji) ?? 0) + 1);
    });
    const reactionSummary = [...reactionCounts.entries()]
      .sort((first, second) => second[1] - first[1])
      .slice(0, 3)
      .map(([emoji]) => emoji);
    const comments: NewsComment[] = post.comments
      .filter((comment) => !comment.parent_comment_id)
      .map((comment) => ({
        id: comment.id,
        authorId: comment.author_id,
        createdAt: comment.created_at,
        name: comment.author?.name ?? "Citizen",
        text: comment.body,
        ...(comment.author?.avatar_url ? { photo: comment.author.avatar_url } : {}),
        reactions: comment.reactions.map(({ user_id, emoji }) => ({ userId: user_id, emoji })),
        replies: [],
      }));
    const commentsById = new Map(comments.map((comment) => [comment.id, comment]));
    post.comments
      .filter((comment) => comment.parent_comment_id)
      .forEach((comment) => {
        const parentId = comment.parent_comment_id;
        if (!parentId) return;
        const parent = commentsById.get(parentId);
        parent?.replies?.push({
          id: comment.id,
          authorId: comment.author_id,
          createdAt: comment.created_at,
          name: comment.author?.name ?? "Citizen",
          text: comment.body,
          ...(comment.author?.avatar_url ? { photo: comment.author.avatar_url } : {}),
          reactions: comment.reactions.map(({ user_id, emoji }) => ({ userId: user_id, emoji })),
          replies: [],
        });
      });
    return {
      id: post.id,
      person: post.author_id,
      text: post.body,
      ...(post.tags?.length ? { tags: post.tags } : {}),
      ...(post.media_url && post.media_type === "image" ? { image: post.media_url } : {}),
      ...(post.media_type === "image" && post.media_urls?.length
        ? { images: post.media_urls }
        : {}),
      ...(post.media_url && post.media_type === "video" ? { video: post.media_url } : {}),
      ...(post.location ? { location: post.location } : {}),
      likes: post.reactions.length,
      reactionSummary,
      views: 0,
      comments,
      ...(reaction ? { liked: reaction.emoji } : {}),
      saved: post.saves.some((save) => save.user_id === userId),
      ...(post.expires_at ? { expires: Date.parse(post.expires_at) } : {}),
      created: Math.max(0, Math.floor((Date.now() - Date.parse(post.created_at)) / 3600000)),
      publishedAt: post.published_at ?? post.created_at,
      ...(post.updated_at && post.updated_at !== post.created_at ? { updatedAt: post.updated_at } : {}),
      ...(post.source_name ? { sourceName: post.source_name } : {}),
      ...(post.source_url ? { sourceUrl: post.source_url } : {}),
    };
  });
}
type State = {
  locale: Locale;
  setLocale: (l: Locale) => void;
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
  t: (w: Word) => string;
  stage: "role" | "login" | "signup" | "journalist" | "feed";
  setStage: (s: "role" | "login" | "signup" | "journalist" | "feed") => void;
  authPromptOpen: boolean;
  setAuthPromptOpen: (open: boolean) => void;
  authReady: boolean;
  setAuthReady: (ready: boolean) => void;
  notifications: NewsNotification[];
  markNotificationRead: (id: string) => Promise<void>;
  markAllNotificationsRead: () => Promise<void>;
  posts: Post[];
  postsLoading: boolean;
  feedRefreshing: boolean;
  setFeedRefreshing: (refreshing: boolean) => void;
  postsLoadingMore: boolean;
  hasMorePosts: boolean;
  loadMorePosts: () => Promise<void>;
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
  events: NewsEvent[];
  setEvents: React.Dispatch<React.SetStateAction<NewsEvent[]>>;
  people: Person[];
  refresh: () => Promise<void>;
  following: string[];
  follows: { followerId: string; followedId: string }[];
  toggleFollow: (id: string) => Promise<void>;
  me: Person;
  setMe: React.Dispatch<React.SetStateAction<Person>>;
  messages: Message[];
  conversationPreferences: ConversationPreference[];
  send: (p: string, text: string) => Promise<void>;
  markConversationRead: (personId: string) => Promise<void>;
  deleteConversation: (personId: string) => Promise<void>;
  setConversationBlocked: (personId: string, blocked: boolean) => Promise<void>;
  notice: string;
  notify: (s: string) => void;
  composer: boolean;
  setComposer: (b: boolean) => void;
  coordinates: UserCoordinates | null;
  locationStatus: LocationStatus;
  grantLocation: () => Promise<UserCoordinates>;
  requestLocation: () => void;
};
const Ctx = createContext<State | null>(null);
export function NewsProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("fr");
  const [localeReady, setLocaleReady] = useState(false);
  const [theme, setTheme] = useState<State["theme"]>("light");
  const [stage, setStage] = useState<State["stage"]>("feed");
  const [authPromptOpen, setAuthPromptOpen] = useState(false);
  const [authReady, setAuthReady] = useState(!supabase);
  const [posts, setPosts] = useState<Post[]>([]);
  const [postsLoading, setPostsLoading] = useState(Boolean(supabase));
  const [feedRefreshing, setFeedRefreshing] = useState(false);
  const [postsLoadingMore, setPostsLoadingMore] = useState(false);
  const [hasMorePosts, setHasMorePosts] = useState(Boolean(supabase));
  const postCursorRef = useRef<{ createdAt: string; id: string } | null>(null);
  const loadedPostCountRef = useRef(0);
  const loadingMorePostsRef = useRef(false);
  const [following, setFollowing] = useState<string[]>([]);
  const [follows, setFollows] = useState<{ followerId: string; followedId: string }[]>([]);
  const [people, setPeople] = useState<Person[]>([]);
  const [me, setMe] = useState<Person>({
    id: "",
    name: "",
    handle: "",
    avatar: 0,
    bio: "",
    city: "",
    followers: 0,
  });
  const [composer, setComposerState] = useState(false);
  const setComposer = (open: boolean) => {
    if (open && !me.id) {
      setAuthPromptOpen(true);
      return;
    }
    setComposerState(open);
  };
  const [notice, setNotice] = useState("");
  const [events, setEvents] = useState<NewsEvent[]>([]);
  const [notifications, setNotifications] = useState<NewsNotification[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [conversationPreferences, setConversationPreferences] = useState<ConversationPreference[]>(
    [],
  );
  const [coordinates, setCoordinates] = useState<UserCoordinates | null>(null);
  const [locationStatus, setLocationStatus] = useState<LocationStatus>("unavailable");
  const updateLocation = useCallback(({ coords: position }: GeolocationPosition) => {
    setCoordinates((current) => {
      if (
        current &&
        Math.hypot(
          position.latitude - current.latitude,
          (position.longitude - current.longitude) * Math.cos((position.latitude * Math.PI) / 180),
        ) < 0.0003
      ) {
        return current;
      }
      return { latitude: position.latitude, longitude: position.longitude };
    });
    setLocationStatus("granted");
    try {
      window.localStorage.setItem("ccnews.location-granted", "true");
    } catch {
      // The current session still has access to the coordinates.
    }
  }, []);
  const handleLocationError = useCallback((error: GeolocationPositionError) => {
    setLocationStatus(error.code === 1 ? "denied" : "unavailable");
    try {
      window.localStorage.removeItem("ccnews.location-granted");
    } catch {
      // Location status remains accurate for the current session.
    }
  }, []);
  const grantLocation = useCallback(
    () =>
      new Promise<UserCoordinates>((resolve, reject) => {
        if (!navigator.geolocation) {
          setLocationStatus("unavailable");
          reject(new Error("Geolocation is not available in this browser."));
          return;
        }
        setLocationStatus("pending");
        navigator.geolocation.getCurrentPosition(
          (position) => {
            updateLocation(position);
            resolve({ latitude: position.coords.latitude, longitude: position.coords.longitude });
          },
          (error) => {
            handleLocationError(error);
            reject(error);
          },
          { enableHighAccuracy: true, timeout: 15_000, maximumAge: 300_000 },
        );
      }),
    [handleLocationError, updateLocation],
  );
  const requestLocation = useCallback(() => {
    void grantLocation().catch(() => {});
  }, [grantLocation]);
  useEffect(() => {
    if (!navigator.geolocation) {
      setLocationStatus("unavailable");
      return;
    }
    let previouslyGranted = false;
    try {
      previouslyGranted = window.localStorage.getItem("ccnews.location-granted") === "true";
    } catch {
      previouslyGranted = false;
    }
    if (!previouslyGranted) {
      setLocationStatus("unavailable");
      return;
    }
    const options: PositionOptions = {
      enableHighAccuracy: true,
      timeout: 15_000,
      maximumAge: 300_000,
    };
    requestLocation();
    const watch = navigator.geolocation.watchPosition(updateLocation, handleLocationError, options);
    return () => navigator.geolocation.clearWatch(watch);
  }, [handleLocationError, requestLocation, updateLocation]);
  const refresh = useCallback(async () => {
    if (!supabase) {
      setPostsLoading(false);
      setHasMorePosts(false);
      return;
    }
    setPostsLoading(true);
    const authResponse = await supabase.auth.getUser().catch((error: unknown) => {
      setNotice(error instanceof Error ? error.message : String(error));
      setPostsLoading(false);
      return null;
    });
    if (!authResponse) return;
    const { data: auth } = authResponse;
    const userId = auth.user?.id;
    if (!userId) {
      const publicResults = await Promise.all([
        supabase
          .from("news_profiles")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(50),
        supabase
          .from("news_posts")
          .select(POST_SELECT)
          .order("created_at", { ascending: false })
          .order("id", { ascending: false })
          .limit(Math.max(POST_PAGE_SIZE, loadedPostCountRef.current)),
        supabase
          .from("news_events")
          .select("*,attendees:news_event_attendees(user_id)")
          .order("starts_at", { ascending: true }),
        supabase.from("news_follows").select("follower_id,followed_id"),
      ]).catch((error: unknown) => {
        setNotice(error instanceof Error ? error.message : String(error));
        setPostsLoading(false);
        return null;
      });
      if (!publicResults) return;
      const [profileResult, postResult, eventResult, followResult] = publicResults;
      const queryError = publicResults.find((result) => result.error)?.error;
      if (queryError) {
        setNotice(queryError.message);
        setPostsLoading(false);
        return;
      }
      const profiles = (profileResult.data ?? []) as unknown as ProfileRow[];
      const followRows = (followResult.data ?? []) as {
        follower_id: string;
        followed_id: string;
      }[];
      const followerCounts = new Map<string, number>();
      followRows.forEach(({ followed_id }) => {
        followerCounts.set(followed_id, (followerCounts.get(followed_id) ?? 0) + 1);
      });
      setMe({ id: "", name: "", handle: "", avatar: 0, bio: "", city: "", followers: 0 });
      setPeople(
        profiles.map((profile, index) => ({
          id: profile.id,
          name: profile.name,
          handle: profile.handle,
          avatar: (index + 1) % 4,
          bio: profile.bio ?? "",
          city: profile.city ?? "",
          followers: followerCounts.get(profile.id) ?? 0,
          photo: profile.avatar_url ?? undefined,
          banner: profile.banner_url ?? undefined,
        })),
      );
      const rows = (postResult.data ?? []) as unknown as PostRow[];
      setPosts(mapPostRows(rows, ""));
      if (!postCursorRef.current) {
        const lastRow = rows.at(-1);
        if (lastRow) {
          postCursorRef.current = { createdAt: lastRow.created_at, id: lastRow.id };
          loadedPostCountRef.current = rows.length;
        }
        setHasMorePosts(rows.length === POST_PAGE_SIZE);
      }
      const eventRows = (eventResult.data ?? []) as unknown as EventRow[];
      setEvents(
        eventRows.map((event) => ({
          id: event.id,
          author: event.author_id,
          title: event.title,
          location: event.location,
          image: event.image_url ?? community,
          x: 50,
          y: 50,
          date: event.starts_at,
          category: event.category,
          latitude: event.latitude,
          longitude: event.longitude,
          joined: false,
          ...(event.ends_at ? { end: Date.parse(event.ends_at) } : {}),
        })),
      );
      setFollowing([]);
      setFollows(
        followRows.map((row) => ({ followerId: row.follower_id, followedId: row.followed_id })),
      );
      setPostsLoading(false);
      return;
    }
    const queryResults = await Promise.all([
      supabase
        .from("news_profiles")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(50),
      supabase
        .from("news_posts")
        .select(POST_SELECT)
        .order("created_at", { ascending: false })
        .order("id", { ascending: false })
        .limit(Math.max(POST_PAGE_SIZE, loadedPostCountRef.current)),
      supabase
        .from("news_events")
        .select("*,attendees:news_event_attendees(user_id)")
        .order("starts_at", { ascending: true }),
      supabase.from("news_follows").select("follower_id,followed_id"),
      supabase
        .from("news_messages")
        .select("id,sender_id,recipient_id,body,created_at,read_at")
        .or(`sender_id.eq.${userId},recipient_id.eq.${userId}`)
        .order("created_at", { ascending: false })
        .limit(500),
      supabase
        .from("news_conversation_preferences")
        .select("person_id,blocked,hidden_at")
        .eq("user_id", userId),
      supabase
        .from("news_notifications")
        .select(
          "id,actor_id,kind,entity_id,created_at,read_at,actor:news_profiles!news_notifications_actor_id_fkey(name)",
        )
        .eq("recipient_id", userId)
        .order("created_at", { ascending: false })
        .limit(50),
    ]).catch((error: unknown) => {
      setNotice(error instanceof Error ? error.message : String(error));
      setPostsLoading(false);
      return null;
    });
    if (!queryResults) return;
    const [
      profileResult,
      postResult,
      eventResult,
      followResult,
      messageResult,
      conversationPreferenceResult,
      notificationResult,
    ] = queryResults;
    const queryError = [profileResult, postResult, eventResult, followResult, messageResult].find(
      (result) => result.error,
    )?.error;
    if (queryError) {
      setNotice(queryError.message);
      setPostsLoading(false);
      return;
    }
    const profiles = (profileResult.data ?? []) as unknown as ProfileRow[];
    let ownProfile = profiles.find((profile) => profile.id === userId);
    if (!ownProfile) {
      const { data: existingProfile, error: profileLookupError } = await supabase
        .from("news_profiles")
        .select("*")
        .eq("id", userId)
        .maybeSingle();
      if (profileLookupError) {
        setNotice(profileLookupError.message);
        setPostsLoading(false);
        return;
      }
      ownProfile = (existingProfile as unknown as ProfileRow | null) ?? undefined;
    }
    if (!ownProfile) {
      const metadata = auth.user.user_metadata;
      const metadataName = [metadata.full_name, metadata.name].find(
        (value): value is string => typeof value === "string" && Boolean(value.trim()),
      );
      const accountName = metadataName || auth.user.email?.split("@")[0] || "Citizen";
      const baseHandle =
        accountName
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-|-$/g, "") || "citizen";
      const handle = `${baseHandle}-${userId.replaceAll("-", "").slice(0, 6)}`;
      const { error: profileInsertError } = await supabase
        .from("news_profiles")
        .upsert(
          { id: userId, name: accountName, handle },
          { onConflict: "id", ignoreDuplicates: true },
        );
      if (profileInsertError) {
        setNotice(profileInsertError.message);
        setPostsLoading(false);
        return;
      }
      const { data: createdProfile, error: createdProfileError } = await supabase
        .from("news_profiles")
        .select("*")
        .eq("id", userId)
        .single();
      if (createdProfileError) {
        setNotice(createdProfileError.message);
        setPostsLoading(false);
        return;
      }
      ownProfile = createdProfile as unknown as ProfileRow;
    }
    if (!profiles.some((profile) => profile.id === userId)) profiles.push(ownProfile);
    const messageRows = (messageResult.data ?? []) as {
      sender_id: string;
      recipient_id: string;
    }[];
    const knownProfileIds = new Set(profiles.map((profile) => profile.id));
    const missingConversationPeople = [
      ...new Set(
        messageRows.map((message) =>
          message.sender_id === userId ? message.recipient_id : message.sender_id,
        ),
      ),
    ].filter((personId) => personId !== userId && !knownProfileIds.has(personId));
    if (missingConversationPeople.length) {
      const { data, error } = await supabase
        .from("news_profiles")
        .select("*")
        .in("id", missingConversationPeople);
      if (error) setNotice(error.message);
      else profiles.push(...((data ?? []) as unknown as ProfileRow[]));
    }
    const followRows = (followResult.data ?? []) as { follower_id: string; followed_id: string }[];
    const followerCounts = new Map<string, number>();
    followRows.forEach(({ followed_id }) => {
      followerCounts.set(followed_id, (followerCounts.get(followed_id) ?? 0) + 1);
    });
    const metadata = auth.user.user_metadata;
    const metadataName = [metadata.full_name, metadata.name].find(
      (value): value is string => typeof value === "string" && Boolean(value.trim()),
    );
    const accountName =
      ownProfile?.name?.trim() || metadataName || auth.user.email?.split("@")[0] || "Seif El Islam";
    const accountHandle =
      ownProfile?.handle?.trim() ||
      accountName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") ||
      "citizen";
    setMe({
      id: userId,
      name: accountName,
      firstName: ownProfile?.first_name?.trim() || undefined,
      middleName: ownProfile?.middle_name?.trim() || undefined,
      lastName: ownProfile?.last_name?.trim() || undefined,
      handle: accountHandle,
      avatar: 0,
      bio: ownProfile?.bio ?? "",
      city: ownProfile?.city ?? "",
      followers: followerCounts.get(userId) ?? 0,
      photo: ownProfile?.avatar_url ?? undefined,
      banner: ownProfile?.banner_url ?? undefined,
    });
    setPeople(
      profiles
        .filter((profile) => profile.id !== userId)
        .map((profile, index) => ({
          id: profile.id,
          name: profile.name,
          handle: profile.handle,
          avatar: (index + 1) % 4,
          bio: profile.bio ?? "",
          city: profile.city ?? "",
          followers: followerCounts.get(profile.id) ?? 0,
          photo: profile.avatar_url ?? undefined,
          banner: profile.banner_url ?? undefined,
        })),
    );
    const rows = (postResult.data ?? []) as unknown as PostRow[];
    const incomingPosts = mapPostRows(rows, userId);
    setPosts(incomingPosts);
    if (!postCursorRef.current) {
      const lastRow = rows.at(-1);
      if (lastRow) {
        postCursorRef.current = { createdAt: lastRow.created_at, id: lastRow.id };
        loadedPostCountRef.current = rows.length;
      }
      setHasMorePosts(rows.length === POST_PAGE_SIZE);
    }
    setPostsLoading(false);
    const eventRows = (eventResult.data ?? []) as unknown as EventRow[];
    setEvents(
      eventRows.map((event) => ({
        id: event.id,
        author: event.author_id,
        title: event.title,
        location: event.location,
        image: event.image_url ?? community,
        x: 50,
        y: 50,
        date: event.starts_at,
        category: event.category,
        latitude: event.latitude,
        longitude: event.longitude,
        joined: event.attendees.some((attendee) => attendee.user_id === userId),
        ...(event.ends_at ? { end: Date.parse(event.ends_at) } : {}),
      })),
    );
    setFollowing(
      followRows.filter((row) => row.follower_id === userId).map((row) => row.followed_id),
    );
    setFollows(
      followRows.map((row) => ({ followerId: row.follower_id, followedId: row.followed_id })),
    );
    setMessages(
      (messageResult.data ?? [])
        .map((message) => ({
          id: message.id,
          person: message.sender_id === userId ? message.recipient_id : message.sender_id,
          text: message.body,
          mine: message.sender_id === userId,
          createdAt: message.created_at,
          readAt: message.read_at,
          ...(message.sender_id === userId
            ? { status: message.read_at ? ("seen" as const) : ("delivered" as const) }
            : {}),
        }))
        .reverse(),
    );
    setConversationPreferences(
      (conversationPreferenceResult.data ?? []).map((preference) => ({
        personId: preference.person_id,
        blocked: preference.blocked,
        hiddenAt: preference.hidden_at,
      })),
    );
    setNotifications(
      (notificationResult.data ?? []).map((row) => {
        const item = row as unknown as {
          id: string;
          actor_id: string;
          kind: NewsNotification["kind"];
          entity_id: string;
          created_at: string;
          read_at: string | null;
          actor: { name: string } | null;
        };
        return {
          id: item.id,
          actorId: item.actor_id,
          actorName: item.actor?.name ?? "Citizen",
          kind: item.kind,
          entityId: item.entity_id,
          createdAt: item.created_at,
          read: Boolean(item.read_at),
        };
      }),
    );
  }, []);
  const loadMorePosts = useCallback(async () => {
    const cursor = postCursorRef.current;
    if (!supabase || !hasMorePosts || !cursor || loadingMorePostsRef.current) return;
    loadingMorePostsRef.current = true;
    setPostsLoadingMore(true);
    try {
      const { data, error } = await supabase
        .from("news_posts")
        .select(POST_SELECT)
        .or(
          `created_at.lt.${cursor.createdAt},and(created_at.eq.${cursor.createdAt},id.lt.${cursor.id})`,
        )
        .order("created_at", { ascending: false })
        .order("id", { ascending: false })
        .limit(POST_PAGE_SIZE);
      if (error) {
        setNotice(error.message);
        return;
      }
      const rows = (data ?? []) as unknown as PostRow[];
      const incomingPosts = mapPostRows(rows, me.id);
      setPosts((current) => {
        const byId = new Map(current.map((post) => [post.id, post]));
        incomingPosts.forEach((post) => byId.set(post.id, post));
        return [...byId.values()].sort((first, second) => first.created - second.created);
      });
      const lastRow = rows.at(-1);
      if (lastRow) {
        postCursorRef.current = { createdAt: lastRow.created_at, id: lastRow.id };
        loadedPostCountRef.current += rows.length;
      }
      setHasMorePosts(rows.length === POST_PAGE_SIZE);
    } catch (error) {
      setNotice(error instanceof Error ? error.message : String(error));
    } finally {
      loadingMorePostsRef.current = false;
      setPostsLoadingMore(false);
    }
  }, [hasMorePosts, me.id]);
  useEffect(() => {
    if (!supabase) return;
    let active = true;
    const restore = async (session: { user: { id: string } } | null) => {
      if (!active) return;
      if (!session) {
        setStage("feed");
        setPosts([]);
        postCursorRef.current = null;
        loadedPostCountRef.current = 0;
        setPostsLoading(false);
        setPostsLoadingMore(false);
        setHasMorePosts(false);
        setEvents([]);
        setMessages([]);
        setConversationPreferences([]);
        setFollowing([]);
        setFollows([]);
        setPeople([]);
        setNotifications([]);
        await refresh();
        if (!active) return;
        setAuthReady(true);
        return;
      }
      setAuthReady(false);
      setStage("feed");
      await refresh();
      if (!active) return;
      setAuthReady(true);
    };
    void supabase.auth.getSession().then(({ data }) => restore(data.session));
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      window.setTimeout(() => void restore(session), 0);
    });
    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [refresh]);
  useEffect(() => {
    if (!supabase) return;
    const refreshOnChange = () => void refresh();
    const channel = supabase
      .channel("news-live-updates")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "news_profiles" },
        refreshOnChange,
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "news_posts" },
        refreshOnChange,
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "news_comments" },
        refreshOnChange,
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "news_reactions" },
        refreshOnChange,
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "news_saves" },
        refreshOnChange,
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "news_follows" },
        refreshOnChange,
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "news_events" },
        refreshOnChange,
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "news_event_attendees" },
        refreshOnChange,
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "news_messages" },
        refreshOnChange,
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "news_conversation_preferences" },
        refreshOnChange,
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "news_notifications" },
        refreshOnChange,
      )
      .subscribe();
    return () => {
      void supabase.removeChannel(channel);
    };
  }, [refresh]);
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("ccnews.theme");
      if (saved === "light" || saved === "dark") setTheme(saved);
    } catch {
      // The theme remains usable when browser storage is blocked.
    }
  }, []);
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("ccnews.locale");
      if (saved === "fr" || saved === "en" || saved === "ar") setLocale(saved);
    } catch {
      // Keep the default locale when browser storage is unavailable.
    }
    setLocaleReady(true);
  }, []);
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    if (!localeReady) return;
    try {
      window.localStorage.setItem("ccnews.locale", locale);
    } catch {
      // The selected locale still applies for this session.
    }
  }, [locale, localeReady]);
  useEffect(() => {
    document.documentElement.dataset.newsTheme = theme;
    try {
      window.localStorage.setItem("ccnews.theme", theme);
    } catch {
      // The selected theme still applies for the current session.
    }
  }, [theme]);
  const notify = (s: string) => {
    setNotice(s);
    window.setTimeout(() => setNotice(""), 3000);
  };
  return (
    <Ctx.Provider
      value={{
        locale,
        setLocale,
        theme,
        setTheme,
        t: (w) => (words[locale] as Partial<Record<Word, string>>)[w] ?? words.fr[w],
        stage,
        setStage,
        authPromptOpen,
        setAuthPromptOpen,
        authReady,
        setAuthReady,
        notifications,
        markNotificationRead: async (id) => {
          if (!supabase || !me.id) return;
          const previous = notifications;
          setNotifications((items) =>
            items.map((item) => (item.id === id ? { ...item, read: true } : item)),
          );
          const { error } = await supabase
            .from("news_notifications")
            .update({ read_at: new Date().toISOString() })
            .eq("id", id)
            .eq("recipient_id", me.id);
          if (error) {
            setNotifications(previous);
            notify(error.message);
          }
        },
        markAllNotificationsRead: async () => {
          if (!supabase || !me.id) return;
          const now = new Date().toISOString();
          setNotifications((items) => items.map((item) => ({ ...item, read: true })));
          const { error } = await supabase
            .from("news_notifications")
            .update({ read_at: now })
            .eq("recipient_id", me.id)
            .is("read_at", null);
          if (error) {
            notify(error.message);
            await refresh();
          }
        },
        posts,
        postsLoading,
        feedRefreshing,
        setFeedRefreshing,
        postsLoadingMore,
        hasMorePosts,
        loadMorePosts,
        setPosts,
        events,
        setEvents,
        people,
        refresh,
        following,
        follows,
        toggleFollow: async (id) => {
          if (!me.id) {
            setAuthPromptOpen(true);
            return;
          }
          if (!supabase) return;
          const wasFollowing = following.includes(id);
          setFollowing((items) =>
            wasFollowing ? items.filter((item) => item !== id) : [...items, id],
          );
          const request = wasFollowing
            ? supabase.from("news_follows").delete().eq("follower_id", me.id).eq("followed_id", id)
            : supabase.from("news_follows").insert({ follower_id: me.id, followed_id: id });
          const { error } = await request;
          if (error) {
            setFollowing((items) =>
              wasFollowing
                ? items.includes(id)
                  ? items
                  : [...items, id]
                : items.filter((item) => item !== id),
            );
            notify(error.message);
          } else void refresh();
        },
        me,
        setMe,
        messages,
        conversationPreferences,
        markConversationRead: async (personId) => {
          if (
            !supabase ||
            !me.id ||
            !messages.some(
              (message) => message.person === personId && !message.mine && !message.readAt,
            )
          ) {
            return;
          }
          const readAt = new Date().toISOString();
          setMessages((items) =>
            items.map((message) =>
              message.person === personId && !message.mine && !message.readAt
                ? { ...message, readAt }
                : message,
            ),
          );
          const { error } = await supabase.rpc("mark_news_messages_read", {
            p_sender_id: personId,
          });
          if (error) {
            notify(error.message);
          } else void refresh();
        },
        send: async (person, text) => {
          if (!supabase || !me.id) return;
          if (conversationPreferences.some((item) => item.personId === person && item.blocked)) {
            notify(words[locale].blockedNotice);
            return;
          }
          const optimisticId = `optimistic-${crypto.randomUUID()}`;
          const createdAt = new Date().toISOString();
          setMessages((items) => [
            ...items,
            {
              id: optimisticId,
              person,
              text,
              mine: true,
              createdAt,
              readAt: null,
              status: "sending",
            },
          ]);
          const { error } = await supabase
            .from("news_messages")
            .insert({ sender_id: me.id, recipient_id: person, body: text });
          if (error) {
            setMessages((items) => items.filter((message) => message.id !== optimisticId));
            notify(error.message);
          } else void refresh();
        },
        deleteConversation: async (personId) => {
          if (!supabase || !me.id) return;
          const hiddenAt = new Date().toISOString();
          const existing = conversationPreferences.find((item) => item.personId === personId);
          const { error } = await supabase.from("news_conversation_preferences").upsert(
            {
              user_id: me.id,
              person_id: personId,
              blocked: existing?.blocked ?? false,
              hidden_at: hiddenAt,
            },
            { onConflict: "user_id,person_id" },
          );
          if (error) {
            notify(error.message);
            return;
          }
          setConversationPreferences((items) => [
            ...items.filter((item) => item.personId !== personId),
            {
              personId,
              blocked: items.find((item) => item.personId === personId)?.blocked ?? false,
              hiddenAt,
            },
          ]);
        },
        setConversationBlocked: async (personId, blocked) => {
          if (!supabase || !me.id) return;
          const existing = conversationPreferences.find((item) => item.personId === personId);
          const { error } = await supabase.from("news_conversation_preferences").upsert(
            {
              user_id: me.id,
              person_id: personId,
              blocked,
              hidden_at: existing?.hiddenAt ?? null,
            },
            { onConflict: "user_id,person_id" },
          );
          if (error) {
            notify(error.message);
            return;
          }
          setConversationPreferences((items) => [
            ...items.filter((item) => item.personId !== personId),
            {
              personId,
              blocked,
              hiddenAt: items.find((item) => item.personId === personId)?.hiddenAt ?? null,
            },
          ]);
        },
        notice,
        notify,
        composer,
        setComposer,
        coordinates,
        locationStatus,
        grantLocation,
        requestLocation,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}
export function useNews() {
  const v = useContext(Ctx);
  if (!v) throw new Error("NewsProvider required");
  return v;
}
export function newsHead(title: string, description: string) {
  return {
    meta: [
      { title: `${title} — C.C.NEWS` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} — C.C.NEWS` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  };
}
