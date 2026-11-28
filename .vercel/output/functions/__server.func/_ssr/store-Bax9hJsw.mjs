import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/sfx-BChVtCl3.js
var ctx = null;
var master = null;
/** Global loudness. The synthesised layer was far too quiet before. */
var MASTER = 3.4;
var muted = false;
function audio() {
	if (typeof window === "undefined") return null;
	const AC = window.AudioContext ?? window.webkitAudioContext;
	if (!AC) return null;
	if (!ctx) ctx = new AC();
	if (!master) {
		master = ctx.createGain();
		master.gain.value = MASTER;
		master.connect(ctx.destination);
	}
	if (ctx.state === "suspended") ctx.resume();
	return ctx;
}
var armed = false;
/** Queued cues with the time they were requested — stale ones are dropped so
nothing plays "late" long after the moment it belonged to. */
var pending = [];
var STALE_MS = 700;
var unlockSubs = /* @__PURE__ */ new Set();
function unlocked() {
	return !!ctx && ctx.state === "running";
}
function flush() {
	const now = Date.now();
	const queued = pending.filter((p) => now - p.at < STALE_MS).slice(-2);
	pending = [];
	queued.forEach((p) => sfx(p.name));
	const subs = [...unlockSubs];
	unlockSubs.clear();
	subs.forEach((fn) => {
		try {
			fn();
		} catch {}
	});
}
function arm() {
	if (armed || typeof window === "undefined") return;
	armed = true;
	const events = [
		"pointerdown",
		"pointerup",
		"mousedown",
		"touchstart",
		"touchend",
		"keydown",
		"wheel",
		"scroll",
		"mousemove"
	];
	const onGesture = () => {
		const c = audio();
		if (!c) return;
		const done = () => {
			if (!unlocked()) return;
			events.forEach((e) => window.removeEventListener(e, onGesture));
			flush();
		};
		if (c.state === "suspended") c.resume().then(done);
		else done();
	};
	events.forEach((e) => window.addEventListener(e, onGesture, { passive: true }));
	onGesture();
	window.setTimeout(onGesture, 0);
	window.addEventListener("visibilitychange", onGesture);
}
if (typeof window !== "undefined") arm();
function setMuted(v) {
	muted = v;
}
function isMuted() {
	return muted;
}
function tone(c, freq, start, dur, gain, type = "sine") {
	const osc = c.createOscillator();
	const g = c.createGain();
	osc.type = type;
	osc.frequency.setValueAtTime(freq, c.currentTime + start);
	g.gain.setValueAtTime(1e-4, c.currentTime + start);
	g.gain.exponentialRampToValueAtTime(gain, c.currentTime + start + .012);
	g.gain.exponentialRampToValueAtTime(1e-4, c.currentTime + start + dur);
	osc.connect(g).connect(master ?? c.destination);
	osc.start(c.currentTime + start);
	osc.stop(c.currentTime + start + dur + .02);
}
function noise(c, dur, gain) {
	const frames = Math.floor(c.sampleRate * dur);
	const buf = c.createBuffer(1, frames, c.sampleRate);
	const data = buf.getChannelData(0);
	for (let i = 0; i < frames; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / frames) ** 2;
	const src = c.createBufferSource();
	const g = c.createGain();
	const filter = c.createBiquadFilter();
	filter.type = "bandpass";
	filter.frequency.value = 2400;
	g.gain.value = gain;
	src.buffer = buf;
	src.connect(filter).connect(g).connect(master ?? c.destination);
	src.start();
}
/** Filtered noise sweep — airy "whoosh" used for motion and transitions. */
function sweep(c, dur, gain, fromHz, toHz) {
	const frames = Math.floor(c.sampleRate * dur);
	const buf = c.createBuffer(1, frames, c.sampleRate);
	const data = buf.getChannelData(0);
	for (let i = 0; i < frames; i++) {
		const t = i / frames;
		data[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * t);
	}
	const src = c.createBufferSource();
	src.buffer = buf;
	const filter = c.createBiquadFilter();
	filter.type = "bandpass";
	filter.Q.value = .9;
	filter.frequency.setValueAtTime(fromHz, c.currentTime);
	filter.frequency.exponentialRampToValueAtTime(toHz, c.currentTime + dur);
	const g = c.createGain();
	g.gain.value = gain;
	src.connect(filter).connect(g).connect(master ?? c.destination);
	src.start();
}
/** Hover cues fire on every pointer move across a list — throttle them so the
audio graph never becomes a source of jank. */
var lastHover = 0;
function sfx(name) {
	if (muted) return;
	if (name === "hover") {
		const now = Date.now();
		if (now - lastHover < 120) return;
		lastHover = now;
	}
	arm();
	const c = audio();
	if (!c) return;
	if (c.state !== "running") {
		pending.push({
			name,
			at: Date.now()
		});
		if (pending.length > 6) pending.shift();
		return;
	}
	try {
		switch (name) {
			case "tap":
				tone(c, 620, 0, .05, .05, "triangle");
				break;
			case "select":
				tone(c, 528, 0, .09, .07, "sine");
				tone(c, 792, .05, .12, .045, "sine");
				break;
			case "confirm":
				tone(c, 523.25, 0, .1, .07);
				tone(c, 659.25, .07, .12, .06);
				tone(c, 987.77, .15, .2, .05);
				break;
			case "swipe":
				tone(c, 300, 0, .14, .035, "sawtooth");
				break;
			case "shutter":
				noise(c, .12, .09);
				tone(c, 180, .01, .06, .05, "square");
				break;
			case "error":
				tone(c, 220, 0, .16, .06, "square");
				break;
			case "delete":
				tone(c, 740, 0, .06, .045, "triangle");
				tone(c, 440, .055, .08, .04, "triangle");
				tone(c, 220, .12, .12, .03, "sine");
				break;
			case "pop":
				tone(c, 880, 0, .06, .045, "sine");
				tone(c, 1320, .03, .07, .025, "sine");
				break;
			case "whoosh":
				sweep(c, .26, .045, 900, 4200);
				break;
			case "reveal":
				sweep(c, .22, .02, 500, 2600);
				tone(c, 660, .04, .16, .035, "sine");
				tone(c, 990, .1, .2, .022, "sine");
				break;
			case "route":
				tone(c, 392, 0, .12, .05, "triangle");
				tone(c, 587.33, .09, .14, .04, "triangle");
				tone(c, 783.99, .19, .24, .03, "sine");
				break;
			case "mode":
				sweep(c, .3, .03, 700, 3600);
				tone(c, 440, .02, .16, .05, "sine");
				tone(c, 659.25, .12, .18, .045, "sine");
				tone(c, 880, .24, .3, .035, "sine");
				break;
			case "tick":
				tone(c, 1180, 0, .045, .05, "sine");
				break;
			case "hover":
				tone(c, 1560, 0, .035, .022, "sine");
				break;
			case "chart":
				tone(c, 740, 0, .06, .04, "triangle");
				tone(c, 1108, .035, .08, .024, "sine");
				break;
			case "open":
				sweep(c, .24, .03, 400, 3e3);
				tone(c, 523.25, .02, .14, .05, "sine");
				tone(c, 783.99, .1, .2, .038, "sine");
				break;
			case "close":
				sweep(c, .22, .028, 2800, 500);
				tone(c, 660, .02, .12, .04, "sine");
				tone(c, 440, .09, .18, .032, "sine");
				break;
			case "success":
				tone(c, 523.25, 0, .16, .07);
				tone(c, 659.25, .08, .18, .06);
				tone(c, 783.99, .16, .22, .055);
				tone(c, 1046.5, .26, .34, .045);
				break;
			case "bloom":
				tone(c, 261.63, 0, .9, .035, "sine");
				tone(c, 392, .18, .85, .028, "sine");
				tone(c, 523.25, .36, .8, .022, "sine");
				tone(c, 783.99, .6, .7, .016, "sine");
		}
	} catch {}
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/store-Bax9hJsw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var people_grid_default = "/assets/people-grid-B9FNl5ze.jpg";
var url = "https://jneuqqdhrjgozvisnrou.supabase.co";
var key = "88274397-280f-4162-b556-48cff1f77835";
var supabaseConfigured = Boolean(key);
var browserStorage = () => {
	try {
		return typeof window === "undefined" ? void 0 : window.localStorage;
	} catch {
		return;
	}
};
var clientFetch = (input, init) => {
	return fetch(input, init);
};
var storage = browserStorage();
var supabase = supabaseConfigured ? createClient(url, key, {
	auth: {
		persistSession: true,
		autoRefreshToken: true,
		detectSessionInUrl: true,
		...storage ? { storage } : {}
	},
	global: { fetch: clientFetch }
}) : null;
var words = {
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
		joinPromptBody: "Créez un compte pour aimer, commenter, partager, enregistrer et envoyer des messages.",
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
		contactFormSent: "Message envoyé !",
		aboutOwner: "Propriétaire et éditeur",
		aboutContent: "C.C.NEWS est une plateforme d'actualités communautaire qui connecte les citoyens algériens et met en valeur les voix locales, les événements et les histoires de terrain.",
		aboutSourcing: "Le contenu est publié par des contributeurs enregistrés, des journalistes et des reporters citoyens. Tout le contenu est modéré par notre équipe éditoriale.",
		aboutCorrections: "Pour signaler une erreur ou demander une correction, contactez notre rédaction à",
		contactTitle: "Coordonnées directes"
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
		contactFormSent: "Message sent!",
		aboutOwner: "Owner & Publisher",
		aboutContent: "C.C.NEWS is a community-first news platform connecting Algerian citizens and amplifying local voices, events, and ground-level stories.",
		aboutSourcing: "Content is published by registered contributors, journalists, and citizen reporters. All content is moderated by our editorial team.",
		aboutCorrections: "To report an error or request a correction, contact our editorial team at",
		contactTitle: "Direct contact details"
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
		contactFormSent: "تم إرسال الرسالة!",
		aboutOwner: "المالك والناشر",
		aboutContent: "C.C.NEWS منصة أخبار مجتمعية تربط المواطنين الجزائريين وتبرز الأصوات المحلية والأحداث والقصص الميدانية.",
		aboutSourcing: "يتم نشر المحتوى من قِبل مساهمين مسجلين وصحفيين ومراسلين مواطنين. يخضع جميع المحتوى للمراجعة من قبل فريق التحرير.",
		aboutCorrections: "للإبلاغ عن خطأ أو طلب تصحيح، اتصل بفريق التحرير لدينا على",
		contactTitle: "معلومات الاتصال المباشر"
	}
};
var POST_SELECT = "*,author:news_profiles!news_posts_author_id_fkey(*),comments:news_comments(id,post_id,author_id,parent_comment_id,body,created_at,author:news_profiles!news_comments_author_id_fkey(name,avatar_url),reactions:news_comment_reactions(user_id,emoji)),reactions:news_reactions(user_id,emoji),saves:news_saves(user_id)";
var POST_PAGE_SIZE = 20;
function mapPostRows(rows, userId) {
	return rows.map((post) => {
		const reaction = post.reactions.find((item) => item.user_id === userId);
		const reactionCounts = /* @__PURE__ */ new Map();
		post.reactions.forEach(({ emoji }) => {
			reactionCounts.set(emoji, (reactionCounts.get(emoji) ?? 0) + 1);
		});
		const reactionSummary = [...reactionCounts.entries()].sort((first, second) => second[1] - first[1]).slice(0, 3).map(([emoji]) => emoji);
		const comments = post.comments.filter((comment) => !comment.parent_comment_id).map((comment) => ({
			id: comment.id,
			authorId: comment.author_id,
			createdAt: comment.created_at,
			name: comment.author?.name ?? "Citizen",
			text: comment.body,
			...comment.author?.avatar_url ? { photo: comment.author.avatar_url } : {},
			reactions: comment.reactions.map(({ user_id, emoji }) => ({
				userId: user_id,
				emoji
			})),
			replies: []
		}));
		const commentsById = new Map(comments.map((comment) => [comment.id, comment]));
		post.comments.filter((comment) => comment.parent_comment_id).forEach((comment) => {
			const parentId = comment.parent_comment_id;
			if (!parentId) return;
			commentsById.get(parentId)?.replies?.push({
				id: comment.id,
				authorId: comment.author_id,
				createdAt: comment.created_at,
				name: comment.author?.name ?? "Citizen",
				text: comment.body,
				...comment.author?.avatar_url ? { photo: comment.author.avatar_url } : {},
				reactions: comment.reactions.map(({ user_id, emoji }) => ({
					userId: user_id,
					emoji
				})),
				replies: []
			});
		});
		return {
			id: post.id,
			person: post.author_id,
			text: post.body,
			...post.tags?.length ? { tags: post.tags } : {},
			...post.media_url && post.media_type === "image" ? { image: post.media_url } : {},
			...post.media_type === "image" && post.media_urls?.length ? { images: post.media_urls } : {},
			...post.media_url && post.media_type === "video" ? { video: post.media_url } : {},
			...post.location ? { location: post.location } : {},
			likes: post.reactions.length,
			reactionSummary,
			views: 0,
			comments,
			...reaction ? { liked: reaction.emoji } : {},
			saved: post.saves.some((save) => save.user_id === userId),
			...post.expires_at ? { expires: Date.parse(post.expires_at) } : {},
			created: Math.max(0, Math.floor((Date.now() - Date.parse(post.created_at)) / 36e5)),
			publishedAt: post.published_at ?? post.created_at,
			...post.updated_at && post.updated_at !== post.created_at ? { updatedAt: post.updated_at } : {},
			...post.source_name ? { sourceName: post.source_name } : {},
			...post.source_url ? { sourceUrl: post.source_url } : {}
		};
	});
}
var Ctx = (0, import_react.createContext)(null);
function NewsProvider({ children }) {
	const [locale, setLocale] = (0, import_react.useState)("fr");
	const [localeReady, setLocaleReady] = (0, import_react.useState)(false);
	const [theme, setTheme] = (0, import_react.useState)("light");
	const [stage, setStage] = (0, import_react.useState)("feed");
	const [authPromptOpen, setAuthPromptOpen] = (0, import_react.useState)(false);
	const [authReady, setAuthReady] = (0, import_react.useState)(!supabase);
	const [posts, setPosts] = (0, import_react.useState)([]);
	const [postsLoading, setPostsLoading] = (0, import_react.useState)(Boolean(supabase));
	const [feedRefreshing, setFeedRefreshing] = (0, import_react.useState)(false);
	const [postsLoadingMore, setPostsLoadingMore] = (0, import_react.useState)(false);
	const [hasMorePosts, setHasMorePosts] = (0, import_react.useState)(Boolean(supabase));
	const postCursorRef = (0, import_react.useRef)(null);
	const loadedPostCountRef = (0, import_react.useRef)(0);
	const loadingMorePostsRef = (0, import_react.useRef)(false);
	const [following, setFollowing] = (0, import_react.useState)([]);
	const [follows, setFollows] = (0, import_react.useState)([]);
	const [people, setPeople] = (0, import_react.useState)([]);
	const [me, setMe] = (0, import_react.useState)({
		id: "",
		name: "",
		handle: "",
		avatar: 0,
		bio: "",
		city: "",
		followers: 0
	});
	const [composer, setComposerState] = (0, import_react.useState)(false);
	const setComposer = (open) => {
		if (open && !me.id) {
			setAuthPromptOpen(true);
			return;
		}
		setComposerState(open);
	};
	const [notice, setNotice] = (0, import_react.useState)("");
	const [events, setEvents] = (0, import_react.useState)([]);
	const [notifications, setNotifications] = (0, import_react.useState)([]);
	const [messages, setMessages] = (0, import_react.useState)([]);
	const [conversationPreferences, setConversationPreferences] = (0, import_react.useState)([]);
	const [coordinates, setCoordinates] = (0, import_react.useState)(null);
	const [locationStatus, setLocationStatus] = (0, import_react.useState)("unavailable");
	const updateLocation = (0, import_react.useCallback)(({ coords: position }) => {
		setCoordinates((current) => {
			if (current && Math.hypot(position.latitude - current.latitude, (position.longitude - current.longitude) * Math.cos(position.latitude * Math.PI / 180)) < 3e-4) return current;
			return {
				latitude: position.latitude,
				longitude: position.longitude
			};
		});
		setLocationStatus("granted");
		try {
			window.localStorage.setItem("ccnews.location-granted", "true");
		} catch {}
	}, []);
	const handleLocationError = (0, import_react.useCallback)((error) => {
		setLocationStatus(error.code === 1 ? "denied" : "unavailable");
		try {
			window.localStorage.removeItem("ccnews.location-granted");
		} catch {}
	}, []);
	const grantLocation = (0, import_react.useCallback)(() => new Promise((resolve, reject) => {
		if (!navigator.geolocation) {
			setLocationStatus("unavailable");
			reject(/* @__PURE__ */ new Error("Geolocation is not available in this browser."));
			return;
		}
		setLocationStatus("pending");
		navigator.geolocation.getCurrentPosition((position) => {
			updateLocation(position);
			resolve({
				latitude: position.coords.latitude,
				longitude: position.coords.longitude
			});
		}, (error) => {
			handleLocationError(error);
			reject(error);
		}, {
			enableHighAccuracy: true,
			timeout: 15e3,
			maximumAge: 3e5
		});
	}), [handleLocationError, updateLocation]);
	const requestLocation = (0, import_react.useCallback)(() => {
		grantLocation().catch(() => {});
	}, [grantLocation]);
	(0, import_react.useEffect)(() => {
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
		const options = {
			enableHighAccuracy: true,
			timeout: 15e3,
			maximumAge: 3e5
		};
		requestLocation();
		const watch = navigator.geolocation.watchPosition(updateLocation, handleLocationError, options);
		return () => navigator.geolocation.clearWatch(watch);
	}, [
		handleLocationError,
		requestLocation,
		updateLocation
	]);
	const refresh = (0, import_react.useCallback)(async () => {
		if (!supabase) {
			setPostsLoading(false);
			setHasMorePosts(false);
			return;
		}
		setPostsLoading(true);
		const authResponse = await supabase.auth.getUser().catch((error) => {
			setNotice(error instanceof Error ? error.message : String(error));
			setPostsLoading(false);
			return null;
		});
		if (!authResponse) return;
		const { data: auth } = authResponse;
		const userId = auth.user?.id;
		if (!userId) {
			const publicResults = await Promise.all([
				supabase.from("news_profiles").select("*").order("created_at", { ascending: false }).limit(50),
				supabase.from("news_posts").select(POST_SELECT).order("created_at", { ascending: false }).order("id", { ascending: false }).limit(Math.max(POST_PAGE_SIZE, loadedPostCountRef.current)),
				supabase.from("news_events").select("*,attendees:news_event_attendees(user_id)").order("starts_at", { ascending: true }),
				supabase.from("news_follows").select("follower_id,followed_id")
			]).catch((error) => {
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
			const profiles = profileResult.data ?? [];
			const followRows = followResult.data ?? [];
			const followerCounts = /* @__PURE__ */ new Map();
			followRows.forEach(({ followed_id }) => {
				followerCounts.set(followed_id, (followerCounts.get(followed_id) ?? 0) + 1);
			});
			setMe({
				id: "",
				name: "",
				handle: "",
				avatar: 0,
				bio: "",
				city: "",
				followers: 0
			});
			setPeople(profiles.map((profile, index) => ({
				id: profile.id,
				name: profile.name,
				handle: profile.handle,
				avatar: (index + 1) % 4,
				bio: profile.bio ?? "",
				city: profile.city ?? "",
				followers: followerCounts.get(profile.id) ?? 0,
				photo: profile.avatar_url ?? void 0,
				banner: profile.banner_url ?? void 0
			})));
			const rows = postResult.data ?? [];
			setPosts(mapPostRows(rows, ""));
			if (!postCursorRef.current) {
				const lastRow = rows.at(-1);
				if (lastRow) {
					postCursorRef.current = {
						createdAt: lastRow.created_at,
						id: lastRow.id
					};
					loadedPostCountRef.current = rows.length;
				}
				setHasMorePosts(rows.length === POST_PAGE_SIZE);
			}
			const eventRows = eventResult.data ?? [];
			setEvents(eventRows.map((event) => ({
				id: event.id,
				author: event.author_id,
				title: event.title,
				location: event.location,
				image: event.image_url ?? "/assets/people-grid-B9FNl5ze.jpg",
				x: 50,
				y: 50,
				date: event.starts_at,
				category: event.category,
				latitude: event.latitude,
				longitude: event.longitude,
				joined: false,
				...event.ends_at ? { end: Date.parse(event.ends_at) } : {}
			})));
			setFollowing([]);
			setFollows(followRows.map((row) => ({
				followerId: row.follower_id,
				followedId: row.followed_id
			})));
			setPostsLoading(false);
			return;
		}
		const queryResults = await Promise.all([
			supabase.from("news_profiles").select("*").order("created_at", { ascending: false }).limit(50),
			supabase.from("news_posts").select(POST_SELECT).order("created_at", { ascending: false }).order("id", { ascending: false }).limit(Math.max(POST_PAGE_SIZE, loadedPostCountRef.current)),
			supabase.from("news_events").select("*,attendees:news_event_attendees(user_id)").order("starts_at", { ascending: true }),
			supabase.from("news_follows").select("follower_id,followed_id"),
			supabase.from("news_messages").select("id,sender_id,recipient_id,body,created_at,read_at").or(`sender_id.eq.${userId},recipient_id.eq.${userId}`).order("created_at", { ascending: false }).limit(500),
			supabase.from("news_conversation_preferences").select("person_id,blocked,hidden_at").eq("user_id", userId),
			supabase.from("news_notifications").select("id,actor_id,kind,entity_id,created_at,read_at,actor:news_profiles!news_notifications_actor_id_fkey(name)").eq("recipient_id", userId).order("created_at", { ascending: false }).limit(50)
		]).catch((error) => {
			setNotice(error instanceof Error ? error.message : String(error));
			setPostsLoading(false);
			return null;
		});
		if (!queryResults) return;
		const [profileResult, postResult, eventResult, followResult, messageResult, conversationPreferenceResult, notificationResult] = queryResults;
		const queryError = [
			profileResult,
			postResult,
			eventResult,
			followResult,
			messageResult
		].find((result) => result.error)?.error;
		if (queryError) {
			setNotice(queryError.message);
			setPostsLoading(false);
			return;
		}
		const profiles = profileResult.data ?? [];
		let ownProfile = profiles.find((profile) => profile.id === userId);
		if (!ownProfile) {
			const { data: existingProfile, error: profileLookupError } = await supabase.from("news_profiles").select("*").eq("id", userId).maybeSingle();
			if (profileLookupError) {
				setNotice(profileLookupError.message);
				setPostsLoading(false);
				return;
			}
			ownProfile = existingProfile ?? void 0;
		}
		if (!ownProfile) {
			const metadata = auth.user.user_metadata;
			const accountName = [metadata.full_name, metadata.name].find((value) => typeof value === "string" && Boolean(value.trim())) || auth.user.email?.split("@")[0] || "Citizen";
			const handle = `${accountName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "citizen"}-${userId.replaceAll("-", "").slice(0, 6)}`;
			const { error: profileInsertError } = await supabase.from("news_profiles").upsert({
				id: userId,
				name: accountName,
				handle
			}, {
				onConflict: "id",
				ignoreDuplicates: true
			});
			if (profileInsertError) {
				setNotice(profileInsertError.message);
				setPostsLoading(false);
				return;
			}
			const { data: createdProfile, error: createdProfileError } = await supabase.from("news_profiles").select("*").eq("id", userId).single();
			if (createdProfileError) {
				setNotice(createdProfileError.message);
				setPostsLoading(false);
				return;
			}
			ownProfile = createdProfile;
		}
		if (!profiles.some((profile) => profile.id === userId)) profiles.push(ownProfile);
		const messageRows = messageResult.data ?? [];
		const knownProfileIds = new Set(profiles.map((profile) => profile.id));
		const missingConversationPeople = [...new Set(messageRows.map((message) => message.sender_id === userId ? message.recipient_id : message.sender_id))].filter((personId) => personId !== userId && !knownProfileIds.has(personId));
		if (missingConversationPeople.length) {
			const { data, error } = await supabase.from("news_profiles").select("*").in("id", missingConversationPeople);
			if (error) setNotice(error.message);
			else profiles.push(...data ?? []);
		}
		const followRows = followResult.data ?? [];
		const followerCounts = /* @__PURE__ */ new Map();
		followRows.forEach(({ followed_id }) => {
			followerCounts.set(followed_id, (followerCounts.get(followed_id) ?? 0) + 1);
		});
		const metadata = auth.user.user_metadata;
		const metadataName = [metadata.full_name, metadata.name].find((value) => typeof value === "string" && Boolean(value.trim()));
		const accountName = ownProfile?.name?.trim() || metadataName || auth.user.email?.split("@")[0] || "Seif El Islam";
		const accountHandle = ownProfile?.handle?.trim() || accountName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "citizen";
		setMe({
			id: userId,
			name: accountName,
			firstName: ownProfile?.first_name?.trim() || void 0,
			middleName: ownProfile?.middle_name?.trim() || void 0,
			lastName: ownProfile?.last_name?.trim() || void 0,
			handle: accountHandle,
			avatar: 0,
			bio: ownProfile?.bio ?? "",
			city: ownProfile?.city ?? "",
			followers: followerCounts.get(userId) ?? 0,
			photo: ownProfile?.avatar_url ?? void 0,
			banner: ownProfile?.banner_url ?? void 0
		});
		setPeople(profiles.filter((profile) => profile.id !== userId).map((profile, index) => ({
			id: profile.id,
			name: profile.name,
			handle: profile.handle,
			avatar: (index + 1) % 4,
			bio: profile.bio ?? "",
			city: profile.city ?? "",
			followers: followerCounts.get(profile.id) ?? 0,
			photo: profile.avatar_url ?? void 0,
			banner: profile.banner_url ?? void 0
		})));
		const rows = postResult.data ?? [];
		const incomingPosts = mapPostRows(rows, userId);
		setPosts(incomingPosts);
		if (!postCursorRef.current) {
			const lastRow = rows.at(-1);
			if (lastRow) {
				postCursorRef.current = {
					createdAt: lastRow.created_at,
					id: lastRow.id
				};
				loadedPostCountRef.current = rows.length;
			}
			setHasMorePosts(rows.length === POST_PAGE_SIZE);
		}
		setPostsLoading(false);
		const eventRows = eventResult.data ?? [];
		setEvents(eventRows.map((event) => ({
			id: event.id,
			author: event.author_id,
			title: event.title,
			location: event.location,
			image: event.image_url ?? "/assets/people-grid-B9FNl5ze.jpg",
			x: 50,
			y: 50,
			date: event.starts_at,
			category: event.category,
			latitude: event.latitude,
			longitude: event.longitude,
			joined: event.attendees.some((attendee) => attendee.user_id === userId),
			...event.ends_at ? { end: Date.parse(event.ends_at) } : {}
		})));
		setFollowing(followRows.filter((row) => row.follower_id === userId).map((row) => row.followed_id));
		setFollows(followRows.map((row) => ({
			followerId: row.follower_id,
			followedId: row.followed_id
		})));
		setMessages((messageResult.data ?? []).map((message) => ({
			id: message.id,
			person: message.sender_id === userId ? message.recipient_id : message.sender_id,
			text: message.body,
			mine: message.sender_id === userId,
			createdAt: message.created_at,
			readAt: message.read_at,
			...message.sender_id === userId ? { status: message.read_at ? "seen" : "delivered" } : {}
		})).reverse());
		setConversationPreferences((conversationPreferenceResult.data ?? []).map((preference) => ({
			personId: preference.person_id,
			blocked: preference.blocked,
			hiddenAt: preference.hidden_at
		})));
		setNotifications((notificationResult.data ?? []).map((row) => {
			const item = row;
			return {
				id: item.id,
				actorId: item.actor_id,
				actorName: item.actor?.name ?? "Citizen",
				kind: item.kind,
				entityId: item.entity_id,
				createdAt: item.created_at,
				read: Boolean(item.read_at)
			};
		}));
	}, []);
	const loadMorePosts = (0, import_react.useCallback)(async () => {
		const cursor = postCursorRef.current;
		if (!supabase || !hasMorePosts || !cursor || loadingMorePostsRef.current) return;
		loadingMorePostsRef.current = true;
		setPostsLoadingMore(true);
		try {
			const { data, error } = await supabase.from("news_posts").select(POST_SELECT).or(`created_at.lt.${cursor.createdAt},and(created_at.eq.${cursor.createdAt},id.lt.${cursor.id})`).order("created_at", { ascending: false }).order("id", { ascending: false }).limit(POST_PAGE_SIZE);
			if (error) {
				setNotice(error.message);
				return;
			}
			const rows = data ?? [];
			const incomingPosts = mapPostRows(rows, me.id);
			setPosts((current) => {
				const byId = new Map(current.map((post) => [post.id, post]));
				incomingPosts.forEach((post) => byId.set(post.id, post));
				return [...byId.values()].sort((first, second) => first.created - second.created);
			});
			const lastRow = rows.at(-1);
			if (lastRow) {
				postCursorRef.current = {
					createdAt: lastRow.created_at,
					id: lastRow.id
				};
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
	(0, import_react.useEffect)(() => {
		if (!supabase) return;
		let active = true;
		const restore = async (session) => {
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
		supabase.auth.getSession().then(({ data }) => restore(data.session));
		const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
			window.setTimeout(() => void restore(session), 0);
		});
		return () => {
			active = false;
			subscription.unsubscribe();
		};
	}, [refresh]);
	(0, import_react.useEffect)(() => {
		if (!supabase) return;
		const refreshOnChange = () => void refresh();
		const channel = supabase.channel("news-live-updates").on("postgres_changes", {
			event: "*",
			schema: "public",
			table: "news_profiles"
		}, refreshOnChange).on("postgres_changes", {
			event: "*",
			schema: "public",
			table: "news_posts"
		}, refreshOnChange).on("postgres_changes", {
			event: "*",
			schema: "public",
			table: "news_comments"
		}, refreshOnChange).on("postgres_changes", {
			event: "*",
			schema: "public",
			table: "news_reactions"
		}, refreshOnChange).on("postgres_changes", {
			event: "*",
			schema: "public",
			table: "news_saves"
		}, refreshOnChange).on("postgres_changes", {
			event: "*",
			schema: "public",
			table: "news_follows"
		}, refreshOnChange).on("postgres_changes", {
			event: "*",
			schema: "public",
			table: "news_events"
		}, refreshOnChange).on("postgres_changes", {
			event: "*",
			schema: "public",
			table: "news_event_attendees"
		}, refreshOnChange).on("postgres_changes", {
			event: "*",
			schema: "public",
			table: "news_messages"
		}, refreshOnChange).on("postgres_changes", {
			event: "*",
			schema: "public",
			table: "news_conversation_preferences"
		}, refreshOnChange).on("postgres_changes", {
			event: "*",
			schema: "public",
			table: "news_notifications"
		}, refreshOnChange).subscribe();
		return () => {
			supabase.removeChannel(channel);
		};
	}, [refresh]);
	(0, import_react.useEffect)(() => {
		try {
			const saved = window.localStorage.getItem("ccnews.theme");
			if (saved === "light" || saved === "dark") setTheme(saved);
		} catch {}
	}, []);
	(0, import_react.useEffect)(() => {
		try {
			const saved = window.localStorage.getItem("ccnews.locale");
			if (saved === "fr" || saved === "en" || saved === "ar") setLocale(saved);
		} catch {}
		setLocaleReady(true);
	}, []);
	(0, import_react.useEffect)(() => {
		document.documentElement.lang = locale;
		document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
		if (!localeReady) return;
		try {
			window.localStorage.setItem("ccnews.locale", locale);
		} catch {}
	}, [locale, localeReady]);
	(0, import_react.useEffect)(() => {
		document.documentElement.dataset.newsTheme = theme;
		try {
			window.localStorage.setItem("ccnews.theme", theme);
		} catch {}
	}, [theme]);
	const notify = (s) => {
		setNotice(s);
		window.setTimeout(() => setNotice(""), 3e3);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ctx.Provider, {
		value: {
			locale,
			setLocale,
			theme,
			setTheme,
			t: (w) => words[locale][w] ?? words.fr[w],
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
				setNotifications((items) => items.map((item) => item.id === id ? {
					...item,
					read: true
				} : item));
				const { error } = await supabase.from("news_notifications").update({ read_at: (/* @__PURE__ */ new Date()).toISOString() }).eq("id", id).eq("recipient_id", me.id);
				if (error) {
					setNotifications(previous);
					notify(error.message);
				}
			},
			markAllNotificationsRead: async () => {
				if (!supabase || !me.id) return;
				const now = (/* @__PURE__ */ new Date()).toISOString();
				setNotifications((items) => items.map((item) => ({
					...item,
					read: true
				})));
				const { error } = await supabase.from("news_notifications").update({ read_at: now }).eq("recipient_id", me.id).is("read_at", null);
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
				setFollowing((items) => wasFollowing ? items.filter((item) => item !== id) : [...items, id]);
				const { error } = await (wasFollowing ? supabase.from("news_follows").delete().eq("follower_id", me.id).eq("followed_id", id) : supabase.from("news_follows").insert({
					follower_id: me.id,
					followed_id: id
				}));
				if (error) {
					setFollowing((items) => wasFollowing ? items.includes(id) ? items : [...items, id] : items.filter((item) => item !== id));
					notify(error.message);
				} else refresh();
			},
			me,
			setMe,
			messages,
			conversationPreferences,
			markConversationRead: async (personId) => {
				if (!supabase || !me.id || !messages.some((message) => message.person === personId && !message.mine && !message.readAt)) return;
				const readAt = (/* @__PURE__ */ new Date()).toISOString();
				setMessages((items) => items.map((message) => message.person === personId && !message.mine && !message.readAt ? {
					...message,
					readAt
				} : message));
				const { error } = await supabase.rpc("mark_news_messages_read", { p_sender_id: personId });
				if (error) notify(error.message);
				else refresh();
			},
			send: async (person, text) => {
				if (!supabase || !me.id) return;
				if (conversationPreferences.some((item) => item.personId === person && item.blocked)) {
					notify(words[locale].blockedNotice);
					return;
				}
				const optimisticId = `optimistic-${crypto.randomUUID()}`;
				const createdAt = (/* @__PURE__ */ new Date()).toISOString();
				setMessages((items) => [...items, {
					id: optimisticId,
					person,
					text,
					mine: true,
					createdAt,
					readAt: null,
					status: "sending"
				}]);
				const { error } = await supabase.from("news_messages").insert({
					sender_id: me.id,
					recipient_id: person,
					body: text
				});
				if (error) {
					setMessages((items) => items.filter((message) => message.id !== optimisticId));
					notify(error.message);
				} else refresh();
			},
			deleteConversation: async (personId) => {
				if (!supabase || !me.id) return;
				const hiddenAt = (/* @__PURE__ */ new Date()).toISOString();
				const existing = conversationPreferences.find((item) => item.personId === personId);
				const { error } = await supabase.from("news_conversation_preferences").upsert({
					user_id: me.id,
					person_id: personId,
					blocked: existing?.blocked ?? false,
					hidden_at: hiddenAt
				}, { onConflict: "user_id,person_id" });
				if (error) {
					notify(error.message);
					return;
				}
				setConversationPreferences((items) => [...items.filter((item) => item.personId !== personId), {
					personId,
					blocked: items.find((item) => item.personId === personId)?.blocked ?? false,
					hiddenAt
				}]);
			},
			setConversationBlocked: async (personId, blocked) => {
				if (!supabase || !me.id) return;
				const existing = conversationPreferences.find((item) => item.personId === personId);
				const { error } = await supabase.from("news_conversation_preferences").upsert({
					user_id: me.id,
					person_id: personId,
					blocked,
					hidden_at: existing?.hiddenAt ?? null
				}, { onConflict: "user_id,person_id" });
				if (error) {
					notify(error.message);
					return;
				}
				setConversationPreferences((items) => [...items.filter((item) => item.personId !== personId), {
					personId,
					blocked,
					hiddenAt: items.find((item) => item.personId === personId)?.hiddenAt ?? null
				}]);
			},
			notice,
			notify,
			composer,
			setComposer,
			coordinates,
			locationStatus,
			grantLocation,
			requestLocation
		},
		children
	});
}
function useNews() {
	const v = (0, import_react.useContext)(Ctx);
	if (!v) throw new Error("NewsProvider required");
	return v;
}
function newsHead(title, description) {
	return { meta: [
		{ title: `${title} — C.C.NEWS` },
		{
			name: "description",
			content: description
		},
		{
			property: "og:title",
			content: `${title} — C.C.NEWS`
		},
		{
			property: "og:description",
			content: description
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] };
}
//#endregion
export { useNews as a, sfx as c, supabase as i, newsHead as n, isMuted as o, people_grid_default as r, setMuted as s, NewsProvider as t };
