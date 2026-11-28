import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { S as Button, b as playSound } from "./router-BiBpQTIU.mjs";
import { t as login_art_default } from "./login-art-OlafI1yH.mjs";
import { n as stories_art_default, t as community_art_default } from "./community-art-D5MkSABa.mjs";
import { t as location_art_default } from "./location-art-N5F15NCu.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/intro-BgpL0Jkr.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var FLOW_ART = [
	login_art_default,
	stories_art_default,
	community_art_default,
	location_art_default
];
var kept = [];
/** Downloads and decodes every illustration so later screens show them instantly. */
function preloadFlowArt() {
	if (typeof window === "undefined") return Promise.resolve();
	return Promise.all(FLOW_ART.map((src) => new Promise((resolve) => {
		const img = new Image();
		img.decoding = "async";
		img.src = src;
		kept.push(img);
		const done = () => resolve();
		if (img.decode) img.decode().then(done, done);
		else {
			img.onload = done;
			img.onerror = done;
		}
	}))).then(() => void 0);
}
function Intro() {
	const navigate = useNavigate();
	const [leaving, setLeaving] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		let cancelled = false;
		let timer = 0;
		const minimum = new Promise((resolve) => {
			window.setTimeout(resolve, 2400);
		});
		const cap = new Promise((resolve) => {
			window.setTimeout(resolve, 8e3);
		});
		Promise.race([Promise.all([minimum, preloadFlowArt()]), cap]).then(() => {
			if (cancelled) return;
			setLeaving(true);
			timer = window.setTimeout(() => {
				navigate({
					to: "/language",
					search: { lang: "FR" },
					replace: true
				});
			}, 450);
		});
		return () => {
			cancelled = true;
			window.clearTimeout(timer);
		};
	}, [navigate]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: `intro-page cinematic-intro ${leaving ? "is-leaving" : ""}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "intro-content",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "intro-edition",
						children: "LE MONDE. VOTRE REGARD."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "intro-wordmark",
						children: [
							"C",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "." }),
							"C",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "." }),
							"NEWS"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: login_art_default,
						alt: "Le journal C.C.NEWS prend son envol"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "L’actualité commence avec vous." })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "intro-loader",
				role: "status",
				"aria-label": "Ouverture de C.C.NEWS",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "quiet",
				className: "intro-footer",
				onClick: () => {
					playSound("enter");
					setLeaving(true);
					window.setTimeout(() => {
						navigate({
							to: "/language",
							search: { lang: "FR" },
							replace: true
						});
					}, 420);
				},
				children: "WORLDWIDE NEWS · LOCAL VOICES →"
			})
		]
	});
}
//#endregion
export { Intro as component };
