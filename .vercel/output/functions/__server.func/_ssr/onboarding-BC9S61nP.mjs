import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { Ot as ArrowRight } from "../_libs/lucide-react.mjs";
import { x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { S as Button, r as Route$13, x as words } from "./router-BiBpQTIU.mjs";
import { n as stories_art_default, t as community_art_default } from "./community-art-D5MkSABa.mjs";
import { t as location_art_default } from "./location-art-N5F15NCu.mjs";
import { n as IntroShell, r as useFlowMotion, t as EditionArt } from "./intro-shell-i9IxUN5X.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/onboarding-BC9S61nP.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var guides = [
	{
		art: stories_art_default,
		alt: [
			"Un journal et un téléphone",
			"A newspaper and a phone",
			"صحيفة وهاتف"
		],
		label: [
			"L’ACTUALITÉ, AUTREMENT.",
			"NEWS, WITH A NEW PERSPECTIVE.",
			"الأخبار، بنظرة جديدة."
		],
		title: [
			"Ça se passe.\nÇa se partage.",
			"It happens.\nYou share it.",
			"يحدث الآن.\nشاركه بطريقتك."
		],
		copy: [
			"Photos, posts, vidéos, reels. Votre regard fait l’actualité.",
			"Photos, posts, videos, reels. Your perspective makes the news.",
			"صور، منشورات، فيديوهات وريلز. نظرتك تصنع الخبر."
		],
		tag: [
			"À LA UNE",
			"ON THE RECORD",
			"آخر الأخبار"
		],
		stamp: "▶ LIVE"
	},
	{
		art: location_art_default,
		alt: [
			"Une carte et un repère corail",
			"A map and a coral pin",
			"خريطة ودبوس موقع"
		],
		label: [
			"LES GRANDES HISTOIRES SONT AUSSI LOCALES.",
			"BIG STORIES HAPPEN CLOSE TO HOME.",
			"الحكايات الكبيرة تبدأ بقربك."
		],
		title: [
			"Tout près.\nTout se passe.",
			"Right here.\nRight now.",
			"هنا بقربك.\nكل شيء يحدث."
		],
		copy: [
			"Les événements de votre quartier. Sur une seule carte.",
			"Your neighborhood’s events. All on one map.",
			"أحداث حيّك. على خريطة واحدة."
		],
		tag: [
			"DANS VOTRE QUARTIER",
			"IN YOUR NEIGHBORHOOD",
			"في حيّك"
		],
		stamp: "↗ LOCAL"
	},
	{
		art: community_art_default,
		alt: [
			"Des mains et des bulles de conversation",
			"Hands and conversation bubbles",
			"أيادٍ وفقاعات محادثة"
		],
		label: [
			"DES VOIX, PAS DES ÉCHOS.",
			"REAL VOICES. REAL CONNECTIONS.",
			"أصوات حقيقية. تواصل حقيقي."
		],
		title: [
			"On en parle.\nEntre voisins.",
			"More voices.\nCloser together.",
			"لنتحدث.\nبين الجيران."
		],
		copy: [
			"Échangez entre citoyens. Une conversation change tout.",
			"Chat with fellow citizens. A conversation changes everything.",
			"تواصل مع أهل حيّك. محادثة واحدة تغيّر الكثير."
		],
		tag: [
			"LA CONVERSATION EST OUVERTE",
			"THE CONVERSATION IS OPEN",
			"الحوار مفتوح"
		],
		stamp: "↔ TOGETHER"
	}
];
function Onboarding() {
	const { step, lang } = Route$13.useSearch();
	const navigate = useNavigate();
	const { leaving, transition } = useFlowMotion(step);
	const touchX = (0, import_react.useRef)(null);
	const guide = guides[step - 1] ?? guides[0];
	if (!guide) return null;
	const i = lang === "AR" ? 2 : lang === "EN" ? 1 : 0;
	const go = (next) => transition(() => {
		if (next < 1) {
			navigate({
				to: "/language",
				search: { lang }
			});
			return;
		}
		if (next > 3) {
			navigate({
				to: "/location",
				search: { lang }
			});
			return;
		}
		navigate({
			to: "/onboarding",
			search: {
				step: next,
				lang
			},
			replace: true
		});
	}, next > step ? "next" : "exit");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IntroShell, {
		lang,
		index: step + 1,
		leaving,
		back: () => go(step - 1),
		skip: () => go(4),
		footer: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			variant: "editorial",
			disabled: leaving,
			onClick: () => go(step + 1),
			children: [step === 3 ? words(lang, "C’est parti", "Let’s go", "هيا بنا") : words(lang, "Suivant", "Next", "التالي"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
		}) }),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "guide-touch-area",
			onTouchStart: (event) => {
				touchX.current = event.touches[0]?.clientX ?? null;
			},
			onTouchEnd: (event) => {
				const end = event.changedTouches[0]?.clientX;
				if (touchX.current !== null && end !== void 0 && Math.abs(touchX.current - end) > 50) go(step + (touchX.current > end !== (lang === "AR") ? 1 : -1));
				touchX.current = null;
			},
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditionArt, {
				src: guide.art,
				alt: guide.alt[i] ?? "",
				tag: guide.tag[i] ?? "",
				secondary: guide.stamp
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "edition-copy",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "edition-kicker",
						children: guide.label[i]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [guide.title[i], /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "." })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "edition-description",
						children: guide.copy[i]
					})
				]
			})]
		})
	});
}
//#endregion
export { Onboarding as component };
