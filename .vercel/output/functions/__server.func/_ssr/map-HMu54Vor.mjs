import { i as __toESM } from "../_runtime.mjs";
import { t as maplibre_gl_worker_default } from "./maplibre-gl-s6DXvQ-_.mjs";
import { a as useNews, c as sfx, i as supabase } from "./store-Bax9hJsw.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as motion } from "../_libs/motion.mjs";
import { A as Navigation, J as ImagePlus, L as MapPin, M as Minus, c as Trash2, g as SlidersHorizontal, gt as ChevronDown, ht as ChevronLeft, kt as ArrowLeft, mt as ChevronRight, t as X, w as Plus, x as Search, yt as Calendar } from "../_libs/lucide-react.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as buttonVariants, S as Button, f as Sheet, l as IconButton, w as cn } from "./router-BiBpQTIU.mjs";
import { n as getDefaultClassNames, t as DayPicker } from "../_libs/react-day-picker.mjs";
import { i as PopoverTrigger$1, n as PopoverContent$1, r as PopoverPortal, t as Popover$1 } from "../_libs/radix-ui__react-popover.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/map-HMu54Vor.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Animated map placeholder: grid streets, sweeping shimmer and a pulsing pin. */
function MapSkeleton() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "absolute inset-0 overflow-hidden bg-muted",
		"aria-label": "Loading map",
		role: "status",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": true,
				className: "absolute inset-0 opacity-[0.5]",
				style: {
					backgroundImage: "linear-gradient(to right, oklch(0 0 0 / 0.06) 1px, transparent 1px), linear-gradient(to bottom, oklch(0 0 0 / 0.06) 1px, transparent 1px)",
					backgroundSize: "56px 56px"
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": true,
				className: "absolute inset-0 opacity-[0.35]",
				style: {
					backgroundImage: "linear-gradient(115deg, transparent 46%, oklch(0.78 0.15 44 / 0.22) 50%, transparent 54%)",
					backgroundSize: "220px 220px"
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				"aria-hidden": true,
				className: "absolute inset-y-0 w-1/3",
				style: { background: "linear-gradient(90deg, transparent, oklch(1 0 0 / 0.55), transparent)" },
				animate: { x: ["-40%", "320%"] },
				transition: {
					duration: 1.6,
					repeat: Infinity,
					ease: "easeInOut"
				}
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 grid place-items-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative grid place-items-center",
					children: [
						[0, .5].map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
							"aria-hidden": true,
							className: "absolute size-16 rounded-full border border-primary/40",
							initial: {
								scale: .4,
								opacity: .7
							},
							animate: {
								scale: 2.4,
								opacity: 0
							},
							transition: {
								duration: 1.8,
								delay: d,
								repeat: Infinity,
								ease: "easeOut"
							}
						}, d)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
							className: "size-3.5 rounded-full bg-primary shadow-lg",
							animate: { scale: [
								1,
								1.25,
								1
							] },
							transition: {
								duration: 1.4,
								repeat: Infinity,
								ease: "easeInOut"
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute top-12 text-[10px] font-bold tracking-[0.24em] uppercase text-muted-foreground",
							children: "Loading map"
						})
					]
				})
			})
		]
	});
}
function Calendar$1({ className, classNames, showOutsideDays = true, captionLayout = "label", buttonVariant = "ghost", formatters, components, ...props }) {
	const defaultClassNames = getDefaultClassNames();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DayPicker, {
		showOutsideDays,
		className: cn("bg-background group/calendar p-3 [--cell-size:2rem] [[data-slot=card-content]_&]:bg-transparent [[data-slot=popover-content]_&]:bg-transparent", String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`, String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`, className),
		captionLayout,
		formatters: {
			formatMonthDropdown: (date) => date.toLocaleString("default", { month: "short" }),
			...formatters
		},
		classNames: {
			root: cn("w-fit", defaultClassNames.root),
			months: cn("relative flex flex-col gap-4 md:flex-row", defaultClassNames.months),
			month: cn("flex w-full flex-col gap-4", defaultClassNames.month),
			nav: cn("absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1", defaultClassNames.nav),
			button_previous: cn(buttonVariants({ variant: buttonVariant }), "h-(--cell-size) w-(--cell-size) select-none p-0 aria-disabled:opacity-50", defaultClassNames.button_previous),
			button_next: cn(buttonVariants({ variant: buttonVariant }), "h-(--cell-size) w-(--cell-size) select-none p-0 aria-disabled:opacity-50", defaultClassNames.button_next),
			month_caption: cn("flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)", defaultClassNames.month_caption),
			dropdowns: cn("flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-medium", defaultClassNames.dropdowns),
			dropdown_root: cn("has-focus:border-ring border-input shadow-xs has-focus:ring-ring/50 has-focus:ring-[3px] relative rounded-md border", defaultClassNames.dropdown_root),
			dropdown: cn("bg-popover absolute inset-0 opacity-0", defaultClassNames.dropdown),
			caption_label: cn("select-none font-medium", captionLayout === "label" ? "text-sm" : "[&>svg]:text-muted-foreground flex h-8 items-center gap-1 rounded-md pl-2 pr-1 text-sm [&>svg]:size-3.5", defaultClassNames.caption_label),
			table: "w-full border-collapse",
			weekdays: cn("flex", defaultClassNames.weekdays),
			weekday: cn("text-muted-foreground flex-1 select-none rounded-md text-[0.8rem] font-normal", defaultClassNames.weekday),
			week: cn("mt-2 flex w-full", defaultClassNames.week),
			week_number_header: cn("w-(--cell-size) select-none", defaultClassNames.week_number_header),
			week_number: cn("text-muted-foreground select-none text-[0.8rem]", defaultClassNames.week_number),
			day: cn("group/day relative aspect-square h-full w-full select-none p-0 text-center [&:first-child[data-selected=true]_button]:rounded-l-md [&:last-child[data-selected=true]_button]:rounded-r-md", defaultClassNames.day),
			range_start: cn("bg-accent rounded-l-md", defaultClassNames.range_start),
			range_middle: cn("rounded-none", defaultClassNames.range_middle),
			range_end: cn("bg-accent rounded-r-md", defaultClassNames.range_end),
			today: cn("bg-accent text-accent-foreground rounded-md data-[selected=true]:rounded-none", defaultClassNames.today),
			outside: cn("text-muted-foreground aria-selected:text-muted-foreground", defaultClassNames.outside),
			disabled: cn("text-muted-foreground opacity-50", defaultClassNames.disabled),
			hidden: cn("invisible", defaultClassNames.hidden),
			...classNames
		},
		components: {
			Root: ({ className, rootRef, ...props }) => {
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"data-slot": "calendar",
					ref: rootRef,
					className: cn(className),
					...props
				});
			},
			Chevron: ({ className, orientation, ...props }) => {
				if (orientation === "left") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {
					className: cn("size-4", className),
					...props
				});
				if (orientation === "right") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
					className: cn("size-4", className),
					...props
				});
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
					className: cn("size-4", className),
					...props
				});
			},
			DayButton: CalendarDayButton,
			WeekNumber: ({ children, ...props }) => {
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					...props,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex size-(--cell-size) items-center justify-center text-center",
						children
					})
				});
			},
			...components
		},
		...props
	});
}
function CalendarDayButton({ className, day, modifiers, ...props }) {
	const defaultClassNames = getDefaultClassNames();
	const ref = import_react.useRef(null);
	import_react.useEffect(() => {
		if (modifiers["focused"]) ref.current?.focus();
	}, [modifiers]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		ref,
		variant: "ghost",
		size: "icon",
		"data-day": day.date.toLocaleDateString(),
		"data-selected-single": modifiers["selected"] && !modifiers["range_start"] && !modifiers["range_end"] && !modifiers["range_middle"],
		"data-range-start": modifiers["range_start"],
		"data-range-end": modifiers["range_end"],
		"data-range-middle": modifiers["range_middle"],
		className: cn("data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground data-[range-middle=true]:bg-accent data-[range-middle=true]:text-accent-foreground data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground group-data-[focused=true]/day:border-ring group-data-[focused=true]/day:ring-ring/50 flex aspect-square h-auto w-full min-w-(--cell-size) flex-col gap-1 font-normal leading-none data-[range-end=true]:rounded-md data-[range-middle=true]:rounded-none data-[range-start=true]:rounded-md group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:ring-[3px] [&>span]:text-xs [&>span]:opacity-70", defaultClassNames.day, className),
		...props
	});
}
var Popover = Popover$1;
var PopoverTrigger = PopoverTrigger$1;
var PopoverContent = import_react.forwardRef(({ className, align = "center", sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContent$1, {
	ref,
	align,
	sideOffset,
	className: cn("z-50 w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-popover-content-transform-origin)", className),
	...props
}) }));
PopoverContent.displayName = PopoverContent$1.displayName;
var LocationPicker = (0, import_react.lazy)(() => import("./LocationPicker-Bf3ejoOm.mjs"));
function localDateTime(value) {
	const part = (number) => String(number).padStart(2, "0");
	return `${value.getFullYear()}-${part(value.getMonth() + 1)}-${part(value.getDate())}T${part(value.getHours())}:${part(value.getMinutes())}`;
}
function withDateAndTime(day, current) {
	const selected = new Date(day);
	const previous = current ? new Date(current) : /* @__PURE__ */ new Date();
	selected.setHours(previous.getHours(), previous.getMinutes(), 0, 0);
	return localDateTime(selected);
}
function dayStart(value) {
	return new Date(value.getFullYear(), value.getMonth(), value.getDate());
}
var WORLD_CENTER = [0, 20];
var MAP_STYLE = "https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json";
function eventMarkerContent(event) {
	const element = document.createElement("button");
	element.type = "button";
	element.className = "event-pin";
	element.setAttribute("aria-label", event.title);
	const anchor = document.createElement("span");
	anchor.className = "event-anchor";
	const image = document.createElement("img");
	image.src = event.image || "/assets/people-grid-B9FNl5ze.jpg";
	image.alt = "";
	anchor.append(image);
	const label = document.createElement("span");
	label.className = "event-anchor-label";
	const title = document.createElement("strong");
	title.textContent = event.title;
	const category = document.createElement("small");
	category.textContent = event.category;
	label.append(title, category);
	element.append(anchor, label);
	return element;
}
function EventMap() {
	const { t, locale, events, refresh, me, notify, authReady, coordinates, locationStatus, setAuthPromptOpen } = useNews();
	const mapEl = (0, import_react.useRef)(null);
	const mapInstance = (0, import_react.useRef)(null);
	const maplibreRef = (0, import_react.useRef)(null);
	const eventMarkers = (0, import_react.useRef)({});
	const markerElements = (0, import_react.useRef)({});
	const userMarker = (0, import_react.useRef)(null);
	const selectEventRef = (0, import_react.useRef)(() => {});
	const [selected, setSelected] = (0, import_react.useState)("");
	const [create, setCreate] = (0, import_react.useState)(false);
	const [locationPicker, setLocationPicker] = (0, import_react.useState)(false);
	const [title, setTitle] = (0, import_react.useState)("");
	const [location, setLocation] = (0, import_react.useState)("");
	const [locationCoordinates, setLocationCoordinates] = (0, import_react.useState)({
		lng: 0,
		lat: 0
	});
	const [date, setDate] = (0, import_react.useState)("");
	const [end, setEnd] = (0, import_react.useState)("");
	const [datePicker, setDatePicker] = (0, import_react.useState)(null);
	const [coverFile, setCoverFile] = (0, import_react.useState)(null);
	const [coverPreview, setCoverPreview] = (0, import_react.useState)("");
	const coverInput = (0, import_react.useRef)(null);
	const [category, setCategory] = (0, import_react.useState)("Culture");
	const [query, setQuery] = (0, import_react.useState)("");
	const [filter, setFilter] = (0, import_react.useState)("");
	const [filters, setFilters] = (0, import_react.useState)(false);
	const [realMap, setRealMap] = (0, import_react.useState)(false);
	const [mapError, setMapError] = (0, import_react.useState)(false);
	const [points, setPoints] = (0, import_react.useState)({});
	const userLocationRef = (0, import_react.useRef)(null);
	if (coordinates) userLocationRef.current = [coordinates.longitude, coordinates.latitude];
	const centeredOnUser = (0, import_react.useRef)(false);
	const fittedEvents = (0, import_react.useRef)(false);
	const live = events.filter((e) => (!e.end || e.end > Date.now()) && e.title.toLowerCase().includes(query.toLowerCase()) && (!filter || e.category === filter));
	const event = live.find((e) => e.id === selected);
	const eventPoint = event ? points[event.id] : void 0;
	const mapWidth = mapEl.current?.clientWidth ?? 400;
	mapEl.current?.clientHeight;
	const popupAbove = (eventPoint?.y ?? 300) > 190;
	const popupHalfWidth = Math.min(140, Math.max(0, (mapWidth - 24) / 2));
	const eventPopupStyle = event ? {
		"--event-popup-x": `${Math.max(popupHalfWidth + 12, Math.min(eventPoint?.x ?? mapWidth / 2, mapWidth - popupHalfWidth - 12))}px`,
		"--event-popup-y": `${popupAbove ? (eventPoint?.y ?? 300) - 88 : (eventPoint?.y ?? 300) + 88}px`,
		"--event-popup-transform": popupAbove ? "translate(-50%, -100%)" : "translate(-50%, 0)"
	} : void 0;
	const coords = (e) => {
		const longitude = e.longitude;
		const latitude = e.latitude;
		if (typeof longitude !== "number" || typeof latitude !== "number" || !Number.isFinite(longitude) || !Number.isFinite(latitude) || longitude < -180 || longitude > 180 || latitude < -90 || latitude > 90) return null;
		return [longitude, latitude];
	};
	const locatedEvents = live.filter((item) => coords(item) !== null);
	const eventsRef = (0, import_react.useRef)(locatedEvents);
	eventsRef.current = locatedEvents;
	selectEventRef.current = (id) => {
		const selectedEvent = eventsRef.current.find((item) => item.id === id);
		if (!selectedEvent) return;
		setSelected(id);
		sfx("select");
		const target = coords(selectedEvent);
		const map = mapInstance.current;
		if (!target || !map) return;
		map.easeTo({
			center: target,
			zoom: 13,
			duration: 700
		});
	};
	(0, import_react.useEffect)(() => {
		let dispose;
		let cancelled = false;
		import("../_libs/maplibre-gl.mjs").then((n) => n.r).then((maplibre) => {
			if (cancelled || !mapEl.current) return;
			maplibreRef.current = maplibre;
			maplibre.setWorkerUrl(maplibre_gl_worker_default);
			const map = new maplibre.Map({
				container: mapEl.current,
				style: MAP_STYLE,
				center: userLocationRef.current ?? WORLD_CENTER,
				zoom: userLocationRef.current ? 12.8 : 1.8,
				attributionControl: { compact: true },
				dragRotate: false,
				pitchWithRotate: false
			});
			map.touchZoomRotate.disableRotation();
			mapInstance.current = map;
			const heatFeatures = () => eventsRef.current.flatMap((item) => {
				const position = coords(item);
				return position ? [{
					type: "Feature",
					geometry: {
						type: "Point",
						coordinates: position
					},
					properties: {}
				}] : [];
			});
			const project = () => {
				const next = {};
				eventsRef.current.forEach((e) => {
					const position = coords(e);
					if (!position) return;
					const p = map.project(position);
					next[e.id] = {
						x: p.x,
						y: p.y
					};
				});
				setPoints(next);
			};
			const initializeMap = () => {
				if (map.getSource("event-heat")) return;
				map.addSource("event-heat", {
					type: "geojson",
					data: {
						type: "FeatureCollection",
						features: heatFeatures()
					}
				});
				const firstSymbolLayer = map.getStyle().layers?.find((layer) => layer.type === "symbol")?.id;
				map.addLayer({
					id: "event-heat",
					type: "heatmap",
					source: "event-heat",
					maxzoom: 20,
					paint: {
						"heatmap-weight": 1,
						"heatmap-intensity": [
							"interpolate",
							["linear"],
							["zoom"],
							0,
							.8,
							15,
							2.5
						],
						"heatmap-radius": [
							"interpolate",
							["linear"],
							["zoom"],
							0,
							6,
							6,
							18,
							10,
							38,
							14,
							64,
							17,
							78
						],
						"heatmap-opacity": .82,
						"heatmap-color": [
							"interpolate",
							["linear"],
							["heatmap-density"],
							0,
							"rgba(42, 211, 207, 0)",
							.04,
							"#35d6cd",
							.1,
							"#8ee84d",
							.2,
							"#ffe34d",
							.34,
							"#ff9148",
							1,
							"#df55c7"
						]
					}
				}, firstSymbolLayer);
				setRealMap(true);
				project();
				const currentLocation = userLocationRef.current;
				if (currentLocation && !centeredOnUser.current) {
					centeredOnUser.current = true;
					map.easeTo({
						center: currentLocation,
						zoom: 14,
						duration: 900
					});
				} else if (!currentLocation && eventsRef.current.length) {
					const firstPosition = coords(eventsRef.current[0]);
					if (firstPosition) {
						const bounds = eventsRef.current.reduce((result, item) => {
							const position = coords(item);
							return position ? result.extend(position) : result;
						}, new maplibre.LngLatBounds(firstPosition, firstPosition));
						map.fitBounds(bounds, {
							padding: 70,
							maxZoom: 13,
							duration: 700
						});
						fittedEvents.current = true;
					}
				}
			};
			map.on("style.load", initializeMap);
			map.on("load", initializeMap);
			map.on("move", project);
			map.on("resize", project);
			map.on("error", () => setMapError(true));
			dispose = () => {
				Object.values(eventMarkers.current).forEach((marker) => marker.remove());
				eventMarkers.current = {};
				markerElements.current = {};
				userMarker.current?.remove();
				userMarker.current = null;
				mapInstance.current = null;
				map.remove();
			};
		}).catch(() => setMapError(true));
		return () => {
			cancelled = true;
			dispose?.();
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (!coordinates || !realMap) return;
		const next = [coordinates.longitude, coordinates.latitude];
		userLocationRef.current = next;
		const map = mapInstance.current;
		if (map?.loaded()) {
			if (!userMarker.current) {
				const element = document.createElement("span");
				element.className = "map-user-location";
				element.setAttribute("aria-label", t("location"));
				userMarker.current = new maplibre.Marker({
					element,
					anchor: "center"
				}).setLngLat(next).addTo(map);
			} else userMarker.current.setLngLat(next);
			if (!centeredOnUser.current) {
				centeredOnUser.current = true;
				map.easeTo({
					center: next,
					zoom: 14,
					duration: 900
				});
			}
		}
	}, [
		coordinates,
		realMap,
		t
	]);
	(0, import_react.useEffect)(() => {
		if (!mapInstance.current || !realMap) return;
		const maplibre = maplibreRef.current;
		if (!maplibre) return;
		const map = mapInstance.current;
		map.getSource("event-heat")?.setData({
			type: "FeatureCollection",
			features: locatedEvents.flatMap((item) => {
				const position = coords(item);
				return position ? [{
					type: "Feature",
					geometry: {
						type: "Point",
						coordinates: position
					},
					properties: {}
				}] : [];
			})
		});
		const nextIds = new Set(locatedEvents.map((item) => item.id));
		Object.entries(eventMarkers.current).forEach(([id, marker]) => {
			if (nextIds.has(id)) return;
			marker.remove();
			delete eventMarkers.current[id];
			delete markerElements.current[id];
		});
		locatedEvents.forEach((item) => {
			const position = coords(item);
			if (!position) return;
			const existing = eventMarkers.current[item.id];
			if (existing) {
				existing.setLngLat(position);
				const element = markerElements.current[item.id];
				element?.setAttribute("aria-label", item.title);
				const image = element?.querySelector("img");
				if (image) image.src = item.image || "/assets/people-grid-B9FNl5ze.jpg";
				const title = element?.querySelector("strong");
				if (title) title.textContent = item.title;
				const category = element?.querySelector("small");
				if (category) category.textContent = item.category;
				return;
			}
			const element = eventMarkerContent(item);
			element.addEventListener("click", (event) => {
				event.stopPropagation();
				selectEventRef.current(item.id);
			});
			const marker = new maplibre.Marker({
				element,
				anchor: "bottom"
			}).setLngLat(position).addTo(map);
			eventMarkers.current[item.id] = marker;
			markerElements.current[item.id] = element;
		});
		if (!userLocationRef.current && !fittedEvents.current && locatedEvents.length) {
			const firstPosition = coords(locatedEvents[0]);
			if (firstPosition) {
				const bounds = locatedEvents.reduce((result, item) => {
					const position = coords(item);
					return position ? result.extend(position) : result;
				}, new maplibre.LngLatBounds(firstPosition, firstPosition));
				map.fitBounds(bounds, {
					padding: 70,
					maxZoom: 13,
					duration: 700
				});
				fittedEvents.current = true;
			}
		}
		const next = {};
		locatedEvents.forEach((item) => {
			const position = coords(item);
			if (!position) return;
			const point = map.project(position);
			next[item.id] = {
				x: point.x,
				y: point.y
			};
		});
		setPoints(next);
	}, [
		events,
		filter,
		query,
		realMap
	]);
	(0, import_react.useEffect)(() => {
		Object.entries(markerElements.current).forEach(([id, element]) => element.classList.toggle("active", id === selected));
	}, [selected, realMap]);
	const locate = () => {
		const centerOn = (position) => {
			userLocationRef.current = position;
			setSelected("");
			const map = mapInstance.current;
			const maplibre = maplibreRef.current;
			if (!map?.loaded() || !maplibre) return;
			centeredOnUser.current = true;
			if (!userMarker.current) {
				const element = document.createElement("span");
				element.className = "map-user-location";
				element.setAttribute("aria-label", t("location"));
				userMarker.current = new maplibre.Marker({
					element,
					anchor: "center"
				}).setLngLat(position).addTo(map);
			} else userMarker.current.setLngLat(position);
			map.easeTo({
				center: position,
				zoom: 14,
				duration: 900
			});
		};
		if (!navigator.geolocation) {
			if (coordinates) centerOn([coordinates.longitude, coordinates.latitude]);
			else notify(locationStatus === "denied" ? t("locationBlocked") : t("prayerUnavailable"));
			return;
		}
		navigator.geolocation.getCurrentPosition(({ coords: position }) => centerOn([position.longitude, position.latitude]), () => {
			if (coordinates) centerOn([coordinates.longitude, coordinates.latitude]);
			else notify(locationStatus === "denied" ? t("locationBlocked") : t("prayerUnavailable"));
		}, {
			enableHighAccuracy: true,
			maximumAge: 0,
			timeout: 15e3
		});
	};
	(0, import_react.useEffect)(() => {
		if (!coordinates || location) return;
		setLocationCoordinates({
			lng: coordinates.longitude,
			lat: coordinates.latitude
		});
	}, [coordinates, location]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "events-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "event-map",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						ref: mapEl,
						className: "real-map",
						style: {
							position: "absolute",
							inset: 0,
							height: "100%",
							width: "100%"
						}
					}),
					!realMap && authReady && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapSkeleton, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "map-toolbar",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "map-search-row",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										variant: "ghost",
										size: "icon",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/",
											"aria-label": t("back"),
											onClick: () => sfx("close"),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {})
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "map-search",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 17 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											"aria-label": t("search"),
											placeholder: t("search"),
											value: query,
											onChange: (e) => setQuery(e.target.value)
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
										label: t("location"),
										onClick: () => {
											sfx("select");
											locate();
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigation, {})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "map-tool-row",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "secondary",
									onClick: () => {
										setFilters(true);
										sfx("open");
									},
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { size: 15 }),
										filter || t("all"),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 13 })
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "secondary",
									onClick: () => {
										setCreate(true);
										sfx("open");
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 15 }), t("event")]
								})]
							}),
							mapError && !realMap && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "map-status",
								children: t("mapPreview")
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "map-controls",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
							label: "Zoom +",
							onClick: () => {
								const around = event ? coords(event) ?? void 0 : void 0;
								mapInstance.current?.zoomIn({ around });
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
							label: "Zoom −",
							onClick: () => {
								const around = event ? coords(event) ?? void 0 : void 0;
								mapInstance.current?.zoomOut({ around });
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, {})
						})]
					}),
					event && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "map-event-preview",
						style: eventPopupStyle,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
							label: t("close"),
							onClick: () => setSelected(""),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: event.category }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: event.title }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { size: 14 }), event.location] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { size: 14 }), new Date(event.date).toLocaleString(locale === "ar" ? "ar" : locale === "en" ? "en-GB" : "fr-FR", {
								day: "numeric",
								month: "short",
								hour: "2-digit",
								minute: "2-digit"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								className: "w-full mt-3 rounded-full",
								variant: event.joined ? "secondary" : "default",
								onClick: async () => {
									if (!me.id) {
										setAuthPromptOpen(true);
										return;
									}
									if (!supabase) return;
									const { error } = await (event.joined ? supabase.from("news_event_attendees").delete().eq("event_id", event.id).eq("user_id", me.id) : supabase.from("news_event_attendees").insert({
										event_id: event.id,
										user_id: me.id
									}));
									if (error) notify(error.message);
									else {
										sfx("bloom");
										await refresh();
									}
								},
								children: [event.joined ? "✓ " : "", event.joined ? t("joined") : t("join")]
							}),
							event.author === me.id && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "ghost",
								className: "w-full mt-2",
								onClick: async () => {
									if (!supabase) return;
									const { error } = await supabase.from("news_events").delete().eq("id", event.id);
									if (error) notify(error.message);
									else {
										await refresh();
										setSelected("");
										sfx("close");
									}
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 15 }), t("delete")]
							})
						] })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
				open: filters,
				onClose: () => setFilters(false),
				title: t("events"),
				children: [
					"",
					"Culture",
					"Rencontre",
					"Communauté"
				].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: filter === c ? "secondary" : "ghost",
					onClick: () => {
						setFilter(c);
						setFilters(false);
						sfx("tick");
					},
					children: c || t("all")
				}, c))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
				open: create,
				onClose: () => setCreate(false),
				title: t("newEvent"),
				className: "event-create-sheet",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "grid gap-4",
					onSubmit: async (e) => {
						e.preventDefault();
						if (!supabase || !me.id) return;
						if (!date) {
							notify(t("chooseDate"));
							return;
						}
						if (!location) {
							setLocationPicker(true);
							return;
						}
						const { lng: longitude, lat: latitude } = locationCoordinates;
						let imageUrl = null;
						if (coverFile) {
							const path = `${me.id}/events/${crypto.randomUUID()}-${coverFile.name.replace(/[^\w.-]/g, "-")}`;
							const { error: uploadError } = await supabase.storage.from("news-media").upload(path, coverFile, {
								contentType: coverFile.type,
								upsert: false
							});
							if (uploadError) {
								notify(uploadError.message);
								return;
							}
							imageUrl = supabase.storage.from("news-media").getPublicUrl(path).data.publicUrl;
						}
						const { error } = await supabase.from("news_events").insert({
							author_id: me.id,
							title: title.trim(),
							location,
							latitude,
							longitude,
							category,
							image_url: imageUrl,
							starts_at: new Date(date).toISOString(),
							ends_at: end ? new Date(end).toISOString() : null
						});
						if (error) {
							notify(error.message);
							return;
						}
						await refresh();
						setSelected("");
						setCreate(false);
						setTitle("");
						setCoverFile(null);
						setCoverPreview("");
						sfx("success");
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							required: true,
							className: "news-input",
							placeholder: t("title"),
							value: title,
							onChange: (e) => setTitle(e.target.value)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "outline",
							onClick: () => setLocationPicker(true),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {}), location || t("selectLocation")]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: coverInput,
							type: "file",
							accept: "image/*",
							hidden: true,
							onChange: (event) => {
								const file = event.target.files?.[0];
								if (!file) return;
								setCoverFile(file);
								setCoverPreview(URL.createObjectURL(file));
								event.target.value = "";
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "outline",
							onClick: () => coverInput.current?.click(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, {}), coverFile?.name || t("upload")]
						}),
						coverPreview && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							className: "composer-media",
							src: coverPreview,
							alt: ""
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "segmented",
							children: [
								"Culture",
								"Rencontre",
								"Communauté"
							].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								className: category === c ? "selected" : "",
								type: "button",
								onClick: () => setCategory(c),
								children: c
							}, c))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "event-date-field",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("start") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "event-date-controls",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, {
									open: datePicker === "start",
									onOpenChange: (open) => setDatePicker(open ? "start" : null),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
										asChild: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "button",
											variant: "outline",
											className: "event-date-trigger",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { size: 17 }), date ? new Date(date).toLocaleDateString(locale === "ar" ? "ar" : locale === "en" ? "en-US" : "fr-FR", {
												day: "numeric",
												month: "long",
												year: "numeric"
											}) : t("chooseDate")]
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContent, {
										className: "event-date-popover",
										align: "start",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar$1, {
											mode: "single",
											selected: date ? new Date(date) : void 0,
											disabled: { before: dayStart(/* @__PURE__ */ new Date()) },
											onSelect: (selected) => {
												if (!selected) return;
												const next = withDateAndTime(selected, date);
												setDate(next);
												if (end && new Date(end) < new Date(next)) setEnd("");
												setDatePicker(null);
											}
										})
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									"aria-label": t("time"),
									className: "event-date-time",
									type: "time",
									required: true,
									disabled: !date,
									value: date.slice(11, 16),
									onChange: (e) => {
										if (date && e.target.value) setDate(`${date.slice(0, 11)}${e.target.value}`);
									}
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "event-date-field",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("end") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "event-date-controls",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, {
									open: datePicker === "end",
									onOpenChange: (open) => setDatePicker(open ? "end" : null),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
										asChild: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "button",
											variant: "outline",
											className: "event-date-trigger",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { size: 17 }), end ? new Date(end).toLocaleDateString(locale === "ar" ? "ar" : locale === "en" ? "en-US" : "fr-FR", {
												day: "numeric",
												month: "long",
												year: "numeric"
											}) : t("chooseDate")]
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContent, {
										className: "event-date-popover",
										align: "start",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar$1, {
											mode: "single",
											selected: end ? new Date(end) : void 0,
											disabled: { before: dayStart(date ? new Date(date) : /* @__PURE__ */ new Date()) },
											onSelect: (selected) => {
												if (!selected) return;
												setEnd(withDateAndTime(selected, end || date));
												setDatePicker(null);
											}
										})
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									"aria-label": `${t("time")} (${t("end")})`,
									className: "event-date-time",
									type: "time",
									disabled: !end,
									min: date && end.slice(0, 10) === date.slice(0, 10) ? date.slice(11, 16) : void 0,
									value: end.slice(11, 16),
									onChange: (e) => {
										if (end && e.target.value) setEnd(`${end.slice(0, 11)}${e.target.value}`);
									}
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "submit",
							children: t("publish")
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
				open: locationPicker,
				onClose: () => setLocationPicker(false),
				title: t("selectLocation"),
				keyboardAware: true,
				className: "event-location-picker-sheet",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
						fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-[300px] animate-pulse rounded-2xl bg-secondary" }),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationPicker, {
							lng: locationCoordinates.lng,
							lat: locationCoordinates.lat,
							onChange: setLocationCoordinates,
							onAddressChange: setLocation,
							className: "h-[300px] rounded-2xl"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "news-input",
						value: location,
						onChange: (event) => setLocation(event.target.value),
						placeholder: `${t("location")} (optional name)`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: () => {
							if (!location.trim()) setLocation(`${locationCoordinates.lat.toFixed(5)}, ${locationCoordinates.lng.toFixed(5)}`);
							setLocationPicker(false);
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {}), t("save")]
					})
				]
			})
		]
	});
}
var SplitComponent = EventMap;
//#endregion
export { SplitComponent as component };
