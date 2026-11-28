import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { Ot as ArrowRight, kt as ArrowLeft } from "../_libs/lucide-react.mjs";
import { S as Button, b as playSound, x as words } from "./router-BiBpQTIU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/intro-shell-i9IxUN5X.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function useFlowMotion(identity) {
	const [leaving, setLeaving] = (0, import_react.useState)(false);
	const timer = (0, import_react.useRef)(void 0);
	const busy = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		setLeaving(false);
		busy.current = false;
		return () => {
			clearTimeout(timer.current);
		};
	}, [identity]);
	const transition = (next, sound = "exit") => {
		if (busy.current) return;
		busy.current = true;
		playSound(sound);
		setLeaving(true);
		timer.current = setTimeout(() => {
			next();
			playSound("enter");
		}, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 420);
	};
	return {
		leaving,
		transition
	};
}
function IntroShell({ lang, leaving, children, footer, back, skip, index, hideHeaderLine = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `edition-page ${leaving ? "is-leaving" : ""}`,
		dir: lang === "AR" ? "rtl" : "ltr",
		lang: lang === "AR" ? "ar" : lang === "EN" ? "en" : "fr",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
				className: hideHeaderLine ? "grid grid-cols-[minmax(0,1fr)_auto] items-center" : "edition-nav",
				children: [back ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "quiet",
					size: "icon",
					"aria-label": words(lang, "Précédent", "Previous", "السابق"),
					onClick: back,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), skip ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "quiet",
					onClick: skip,
					children: [words(lang, "Passer", "Skip", "تخطي"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "edition-stage",
				children
			}, index),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "edition-actions",
				children: footer
			})
		]
	});
}
function EditionArt({ src, alt, tag, secondary }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "edition-art",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "art-orbit",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "art-arrival",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src,
					alt,
					fetchPriority: "high"
				})
			}),
			tag && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "art-caption",
				children: tag
			}),
			secondary && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "art-stamp",
				children: secondary
			})
		]
	});
}
//#endregion
export { IntroShell as n, useFlowMotion as r, EditionArt as t };
