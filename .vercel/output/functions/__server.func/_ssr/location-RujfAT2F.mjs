import { i as __toESM } from "../_runtime.mjs";
import { a as useNews } from "./store-Bax9hJsw.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { B as LocateFixed, L as MapPin, Ot as ArrowRight, V as LoaderCircle, _t as Check, t as X } from "../_libs/lucide-react.mjs";
import LocationPicker, { t as reverseAddress } from "./LocationPicker-Bf3ejoOm.mjs";
import { x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { S as Button, b as playSound, i as Route$15, x as words } from "./router-BiBpQTIU.mjs";
import { t as location_art_default } from "./location-art-N5F15NCu.mjs";
import { n as IntroShell, r as useFlowMotion, t as EditionArt } from "./intro-shell-i9IxUN5X.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/location-RujfAT2F.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Location() {
	const { lang } = Route$15.useSearch();
	const { grantLocation, coordinates } = useNews();
	const navigate = useNavigate();
	const { leaving, transition } = useFlowMotion("location");
	const [completed, setCompleted] = (0, import_react.useState)(false);
	const [state, setState] = (0, import_react.useState)("idle");
	const [message, setMessage] = (0, import_react.useState)("");
	const [manual, setManual] = (0, import_react.useState)(false);
	const [city, setCity] = (0, import_react.useState)("");
	const [selectedCoords, setSelectedCoords] = (0, import_react.useState)({
		lat: 0,
		lng: 0
	});
	(0, import_react.useEffect)(() => {
		if (coordinates) setSelectedCoords({
			lat: coordinates.latitude,
			lng: coordinates.longitude
		});
	}, [coordinates]);
	const mounted = (0, import_react.useRef)(true);
	(0, import_react.useEffect)(() => {
		mounted.current = true;
		return () => {
			mounted.current = false;
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!completed) return;
		const timer = window.setTimeout(() => {
			navigate({ to: "/" });
		}, 700);
		return () => window.clearTimeout(timer);
	}, [completed, navigate]);
	const t = (fr, en, ar) => words(lang, fr, en, ar);
	const resolveAddress = async (latitude, longitude) => {
		try {
			const place = await reverseAddress(latitude, longitude, lang === "fr" ? "fr" : lang === "ar" ? "ar" : "en");
			if (place?.address) {
				setCity(place.address);
				return place.address;
			}
		} catch {}
		const fallback = lang === "fr" ? "Votre position actuelle" : lang === "ar" ? "موقعك الحالي" : "Your current location";
		setCity(fallback);
		return fallback;
	};
	const locate = async () => {
		playSound("tap");
		setState("loading");
		setMessage("");
		try {
			const nextCoords = await grantLocation();
			if (!mounted.current) return;
			setSelectedCoords({
				lat: nextCoords.latitude,
				lng: nextCoords.longitude
			});
			await resolveAddress(nextCoords.latitude, nextCoords.longitude);
			setManual(false);
			setState("success");
			playSound("enter");
			setMessage(t("Position détectée. Vous êtes au bon endroit.", "Location found. You’re in the right place.", "تم تحديد موقعك. أنت في المكان الصحيح."));
		} catch (error) {
			if (!mounted.current) return;
			setState("error");
			const code = typeof error === "object" && error !== null && "code" in error ? error.code : 2;
			setMessage(code === 1 ? t("Accès refusé. Autorisez la localisation dans votre navigateur ou entrez votre ville.", "Permission denied. Allow location in your browser or enter your city.", "تم رفض الإذن. اسمح بالموقع من المتصفح أو أدخل مدينتك.") : code === 3 ? t("Recherche trop longue. Réessayez ou entrez votre ville.", "Location timed out. Try again or enter your city.", "انتهت مهلة البحث. حاول مجدداً أو أدخل مدينتك.") : t("Position indisponible. Vous pouvez entrer votre ville.", "Location unavailable. You can enter your city.", "الموقع غير متاح. يمكنك إدخال مدينتك."));
		}
	};
	const finish = (sound) => {
		playSound(sound);
		setManual(false);
		setCompleted(true);
		try {
			window.localStorage.setItem("ccnews.intro-complete", "true");
		} catch {}
	};
	const saveCity = (event) => {
		event.preventDefault();
		const finalCity = city.trim();
		if (!finalCity) return;
		playSound("enter");
		setManual(false);
		setState("success");
		setMessage(t("Ville choisie : ", "Selected city: ", "المدينة المختارة: ") + finalCity);
		try {
			window.localStorage.setItem("ccnews.location", JSON.stringify({
				...selectedCoords,
				address: finalCity
			}));
		} catch {}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IntroShell, {
		lang,
		leaving,
		index: 5,
		back: () => transition(() => {
			navigate({
				to: "/onboarding",
				search: {
					step: 3,
					lang
				}
			});
		}),
		footer: completed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "location-complete",
			role: "status",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}), t("Vous êtes prêt.", "You’re all set.", "أنت جاهز.")]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "editorial",
				disabled: state === "loading" || leaving,
				onClick: state === "success" ? () => finish("success") : locate,
				children: [state === "loading" ? t("Localisation…", "Finding you…", "جارٍ تحديد الموقع…") : state === "success" ? t("Continuer", "Continue", "متابعة") : t("Activer ma localisation", "Enable my location", "تفعيل موقعي"), state === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "location-spinner" }) : state === "success" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocateFixed, {})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "quiet",
				className: "manual-location-button",
				disabled: state === "loading",
				onClick: () => {
					playSound("tap");
					if (coordinates) setSelectedCoords({
						lat: coordinates.latitude,
						lng: coordinates.longitude
					});
					setManual(true);
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {}), t("Choisir ma ville", "Enter my city", "أدخل مدينتي")]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "quiet",
				className: "location-skip",
				disabled: state === "loading",
				onClick: () => finish("exit"),
				children: t("Pas maintenant", "Not now", "ليس الآن")
			})
		] }),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditionArt, {
				src: location_art_default,
				alt: t("Une carte sur une main bleue", "A neighborhood map held by a blue hand", "خريطة حيّ على يد زرقاء"),
				tag: t("ICI, C’EST CHEZ VOUS.", "THIS IS YOUR PLACE.", "هنا مكانك."),
				secondary: "↗ LOCAL"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "edition-copy",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "edition-kicker",
						children: t("LE MONDE À VOTRE PORTE.", "THE WORLD AT YOUR DOOR.", "العالم عند بابك.")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [t("Votre quartier.\nVotre édition.", "Your place.\nYour edition.", "حيّك.\nإصدارك."), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "." })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "edition-description",
						children: t("Les nouvelles et les événements, au plus près.", "News and events, closer to you.", "الأخبار والأحداث، أقرب إليك.")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "edition-privacy",
						children: t("Avec votre accord. Jamais publiée.", "Your choice. Never made public.", "بإذنك فقط. لا يُنشر موقعك.")
					}),
					message && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "edition-status",
						role: state === "error" ? "alert" : "status",
						children: [state === "success" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 14 }), message]
					})
				]
			}),
			manual && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "manual-backdrop",
				onClick: (event) => {
					if (event.target === event.currentTarget) setManual(false);
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "manual-dialog",
					role: "dialog",
					"aria-modal": "true",
					"aria-labelledby": "manual-title",
					onKeyDown: (event) => {
						if (event.key === "Escape") setManual(false);
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "quiet",
							size: "icon",
							className: "manual-close",
							"aria-label": t("Fermer", "Close", "إغلاق"),
							onClick: () => setManual(false),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mb-2 flex flex-col gap-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "-mx-2 overflow-hidden rounded-[18px] border border-[color:var(--edition-hairline)] bg-[var(--card)] p-0 shadow-[var(--edition-shadow)]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationPicker, {
									lng: selectedCoords.lng,
									lat: selectedCoords.lat,
									onChange: (coordinates) => setSelectedCoords(coordinates),
									onAddressChange: (address) => {
										setCity(address);
										setManual(false);
										setState("success");
										setMessage(t("Adresse sélectionnée : ", "Address selected: ", "العنوان المختار: ") + address);
									},
									className: "h-[230px] w-full rounded-[18px]"
								})
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							id: "manual-title",
							children: t("Où est votre monde ?", "Where’s your world?", "أين عالمك؟")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: saveCity,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "city",
									children: t("Ville ou quartier", "City or neighborhood", "المدينة أو الحيّ")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									autoFocus: true,
									id: "city",
									autoComplete: "address-level2",
									required: true,
									value: city,
									onChange: (event) => setCity(event.target.value),
									placeholder: t("Paris, Belleville…", "London, Shoreditch…", "مدينتك أو حيّك…")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "editorial",
									type: "submit",
									disabled: !city.trim(),
									className: "mt-4 w-full",
									children: [t("Choisir cette ville", "Use this city", "اختيار هذه المدينة"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
								})
							]
						})
					]
				})
			})
		]
	});
}
//#endregion
export { Location as component };
