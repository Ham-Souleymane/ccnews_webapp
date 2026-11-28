import { i as __toESM } from "../_runtime.mjs";
import { a as useNews } from "./store-Bax9hJsw.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { _t as Check } from "../_libs/lucide-react.mjs";
import { x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { S as Button, a as Route$16, x as words } from "./router-BiBpQTIU.mjs";
import { t as login_art_default } from "./login-art-OlafI1yH.mjs";
import { n as IntroShell, r as useFlowMotion, t as EditionArt } from "./intro-shell-i9IxUN5X.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/language-B7RftFOb.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function LanguagePage() {
	const search = Route$16.useSearch();
	const [lang, setLang] = (0, import_react.useState)(search.lang);
	const { setLocale } = useNews();
	const navigate = useNavigate();
	const { leaving, transition } = useFlowMotion("language");
	(0, import_react.useEffect)(() => {
		setLocale(lang === "AR" ? "ar" : lang === "EN" ? "en" : "fr");
	}, [lang, setLocale]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IntroShell, {
		lang,
		leaving,
		index: 1,
		footer: null,
		hideHeaderLine: true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditionArt, {
				src: login_art_default,
				alt: words(lang, "Le journal C.C.NEWS en mouvement", "The C.C.NEWS newspaper in motion", "صحيفة سي سي نيوز"),
				tag: "BONJOUR. HELLO. مرحباً."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "edition-copy",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "edition-kicker",
					children: words(lang, "UN MONDE. VOS MOTS.", "ONE WORLD. YOUR WORDS.", "عالم واحد. كلماتك.")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [words(lang, "Votre langue.\nVotre regard.", "Your language.\nYour perspective.", "لغتك.\nوجهة نظرك."), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "✳" })] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "language-options",
				role: "group",
				"aria-label": "Language",
				children: [
					{
						code: "FR",
						name: "Français",
						detail: "Bonjour"
					},
					{
						code: "EN",
						name: "English",
						detail: "Hello"
					},
					{
						code: "AR",
						name: "العربية",
						detail: "مرحباً"
					}
				].map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "quiet",
					disabled: leaving,
					className: `language-option ${lang === option.code ? "selected" : ""}`,
					"aria-pressed": lang === option.code,
					onClick: () => {
						setLang(option.code);
						transition(() => {
							navigate({
								to: "/onboarding",
								search: {
									step: 1,
									lang: option.code
								}
							});
						}, "next");
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LanguageFlag, { code: option.code }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "language-name",
							children: [option.name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: option.detail })]
						}),
						lang === option.code ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "language-radio" })
					]
				}, option.code))
			})
		]
	});
}
function LanguageFlag({ code }) {
	if (code === "AR") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "language-flag",
		"aria-label": "Saudi Arabia",
		children: "🇸🇦"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		className: "language-flag-art",
		viewBox: "0 0 30 20",
		"aria-hidden": "true",
		children: code === "FR" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "flag-paper",
				d: "M0 0h30v20H0z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "flag-blue",
				d: "M0 0h10v20H0z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "flag-red",
				d: "M20 0h10v20H20z"
			})
		] }) : code === "EN" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "flag-blue",
				d: "M0 0h30v20H0z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "flag-white-stroke",
				d: "m0 0 30 20M30 0 0 20"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "flag-red-stroke",
				d: "m0 0 30 20M30 0 0 20"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "flag-paper",
				d: "M12 0h6v20h-6zM0 7h30v6H0z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "flag-red",
				d: "M13.5 0h3v20h-3zM0 8.5h30v3H0z"
			})
		] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "flag-paper",
				d: "M0 0h30v20H0z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "flag-green",
				d: "M0 0h15v20H0z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "flag-red",
				d: "M19 4a6 6 0 1 0 0 12 5 5 0 1 1 0-12Z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				className: "flag-red",
				d: "m19 7 1 2 2 .3-1.5 1.4.3 2-1.8-1-1.8 1 .3-2L16 9.3l2-.3Z"
			})
		] })
	});
}
//#endregion
export { LanguagePage as component };
