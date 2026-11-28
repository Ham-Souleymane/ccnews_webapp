import { i as __toESM } from "../_runtime.mjs";
import { t as maplibre_gl_worker_default } from "./maplibre-gl-s6DXvQ-_.mjs";
import { a as useNews, c as sfx } from "./store-Bax9hJsw.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { n as Ym, t as Gh } from "../_libs/maplibre-gl.mjs";
import { t as motion } from "../_libs/motion.mjs";
import { B as LocateFixed, L as MapPin, V as LoaderCircle, x as Search } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/LocationPicker-Bf3ejoOm.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function toAddressSuggestion(feature) {
	const properties = feature.properties;
	const coordinates = feature.geometry?.coordinates;
	if (!properties || !Array.isArray(coordinates) || coordinates.length < 2) return null;
	const lng = Number(coordinates[0]);
	const lat = Number(coordinates[1]);
	if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
	const city = properties.city ?? properties.locality ?? properties.town ?? properties.village ?? properties.municipality ?? "";
	const street = [properties.housenumber, properties.street].filter(Boolean).join(" ");
	const name = properties.name?.trim();
	const address = [
		street || (name && name !== city && name !== properties.country ? name : ""),
		[properties.postcode, city].filter(Boolean).join(" "),
		properties.country
	].filter((part, index, parts) => part && parts.indexOf(part) === index).join(", ");
	return address ? {
		address,
		lat,
		lng,
		city
	} : null;
}
async function readFeatures(url, signal) {
	const response = await fetch(url, {
		headers: { Accept: "application/json" },
		signal
	});
	if (!response.ok) throw new Error("Address search is unavailable.");
	const data = await response.json();
	const seenAddresses = /* @__PURE__ */ new Set();
	return (data.features ?? []).map(toAddressSuggestion).filter((place) => {
		if (!place) return false;
		const key = place.address.toLowerCase();
		if (seenAddresses.has(key)) return false;
		seenAddresses.add(key);
		return true;
	});
}
function searchAddresses(query, lang = "en", signal) {
	const url = new URL("https://photon.komoot.io/api/");
	url.searchParams.set("q", query);
	url.searchParams.set("limit", "7");
	url.searchParams.set("lang", lang);
	return readFeatures(url, signal);
}
async function reverseAddress(lat, lng, lang = "en", signal) {
	const url = new URL("https://photon.komoot.io/reverse");
	url.searchParams.set("lat", String(lat));
	url.searchParams.set("lon", String(lng));
	url.searchParams.set("lang", lang);
	const [place] = await readFeatures(url, signal);
	return place ?? null;
}
Gh(maplibre_gl_worker_default);
var STYLE = "https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json";
/**
* Drop-anchor picker: the map moves under a fixed pin. The pin lifts while the
* map is in motion and lands with a ripple when the gesture settles.
*/
function LocationPicker({ lng, lat, onChange, onAddressChange, className }) {
	const { locale, t } = useNews();
	const holder = (0, import_react.useRef)(null);
	const map = (0, import_react.useRef)(null);
	const userLocationRef = (0, import_react.useRef)(null);
	const centeredOnUser = (0, import_react.useRef)(false);
	const reverseController = (0, import_react.useRef)(null);
	const [moving, setMoving] = (0, import_react.useState)(false);
	const [ripple, setRipple] = (0, import_react.useState)(0);
	const [query, setQuery] = (0, import_react.useState)("");
	const [suggestions, setSuggestions] = (0, import_react.useState)([]);
	const [searching, setSearching] = (0, import_react.useState)(false);
	const [userPoint, setUserPoint] = (0, import_react.useState)(null);
	const [locating, setLocating] = (0, import_react.useState)(false);
	const onChangeRef = (0, import_react.useRef)(onChange);
	onChangeRef.current = onChange;
	const onAddressChangeRef = (0, import_react.useRef)(onAddressChange);
	onAddressChangeRef.current = onAddressChange;
	(0, import_react.useEffect)(() => {
		const normalizedQuery = query.trim();
		if (normalizedQuery.length < 3) {
			setSuggestions([]);
			setSearching(false);
			return;
		}
		const controller = new AbortController();
		const timer = window.setTimeout(() => {
			setSearching(true);
			searchAddresses(normalizedQuery, locale, controller.signal).then(setSuggestions).catch((error) => {
				if (!(error instanceof DOMException && error.name === "AbortError")) setSuggestions([]);
			}).finally(() => setSearching(false));
		}, 300);
		return () => {
			window.clearTimeout(timer);
			controller.abort();
		};
	}, [locale, query]);
	(0, import_react.useEffect)(() => {
		if (!holder.current || map.current) return;
		const m = new Ym({
			container: holder.current,
			style: STYLE,
			center: [lng, lat],
			zoom: 13.4,
			attributionControl: { compact: true },
			dragRotate: false,
			pitchWithRotate: false
		});
		m.touchZoomRotate.disableRotation();
		m.on("movestart", () => setMoving(true));
		m.on("moveend", () => {
			setMoving(false);
			setRipple((r) => r + 1);
			sfx("pop");
			const c = m.getCenter();
			const coordinates = {
				lng: +c.lng.toFixed(5),
				lat: +c.lat.toFixed(5)
			};
			onChangeRef.current(coordinates);
			reverseController.current?.abort();
			const controller = new AbortController();
			reverseController.current = controller;
			reverseAddress(coordinates.lat, coordinates.lng, locale, controller.signal).then((place) => {
				if (place) {
					setQuery(place.address);
					onAddressChangeRef.current?.(place.address);
				}
			}).catch(() => {});
		});
		const updateUserPoint = () => {
			const userLocation = userLocationRef.current;
			if (!userLocation) return;
			const point = m.project([userLocation.lng, userLocation.lat]);
			setUserPoint({
				x: point.x,
				y: point.y
			});
		};
		m.on("load", () => {
			updateUserPoint();
			const userLocation = userLocationRef.current;
			if (userLocation && centeredOnUser.current) m.easeTo({
				center: [userLocation.lng, userLocation.lat],
				zoom: 14,
				essential: true
			});
		});
		m.on("move", updateUserPoint);
		m.on("resize", updateUserPoint);
		map.current = m;
		const ro = new ResizeObserver(() => m.resize());
		ro.observe(holder.current);
		const raf = requestAnimationFrame(() => m.resize());
		return () => {
			cancelAnimationFrame(raf);
			ro.disconnect();
			reverseController.current?.abort();
			m.remove();
			map.current = null;
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!navigator.geolocation) return;
		const watch = navigator.geolocation.watchPosition(({ coords }) => {
			const next = {
				lng: +coords.longitude.toFixed(5),
				lat: +coords.latitude.toFixed(5)
			};
			userLocationRef.current = next;
			setUserPoint(map.current ? (() => {
				const point = map.current.project([next.lng, next.lat]);
				return {
					x: point.x,
					y: point.y
				};
			})() : null);
			if (!centeredOnUser.current) {
				centeredOnUser.current = true;
				onChangeRef.current(next);
				if (map.current?.loaded()) map.current.flyTo({
					center: [next.lng, next.lat],
					zoom: 14,
					essential: true
				});
			}
		}, () => setLocating(false), {
			enableHighAccuracy: true,
			maximumAge: 3e4,
			timeout: 12e3
		});
		return () => navigator.geolocation.clearWatch(watch);
	}, []);
	const locateMe = () => {
		if (!navigator.geolocation) return;
		setLocating(true);
		navigator.geolocation.getCurrentPosition(({ coords }) => {
			setLocating(false);
			const next = {
				lng: +coords.longitude.toFixed(5),
				lat: +coords.latitude.toFixed(5)
			};
			userLocationRef.current = next;
			centeredOnUser.current = true;
			onChangeRef.current(next);
			map.current?.flyTo({
				center: [next.lng, next.lat],
				zoom: 14,
				essential: true
			});
		}, () => setLocating(false), {
			enableHighAccuracy: true,
			maximumAge: 3e4,
			timeout: 12e3
		});
	};
	const selectAddress = (place) => {
		const next = {
			lng: place.lng,
			lat: place.lat
		};
		setQuery(place.address);
		setSuggestions([]);
		onChangeRef.current(next);
		onAddressChangeRef.current?.(place.address);
		map.current?.flyTo({
			center: [place.lng, place.lat],
			zoom: 16,
			essential: true
		});
		sfx("select");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `location-picker ${className ?? ""}`,
		style: {
			position: "relative",
			overflow: "hidden"
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: holder,
				style: {
					position: "absolute",
					inset: 0
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "location-picker-search",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "location-picker-searchbox",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 17 }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							"aria-label": t("search"),
							autoComplete: "off",
							value: query,
							onChange: (event) => setQuery(event.target.value),
							placeholder: t("search")
						}),
						searching && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
							className: "animate-spin",
							size: 16
						})
					]
				}), suggestions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "location-picker-suggestions",
					role: "listbox",
					children: suggestions.map((place) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						role: "option",
						onClick: () => selectAddress(place),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { size: 15 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: place.address })]
					}, `${place.address}:${place.lat}:${place.lng}`))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "location-picker-locate",
				"aria-label": t("location"),
				title: t("location"),
				disabled: locating,
				onClick: locateMe,
				children: locating ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
					className: "animate-spin",
					size: 19
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocateFixed, { size: 19 })
			}),
			userPoint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "picker-user-location",
				style: {
					left: userPoint.x,
					top: userPoint.y
				},
				"aria-label": t("location")
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "pointer-events-none absolute inset-0 grid place-items-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative -translate-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
							animate: {
								y: moving ? -16 : 0,
								scale: moving ? 1.06 : 1
							},
							transition: {
								type: "spring",
								stiffness: 420,
								damping: 26
							},
							className: "relative z-10 grid size-11 place-items-center rounded-full bg-primary text-primary-foreground",
							style: { boxShadow: "var(--shadow-accent)" },
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
								viewBox: "0 0 24 24",
								className: "size-5 fill-current",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" })
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
							"aria-hidden": true,
							className: "absolute left-1/2 z-0 h-4 w-px -translate-x-1/2 bg-foreground/45",
							style: { top: 40 },
							animate: {
								scaleY: moving ? 1.9 : 1,
								opacity: moving ? .9 : .5
							},
							transition: {
								type: "spring",
								stiffness: 380,
								damping: 28
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
							"aria-hidden": true,
							className: "absolute left-1/2 size-6 -translate-x-1/2 rounded-full border-2 border-primary/70",
							style: { top: 52 },
							initial: {
								scale: .3,
								opacity: .9
							},
							animate: {
								scale: 2.4,
								opacity: 0
							},
							transition: {
								duration: .7,
								ease: [
									.16,
									1,
									.3,
									1
								]
							}
						}, ripple),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
							"aria-hidden": true,
							className: "absolute left-1/2 size-2 -translate-x-1/2 rounded-full bg-foreground/60",
							style: { top: 56 },
							animate: {
								scale: moving ? .6 : 1,
								opacity: moving ? .35 : .7
							}
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				animate: {
					y: moving ? 4 : 0,
					opacity: moving ? .75 : 1
				},
				className: "glass-ink pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between rounded-full px-4 py-2 text-[11px] font-bold",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: moving ? "Drop the anchor…" : "Anchor set" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "num opacity-70",
					children: [
						lat.toFixed(4),
						", ",
						lng.toFixed(4)
					]
				})]
			})
		]
	});
}
//#endregion
export { LocationPicker as default, reverseAddress as t };
