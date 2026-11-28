import { i as __toESM } from "../_runtime.mjs";
import { a as useNews } from "./store-Bax9hJsw.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { At as ArrowDown, Dt as ArrowUpRight, L as MapPin, P as MessageSquareText, U as ListChecks, V as LoaderCircle, W as Leaf, _t as Check, at as CloudSun, b as Send, bt as CalendarDays, ct as CloudLightning, f as Sun, i as Video, it as Cloud, l as ThumbsUp, lt as CloudFog, m as Sparkles, ot as CloudSnow, q as Image, st as CloudRain, u as ThumbsDown, w as Plus } from "../_libs/lucide-react.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { S as Button, c as FollowButton, d as Reveal, l as IconButton, o as Avatar } from "./router-BiBpQTIU.mjs";
import { t as Post } from "./Post-DTMpcRS7.mjs";
import { t as usePullToRefresh } from "./use-pull-to-refresh-zECw7p4m.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-b6SrxABW.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var copy = {
	fr: {
		direction: "ltr",
		badge: "VOTRE QUARTIER",
		yesNo: "Plus d’initiatives locales ?",
		yes: "Oui",
		no: "Pas vraiment",
		voted: "Merci, votre vote est enregistré.",
		topicsTitle: "À découvrir",
		topics: [
			"Quartier",
			"Bons plans",
			"Histoires",
			"Associations"
		],
		saveTopics: "Valider",
		savedTopics: "Choix enregistrés.",
		opinionTitle: "Votre avis",
		opinionHint: "Une idée ?",
		placeholder: "Écrivez ici…",
		send: "Envoyer",
		sent: "Merci, votre voix compte.",
		chooseTopic: "Choisissez au moins un sujet.",
		writeOpinion: "Écrivez quelques mots avant l’envoi.",
		completionLoading: "Enregistrement de vos réponses…",
		completionSuccess: "Merci, vos réponses ont bien été envoyées."
	},
	en: {
		direction: "ltr",
		surveyLabel: "Community survey",
		badge: "YOUR NEIGHBORHOOD, YOUR VOICE",
		intro: "Help us tell the stories that matter where you live.",
		steps: [
			"Quick vote",
			"More of",
			"Your idea"
		],
		yesNo: "More local initiatives?",
		yes: "Yes",
		no: "Not really",
		voted: "Thanks, your vote is recorded.",
		topicsTitle: "Discover",
		topics: [
			"Neighborhood",
			"Local tips",
			"Good news",
			"Community"
		],
		saveTopics: "Save",
		savedTopics: "Choices saved.",
		opinionTitle: "Your voice",
		opinionHint: "An idea?",
		placeholder: "Write here…",
		send: "Send",
		sent: "Thanks, your voice matters.",
		chooseTopic: "Choose at least one topic.",
		writeOpinion: "Add a few words before sending.",
		completionLoading: "Saving your answers…",
		completionSuccess: "Thank you, your answers have been submitted."
	},
	ar: {
		direction: "rtl",
		surveyLabel: "استطلاع مجتمعي",
		badge: "حيّك، صوتك",
		intro: "ساعدنا على رواية ما يهمّك بالقرب منك.",
		steps: [
			"تصويت سريع",
			"المزيد من",
			"رأيك"
		],
		yesNo: "مبادرات محلية أكثر؟",
		yes: "نعم",
		no: "ليس كثيرًا",
		voted: "شكرًا، تم تسجيل صوتك.",
		topicsTitle: "اكتشف",
		topics: [
			"الحي",
			"نصائح",
			"أخبار جيدة",
			"مبادرات"
		],
		saveTopics: "حفظ",
		savedTopics: "تم الحفظ.",
		opinionTitle: "رأيك",
		opinionHint: "فكرة؟",
		placeholder: "اكتب هنا…",
		send: "إرسال",
		sent: "شكرًا، صوتك مهم.",
		chooseTopic: "اختر موضوعًا واحدًا على الأقل.",
		writeOpinion: "اكتب بضع كلمات قبل الإرسال.",
		completionLoading: "جارٍ حفظ إجاباتك…",
		completionSuccess: "شكرًا، تم إرسال إجاباتك بنجاح."
	}
};
var topicIcons = [
	Leaf,
	Sparkles,
	ThumbsUp,
	MessageSquareText
];
function SurveyCard({ locale }) {
	const [vote, setVote] = (0, import_react.useState)(null);
	const [topics, setTopics] = (0, import_react.useState)([]);
	const [topicsSaved, setTopicsSaved] = (0, import_react.useState)(false);
	const [opinion, setOpinion] = (0, import_react.useState)("");
	const [opinionSent, setOpinionSent] = (0, import_react.useState)(false);
	const [voteNotice, setVoteNotice] = (0, import_react.useState)("");
	const [topicsNotice, setTopicsNotice] = (0, import_react.useState)("");
	const [opinionNotice, setOpinionNotice] = (0, import_react.useState)("");
	const [completion, setCompletion] = (0, import_react.useState)("idle");
	const text = copy[locale];
	const isComplete = Boolean(vote && topicsSaved && opinionSent);
	(0, import_react.useEffect)(() => {
		if (!isComplete) return;
		setCompletion("loading");
		const successTimer = window.setTimeout(() => setCompletion("success"), 850);
		const removeTimer = window.setTimeout(() => setCompletion("done"), 2200);
		return () => {
			window.clearTimeout(successTimer);
			window.clearTimeout(removeTimer);
		};
	}, [isComplete]);
	if (completion === "done") return null;
	const toggleTopic = (topic) => {
		setTopics((selected) => selected.includes(topic) ? selected.filter((item) => item !== topic) : [...selected, topic]);
		setTopicsSaved(false);
		setTopicsNotice("");
	};
	const saveTopics = () => {
		if (!topics.length) {
			setTopicsNotice(text.chooseTopic);
			return;
		}
		setTopicsSaved(true);
		setTopicsNotice(text.savedTopics);
	};
	const sendOpinion = () => {
		if (!opinion.trim()) {
			setOpinionNotice(text.writeOpinion);
			return;
		}
		setOpinionSent(true);
		setOpinionNotice(text.sent);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		"aria-busy": completion === "loading",
		className: `community-survey${completion === "success" ? " community-survey--success" : ""}`,
		dir: text.direction,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "community-survey__tile community-survey__tile--vote",
				"aria-live": "polite",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "community-survey__badge",
						children: text.badge
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: text.yesNo }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "community-survey__vote",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							"aria-pressed": vote === "yes",
							className: vote === "yes" ? "is-selected" : "",
							onClick: () => {
								setVote("yes");
								setVoteNotice(text.voted);
							},
							type: "button",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThumbsUp, {}), text.yes]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							"aria-pressed": vote === "no",
							className: vote === "no" ? "is-selected" : "",
							onClick: () => {
								setVote("no");
								setVoteNotice(text.voted);
							},
							type: "button",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThumbsDown, {}), text.no]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "community-survey__notice",
						role: "status",
						children: voteNotice
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "community-survey__illustration",
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThumbsUp, {})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "community-survey__tile community-survey__tile--topics",
				"aria-label": text.topicsTitle,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "community-survey__tile-copy",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: text.topicsTitle }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: "community-survey__submit",
							onClick: saveTopics,
							type: "button",
							children: [topicsSaved ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListChecks, {}), text.saveTopics]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "community-survey__topics",
						children: text.topics.map((topic, index) => {
							const TopicIcon = topicIcons[index];
							const selected = topics.includes(topic);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								"aria-pressed": selected,
								className: selected ? "is-selected" : "",
								onClick: () => toggleTopic(topic),
								type: "button",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TopicIcon, {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: topic }),
									selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "community-survey__topic-check" })
								]
							}, topic);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "community-survey__notice",
						role: "status",
						children: topicsNotice
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "community-survey__tile community-survey__tile--opinion",
				"aria-label": text.opinionTitle,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "community-survey__tile-copy",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: text.opinionTitle }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "community-survey__hint",
								htmlFor: "community-survey-opinion",
								children: text.opinionHint
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								id: "community-survey-opinion",
								maxLength: 160,
								onChange: (event) => {
									setOpinion(event.target.value.split("\n").slice(0, 2).join("\n"));
									setOpinionSent(false);
									setOpinionNotice("");
								},
								placeholder: text.placeholder,
								rows: 1,
								value: opinion
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "community-survey__submit",
								onClick: sendOpinion,
								type: "button",
								children: [opinionSent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {}), text.send]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "community-survey__illustration",
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquareText, {})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "community-survey__notice",
						role: "status",
						children: opinionNotice
					})
				]
			}),
			completion !== "idle" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "community-survey__completion",
				role: "status",
				"aria-live": "polite",
				children: [completion === "loading" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { "aria-hidden": "true" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { "aria-hidden": "true" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: completion === "loading" ? text.completionLoading : text.completionSuccess })]
			})
		]
	});
}
var prayerNames = {
	fr: {
		Fajr: "Sobh",
		Dhuhr: "Dohr",
		Asr: "Asr",
		Maghrib: "Maghreb",
		Isha: "Icha"
	},
	en: {
		Fajr: "Fajr",
		Dhuhr: "Dhuhr",
		Asr: "Asr",
		Maghrib: "Maghrib",
		Isha: "Isha"
	},
	ar: {
		Fajr: "الفجر",
		Dhuhr: "الظهر",
		Asr: "العصر",
		Maghrib: "المغرب",
		Isha: "العشاء"
	}
};
var prayerOrder = [
	"Fajr",
	"Dhuhr",
	"Asr",
	"Maghrib",
	"Isha"
];
function localeTag(locale) {
	return locale === "fr" ? "fr-FR" : locale === "ar" ? "ar" : "en-GB";
}
function timeZoneCity(timeZone) {
	return timeZone.split("/").at(-1)?.replaceAll("_", " ") ?? "";
}
function weatherCopy(code, t) {
	if (code === 0) return {
		label: t("weatherClear"),
		Icon: Sun
	};
	if (code <= 3) return {
		label: t("weatherCloudy"),
		Icon: CloudSun
	};
	if (code <= 48) return {
		label: t("weatherFog"),
		Icon: CloudFog
	};
	if (code <= 67 || code >= 80 && code <= 82) return {
		label: t("weatherRain"),
		Icon: CloudRain
	};
	if (code <= 77 || code >= 85 && code <= 86) return {
		label: t("weatherSnow"),
		Icon: CloudSnow
	};
	if (code >= 95) return {
		label: t("weatherStorm"),
		Icon: CloudLightning
	};
	return {
		label: t("weatherCloudy"),
		Icon: Cloud
	};
}
function LocalDayWidget({ loading = false }) {
	const { locale, t, coordinates, locationStatus, requestLocation } = useNews();
	const [now, setNow] = (0, import_react.useState)(() => /* @__PURE__ */ new Date());
	const [timeZone, setTimeZone] = (0, import_react.useState)(() => Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC");
	const [place, setPlace] = (0, import_react.useState)("");
	const [weather, setWeather] = (0, import_react.useState)(null);
	const [prayers, setPrayers] = (0, import_react.useState)(null);
	const [dailyDataLoading, setDailyDataLoading] = (0, import_react.useState)(true);
	const [expanded, setExpanded] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const timer = window.setInterval(() => setNow(/* @__PURE__ */ new Date()), 1e3);
		return () => window.clearInterval(timer);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!coordinates) return;
		let activeController = null;
		let countryCode = "";
		const { latitude, longitude } = coordinates;
		const refreshData = async (resolvePlace = false) => {
			setDailyDataLoading(true);
			activeController?.abort();
			const controller = new AbortController();
			activeController = controller;
			if (resolvePlace) {
				const reverseUrl = new URL("https://api.bigdatacloud.net/data/reverse-geocode-client");
				reverseUrl.searchParams.set("latitude", String(latitude));
				reverseUrl.searchParams.set("longitude", String(longitude));
				reverseUrl.searchParams.set("localityLanguage", locale);
				try {
					const response = await fetch(reverseUrl, { signal: controller.signal });
					if (response.ok) {
						const result = await response.json();
						setPlace(result.city || result.locality || result.principalSubdivision || "");
						countryCode = result.countryCode ?? "";
					}
				} catch {
					if (controller.signal.aborted) return;
				}
			}
			if (controller.signal.aborted) return;
			const method = countryCode === "FR" ? 12 : ["CA", "US"].includes(countryCode) ? 2 : 3;
			const weatherUrl = new URL("https://api.open-meteo.com/v1/forecast");
			weatherUrl.searchParams.set("latitude", String(latitude));
			weatherUrl.searchParams.set("longitude", String(longitude));
			weatherUrl.searchParams.set("current", "temperature_2m,weather_code");
			weatherUrl.searchParams.set("timezone", "auto");
			const prayerUrl = new URL("https://api.aladhan.com/v1/timings");
			prayerUrl.searchParams.set("latitude", String(latitude));
			prayerUrl.searchParams.set("longitude", String(longitude));
			prayerUrl.searchParams.set("method", String(method));
			const [weatherResult, prayerResult] = await Promise.allSettled([fetch(weatherUrl, { signal: controller.signal }).then(async (result) => {
				if (!result.ok) throw new Error("Weather unavailable");
				return await result.json();
			}), fetch(prayerUrl, { signal: controller.signal }).then(async (result) => {
				if (!result.ok) throw new Error("Prayer times unavailable");
				return await result.json();
			})]);
			if (controller.signal.aborted) return;
			if (weatherResult.status === "fulfilled" && weatherResult.value.current) {
				const current = weatherResult.value.current;
				if (typeof current.temperature_2m === "number" && typeof current.weather_code === "number") setWeather({
					temperature: current.temperature_2m,
					code: current.weather_code
				});
				if (weatherResult.value.timezone) setTimeZone(weatherResult.value.timezone);
			}
			if (prayerResult.status === "fulfilled" && prayerResult.value.data?.timings) {
				const data = prayerResult.value.data;
				setPrayers({
					...data.timings,
					...data.meta?.timezone ? { timezone: data.meta.timezone } : {}
				});
				if (data.meta?.timezone) setTimeZone(data.meta.timezone);
			}
			setDailyDataLoading(false);
		};
		refreshData(true);
		const refreshTimer = window.setInterval(() => void refreshData(), 9e5);
		const refreshWhenVisible = () => {
			if (document.visibilityState === "visible") refreshData();
		};
		window.addEventListener("focus", refreshWhenVisible);
		document.addEventListener("visibilitychange", refreshWhenVisible);
		return () => {
			activeController?.abort();
			window.clearInterval(refreshTimer);
			window.removeEventListener("focus", refreshWhenVisible);
			document.removeEventListener("visibilitychange", refreshWhenVisible);
		};
	}, [coordinates, locale]);
	const format = (options, tag = localeTag(locale)) => new Intl.DateTimeFormat(tag, {
		...options,
		timeZone
	});
	const localTime = format({
		hour: "2-digit",
		minute: "2-digit",
		hourCycle: "h23"
	}).format(now);
	const localDate = format({
		weekday: "long",
		day: "numeric",
		month: "long",
		year: "numeric"
	}).format(now);
	const hijriDate = format({
		day: "numeric",
		month: "long"
	}, `${localeTag(locale)}-u-ca-islamic-umalqura`).format(now);
	const locationName = place || timeZoneCity(timeZone) || t("localTime");
	const scheduleTimeZone = prayers?.timezone || timeZone;
	const clockParts = new Intl.DateTimeFormat("en-GB", {
		timeZone: scheduleTimeZone,
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
		hourCycle: "h23"
	}).formatToParts(now);
	const currentSeconds = (Number(clockParts.find((part) => part.type === "hour")?.value ?? 0) * 60 + Number(clockParts.find((part) => part.type === "minute")?.value ?? 0)) * 60 + Number(clockParts.find((part) => part.type === "second")?.value ?? 0);
	const prayerEntries = prayerOrder.flatMap((name) => {
		const match = (prayers?.[name])?.match(/(\d{1,2}):(\d{2})/);
		return match ? [{
			name,
			value: `${(match[1] ?? "0").padStart(2, "0")}:${match[2] ?? "00"}`,
			seconds: (Number(match[1] ?? 0) * 60 + Number(match[2] ?? 0)) * 60
		}] : [];
	});
	const nextPrayer = prayerEntries.find((prayer) => prayer.seconds > currentSeconds) ?? prayerEntries[0];
	const secondsToPrayer = nextPrayer ? (nextPrayer.seconds > currentSeconds ? nextPrayer.seconds : nextPrayer.seconds + 86400) - currentSeconds : 0;
	const countdownHours = Math.floor(secondsToPrayer / 3600);
	const countdownMinutes = Math.floor(secondsToPrayer % 3600 / 60);
	const weatherDetails = weather ? weatherCopy(weather.code, t) : null;
	const WeatherIcon = weatherDetails?.Icon;
	const dailyDataPending = locationStatus === "pending" || locationStatus === "granted" && dailyDataLoading;
	if (loading) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "local-day-widget local-day-widget--loading",
		"aria-label": t("dailyInfo"),
		"aria-busy": "true",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "local-day-top",
			"aria-hidden": "true",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "local-day-clock",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "local-day-skeleton local-day-skeleton--label" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "local-day-skeleton local-day-skeleton--time" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "local-day-skeleton local-day-skeleton--date" })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "local-day-place",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "local-day-skeleton local-day-skeleton--place" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "local-day-skeleton local-day-skeleton--hijri" })]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "local-day-bottom",
			"aria-hidden": "true",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "local-day-prayer",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "local-day-skeleton local-day-skeleton--prayer-label" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "local-day-skeleton local-day-skeleton--prayer" })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "local-day-weather",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "local-day-skeleton local-day-skeleton--weather-icon" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "local-day-skeleton local-day-skeleton--weather" })]
			})]
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "local-day-widget",
		"aria-label": t("dailyInfo"),
		"aria-busy": dailyDataPending,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "local-day-top",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "local-day-clock",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "local-day-eyebrow",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "local-day-live-dot" }), t("localTime")]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
							className: "local-day-time",
							children: localTime
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "local-day-date",
							children: localDate
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "local-day-place",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { "aria-hidden": "true" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: locationName }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { "aria-hidden": "true" }), hijriDate] })
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "local-day-bottom",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "local-day-prayer",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "local-day-eyebrow",
						children: t("nextPrayer")
					}), nextPrayer ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "local-day-prayer-value",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: prayerNames[locale][nextPrayer.name] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: nextPrayer.value }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
								countdownHours,
								" ",
								t("hoursShort"),
								" ",
								countdownMinutes,
								" ",
								t("minutesShort")
							] })
						]
					}) : dailyDataPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "local-day-skeleton local-day-skeleton-prayer",
						"aria-hidden": "true"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "local-day-unavailable",
						children: t("prayerUnavailable")
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "local-day-weather",
					children: weather && weatherDetails && WeatherIcon ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WeatherIcon, { "aria-hidden": "true" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [Math.round(weather.temperature), "°"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: weatherDetails.label })] })] }) : dailyDataPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "local-day-skeleton local-day-skeleton-weather",
						"aria-hidden": "true"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "local-day-unavailable",
						role: "status",
						children: locationStatus === "pending" ? t("loading") : t("weatherUnavailable")
					})
				})]
			}),
			locationStatus === "denied" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "local-day-hint",
				role: "status",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("locationBlocked") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: requestLocation,
					children: t("retryLocation")
				})]
			}),
			prayerEntries.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "local-day-toggle",
				"aria-expanded": expanded,
				onClick: () => setExpanded((value) => !value),
				children: [t("prayerTimes"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": "true",
					children: expanded ? "−" : "+"
				})]
			}), expanded && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "local-day-schedule",
				children: prayerEntries.map((prayer) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: prayerNames[locale][prayer.name] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: prayer.value })] }, prayer.name))
			})] })
		]
	});
}
function PostLoadingSkeleton({ kind }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `post-loading-skeleton post-loading-skeleton--${kind}`,
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "post-loading-skeleton__header",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "post-loading-skeleton__avatar" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "post-loading-skeleton__identity",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})]
				})]
			}),
			kind !== "image" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "post-loading-skeleton__copy",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
					kind === "text" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
				]
			}),
			kind !== "text" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "post-loading-skeleton__media",
				children: kind === "image" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { "aria-hidden": "true" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { "aria-hidden": "true" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "post-loading-skeleton__actions",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
				]
			})
		]
	});
}
function CampaignAd({ locale }) {
	const copy = {
		fr: {
			label: "Ad",
			title: "Mettez fin à la famine à Gaza",
			body: "Du pain frais peut être le seul repas d’une famille affamée à Gaza.",
			action: "Aidez maintenant"
		},
		en: {
			label: "Ad",
			title: "Help end hunger in Gaza",
			body: "Fresh bread may be the only meal for a family facing hunger in Gaza.",
			action: "Help now"
		},
		ar: {
			label: "إعلان",
			title: "ساعدوا في إنهاء الجوع في غزة",
			body: "قد يكون الخبز الطازج الوجبة الوحيدة لعائلة تواجه الجوع في غزة.",
			action: "ساعد الآن"
		}
	}[locale];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
		className: "campaign-ad",
		dir: locale === "ar" ? "rtl" : "ltr",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "campaign-ad__art",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					className: "campaign-ad__image",
					src: "/campain-gaza.jpg",
					alt: ""
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "campaign-ad__label",
					children: copy.label
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "campaign-ad__copy",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: copy.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: copy.body })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "campaign-ad__action",
					type: "button",
					children: copy.action
				})
			]
		})
	});
}
function Feed() {
	const { t, me, posts, postsLoading, setFeedRefreshing, postsLoadingMore, loadMorePosts, refresh, setComposer, events, people, locale } = useNews();
	const [selectedTag, setSelectedTag] = (0, import_react.useState)(null);
	const sorted = [...posts.filter((post) => Boolean(post.publishedAt || typeof post.created === "number") && (!post.expires || post.expires > Date.now()) && (!selectedTag || post.tags?.some((tag) => tag.toLocaleLowerCase() === selectedTag.toLocaleLowerCase())))].sort((first, second) => {
		const timeFirst = first.publishedAt ? Date.parse(first.publishedAt) : Date.now() - first.created * 36e5;
		const timeSecond = second.publishedAt ? Date.parse(second.publishedAt) : Date.now() - second.created * 36e5;
		if (!isNaN(timeFirst) && !isNaN(timeSecond) && timeFirst !== timeSecond) return timeSecond - timeFirst;
		return first.created - second.created;
	});
	const { pullDistance, refreshing, indicatorVisible } = usePullToRefresh(".news-app", refresh, setFeedRefreshing);
	const showFeedSkeletons = postsLoading && !posts.length && !refreshing || refreshing;
	(0, import_react.useEffect)(() => {
		const scroller = document.querySelector(".news-app");
		if (!scroller) return;
		let previousScrollTop = scroller.scrollTop;
		const onScroll = () => {
			const scrollTop = scroller.scrollTop;
			const movingDown = scrollTop > previousScrollTop;
			previousScrollTop = scrollTop;
			if (movingDown && scrollTop > 0 && scrollTop + scroller.clientHeight >= scroller.scrollHeight - 160) loadMorePosts();
		};
		scroller.addEventListener("scroll", onScroll, { passive: true });
		return () => scroller.removeEventListener("scroll", onScroll);
	}, [loadMorePosts]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [(indicatorVisible || refreshing) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `pull-refresh-indicator ${refreshing ? "is-refreshing" : pullDistance >= 76 ? "is-ready" : ""}`,
		style: {
			transform: `translate(-50%, ${Math.max(-38, pullDistance - 42)}px) scale(${pullDistance >= 76 ? 1.06 : 1})`,
			opacity: Math.min(1, pullDistance / 24),
			transition: pullDistance > 0 && !refreshing ? "none" : void 0,
			"--pull-progress": `${Math.min(100, pullDistance / 76 * 100)}%`
		},
		role: "status",
		"aria-label": t("loading"),
		children: refreshing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { style: { transform: `rotate(${Math.min(180, pullDistance * 2)}deg)` } })
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "feed-layout",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "feed-column",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `feed-banner ${showFeedSkeletons ? "feed-banner--loading" : ""}`,
					role: "region",
					"aria-label": "C.C.NEWS social media banners",
					"aria-busy": showFeedSkeletons,
					children: showFeedSkeletons ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "feed-banner__placeholder feed-skeleton-shimmer",
						"aria-hidden": "true"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "feed-banner__track",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/first.jpg",
								alt: ""
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "feed-banner__link",
								href: "https://whatsapp.com/channel/0029VbE1adEDJ6GtOJpnUN3e",
								"aria-label": "Open the C.C.NEWS WhatsApp channel",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: "/second.jpg",
									alt: "C.C.NEWS WhatsApp channel"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "feed-banner__link",
								href: "https://t.me/+L3NjNFhjnWswMDFk",
								"aria-label": "Open the C.C.NEWS Telegram channel",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: "/third.jpg",
									alt: "C.C.NEWS Telegram channel"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/first.jpg",
								alt: ""
							})
						]
					})
				}), showFeedSkeletons ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "feed-compose feed-compose--loading",
					"aria-hidden": "true",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "feed-compose__loading-prompt",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "feed-compose__loading-avatar feed-skeleton-shimmer" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "feed-compose__loading-input feed-skeleton-shimmer" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "feed-compose__loading-action feed-skeleton-shimmer" })
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "feed-compose__loading-shortcuts",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "feed-skeleton-shimmer" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "feed-skeleton-shimmer" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "feed-skeleton-shimmer" })
						]
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "feed-compose",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
								index: me.avatar,
								src: me.photo ?? null
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								className: "composer-prompt",
								onClick: () => setComposer(true),
								children: t("write").replace("{name}", me.name || "")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
								label: t("publish"),
								onClick: () => setComposer(true),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {})
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "compose-shortcuts",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "ghost",
								onClick: () => setComposer(true),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { className: "text-positive" }), t("photo")]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "ghost",
								onClick: () => setComposer(true),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { className: "text-primary" }), t("video")]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "ghost",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/map",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {}), t("event")]
								})
							})
						]
					})]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocalDayWidget, { loading: showFeedSkeletons }),
				selectedTag && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "feed-tag-filter",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("showingTag").replace("{tag}", selectedTag) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => setSelectedTag(null),
						children: t("clearTagFilter")
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "feed-posts",
					children: [
						refreshing || postsLoading && !sorted.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostLoadingSkeleton, { kind: "image" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostLoadingSkeleton, { kind: "text" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostLoadingSkeleton, { kind: "video" })
						] }) : sorted.flatMap((p, i) => [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
								delay: i * .08,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Post, {
									post: p,
									onTagSelect: setSelectedTag
								})
							}, p.id),
							...i + 1 === 10 ? [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
								delay: (i + 1) * .08,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SurveyCard, { locale })
							}, "community-survey")] : [],
							...(i + 1) % 5 === 0 && i + 1 !== 10 ? [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
								delay: (i + 1) * .08,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CampaignAd, { locale })
							}, `campaign-ad-${i + 1}`)] : []
						]),
						postsLoadingMore && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostLoadingSkeleton, { kind: "image" }),
						!postsLoading && !sorted.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "py-12 text-center text-muted-foreground",
							children: t("empty")
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
			className: "feed-right",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "right-heading",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: t("events") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/map",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 18 })
					})]
				}),
				events.slice(0, 1).map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/map",
					className: "event-feature",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: e.image,
							alt: e.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "event-date",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: new Date(e.date).toLocaleDateString(locale === "ar" ? "ar" : locale === "en" ? "en-GB" : "fr-FR", { day: "2-digit" }) }), new Date(e.date).toLocaleDateString(locale === "ar" ? "ar" : locale === "en" ? "en-GB" : "fr-FR", { month: "short" }).toUpperCase()]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: e.category.toUpperCase() }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: e.title }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { size: 13 }), e.location] })
						] })
					]
				}, e.id)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "right-heading mt-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: t("people") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "↗" })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "suggestions",
					children: people.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "suggestion",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/people/$id",
								params: { id: p.id },
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
									index: p.avatar,
									src: p.photo ?? null,
									name: p.name
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/people/$id",
								params: { id: p.id },
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: p.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
									p.city.split(",")[0],
									" · ",
									p.followers.toLocaleString()
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FollowButton, {
								id: p.id,
								compact: true
							})
						]
					}, p.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "local-note",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "📍" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Des voix, partout." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
							"Les histoires de votre quartier.",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Les voix de votre ville."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "link",
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/map",
								children: [t("nearby"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "preview-caption",
					children: [
						"C.C.NEWS · ",
						t("demo"),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"© 2026"
					]
				})
			]
		})]
	})] });
}
var SplitComponent = Feed;
//#endregion
export { SplitComponent as component };
