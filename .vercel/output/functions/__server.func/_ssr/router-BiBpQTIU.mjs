import { i as __toESM } from "../_runtime.mjs";
import { a as useNews, c as sfx, i as supabase, n as newsHead, t as NewsProvider } from "./store-Bax9hJsw.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime, r as Slot } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { r as AnimatePresence, t as useReducedMotion } from "../_libs/framer-motion+[...].mjs";
import { t as motion } from "../_libs/motion.mjs";
import { C as Quote, Ct as Bold, E as Phone, Et as AtSign, F as MessageCircle, G as Italic, H as List, L as MapPin, N as MessagesSquare, O as Pause, Ot as ArrowRight, S as RefreshCcw, T as Play, V as LoaderCircle, X as Heading, Y as Heart, _t as Check, a as Users, bt as CalendarDays, d as Tag, dt as Clapperboard, ft as Circle, gt as ChevronDown, h as Smile, i as Video, k as Newspaper, kt as ArrowLeft, mt as ChevronRight, nt as Construction, o as UserRound, p as Square, pt as CircleUserRound, q as Image, rt as Compass, s as UserPlus, t as X, ut as Clock, vt as Camera, w as Plus, wt as Bell, x as Search, y as Settings } from "../_libs/lucide-react.mjs";
import { t as __exportAll } from "./rolldown-runtime-D7D4PA-g.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { C as useRouter, _ as lazyRouteComponent, b as Link, d as Scripts, f as HeadContent, g as Outlet, h as createRouter, p as useRouterState, q as redirect, v as createFileRoute, x as useNavigate, y as createRootRouteWithContext } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { a as DialogOverlay$1, i as DialogDescription$1, n as DialogClose, o as DialogPortal$1, r as DialogContent$1, s as DialogTitle$1, t as Dialog$1 } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { a as DropdownMenuItemIndicator, c as DropdownMenuRadioItem$1, d as DropdownMenuSubTrigger$1, f as DropdownMenuTrigger$1, i as DropdownMenuItem$1, l as DropdownMenuSeparator$1, n as DropdownMenuCheckboxItem$1, o as DropdownMenuLabel$1, r as DropdownMenuContent$1, s as DropdownMenuPortal, t as DropdownMenu$1, u as DropdownMenuSubContent$1 } from "../_libs/@radix-ui/react-dropdown-menu+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/button-C4QrKBpA.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			editorial: "news-primary",
			quiet: "news-quiet",
			default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-9 px-4 py-2",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-10 rounded-md px-8",
			icon: "h-9 w-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/intro-flow-DDEiXmGz.js
var parseLanguage = (value) => value === "EN" ? "EN" : value === "AR" ? "AR" : "FR";
var parseStep = (value) => {
	const step = Number(value);
	return Number.isFinite(step) ? Math.min(3, Math.max(1, Math.floor(step))) : 1;
};
function words(lang, fr, en, ar) {
	return lang === "AR" ? ar : lang === "EN" ? en : fr;
}
var audio;
var muted = false;
var nextSoundIndex = 0;
var SOUND_PEAK_GAIN = .18;
var nextMelodies = [
	[392, 587],
	[
		440,
		659,
		880
	],
	[523, 784],
	[
		587,
		740,
		988
	],
	[
		659,
		831,
		1109
	]
];
function nextSoundNotes() {
	const notes = nextMelodies[nextSoundIndex % nextMelodies.length] ?? [392, 587];
	nextSoundIndex += 1;
	return notes;
}
var fixedNotes = {
	tap: [620],
	enter: [330, 494],
	exit: [494, 330],
	success: [
		440,
		554,
		659
	]
};
function soundCue(kind) {
	return kind === "next" ? [...nextSoundNotes()] : [...fixedNotes[kind]];
}
function playSound(kind = "tap") {
	if (muted || typeof window === "undefined") return;
	try {
		audio ??= new AudioContext();
		audio.resume();
		const now = audio.currentTime;
		soundCue(kind).forEach((frequency, index) => {
			if (!audio) return;
			const oscillator = audio.createOscillator();
			const gain = audio.createGain();
			oscillator.type = "sine";
			oscillator.frequency.setValueAtTime(frequency, now + index * .065);
			gain.gain.setValueAtTime(0, now + index * .065);
			gain.gain.linearRampToValueAtTime(SOUND_PEAK_GAIN, now + index * .065 + .012);
			gain.gain.exponentialRampToValueAtTime(.001, now + index * .065 + .19);
			oscillator.connect(gain);
			gain.connect(audio.destination);
			oscillator.start(now + index * .065);
			oscillator.stop(now + index * .065 + .2);
		});
	} catch {}
}
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/router-BiBpQTIU.js
var styles_default = "/assets/styles-Do7SLg5-.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message,
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var Dialog = Dialog$1;
var DialogPortal = DialogPortal$1;
var DialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay$1, {
	ref,
	className: cn("fixed inset-0 z-50 bg-foreground/20 backdrop-blur-xl data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props
}));
DialogOverlay.displayName = DialogOverlay$1.displayName;
var DialogContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
	ref,
	className: cn(className?.includes("news-sheet") ? "fixed z-50 gap-4 border bg-background shadow-lg" : "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
DialogContent.displayName = DialogContent$1.displayName;
var DialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-1.5 text-center sm:text-left", className),
	...props
});
DialogHeader.displayName = "DialogHeader";
var DialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
DialogFooter.displayName = "DialogFooter";
var DialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
	ref,
	className: cn("text-lg font-semibold leading-none tracking-tight", className),
	...props
}));
DialogTitle.displayName = DialogTitle$1.displayName;
var DialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
DialogDescription.displayName = DialogDescription$1.displayName;
var DropdownMenu = DropdownMenu$1;
var DropdownMenuTrigger = DropdownMenuTrigger$1;
var DropdownMenuSubTrigger = import_react.forwardRef(({ className, inset, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuSubTrigger$1, {
	ref,
	className: cn("flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none focus:bg-accent data-[state=open]:bg-accent [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", inset && "pl-8", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "ml-auto" })]
}));
DropdownMenuSubTrigger.displayName = DropdownMenuSubTrigger$1.displayName;
var DropdownMenuSubContent = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSubContent$1, {
	ref,
	className: cn("z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)", className),
	...props
}));
DropdownMenuSubContent.displayName = DropdownMenuSubContent$1.displayName;
var DropdownMenuContent = import_react.forwardRef(({ className, sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuPortal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuContent$1, {
	ref,
	sideOffset,
	className: cn("z-50 max-h-[var(--radix-dropdown-menu-content-available-height)] min-w-[8rem] overflow-y-auto overflow-x-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md", "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-dropdown-menu-content-transform-origin)", className),
	...props
}) }));
DropdownMenuContent.displayName = DropdownMenuContent$1.displayName;
var DropdownMenuItem = import_react.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItem$1, {
	ref,
	className: cn("relative flex cursor-default select-none items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&>svg]:size-4 [&>svg]:shrink-0", inset && "pl-8", className),
	...props
}));
DropdownMenuItem.displayName = DropdownMenuItem$1.displayName;
var DropdownMenuCheckboxItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuCheckboxItem$1, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }) })
	}), children]
}));
DropdownMenuCheckboxItem.displayName = DropdownMenuCheckboxItem$1.displayName;
var DropdownMenuRadioItem = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuRadioItem$1, {
	ref,
	className: cn("relative flex cursor-default select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50", className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "absolute left-2 flex h-3.5 w-3.5 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuItemIndicator, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "h-2 w-2 fill-current" }) })
	}), children]
}));
DropdownMenuRadioItem.displayName = DropdownMenuRadioItem$1.displayName;
var DropdownMenuLabel = import_react.forwardRef(({ className, inset, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuLabel$1, {
	ref,
	className: cn("px-2 py-1.5 text-sm font-semibold", inset && "pl-8", className),
	...props
}));
DropdownMenuLabel.displayName = DropdownMenuLabel$1.displayName;
var DropdownMenuSeparator = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuSeparator$1, {
	ref,
	className: cn("-mx-1 my-1 h-px bg-muted", className),
	...props
}));
DropdownMenuSeparator.displayName = DropdownMenuSeparator$1.displayName;
var DropdownMenuShortcut = ({ className, ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("ml-auto text-xs tracking-widest opacity-60", className),
		...props
	});
};
DropdownMenuShortcut.displayName = "DropdownMenuShortcut";
function Avatar({ index = 0, size = "md", className = "", src, name, fallback = "user" }) {
	const { me } = useNews();
	const photo = src ?? void 0;
	const [failedPhoto, setFailedPhoto] = (0, import_react.useState)();
	const showPhoto = Boolean(photo && failedPhoto !== photo);
	const initial = (name ?? me.name).trim().charAt(0).toLocaleUpperCase() || "N";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `news-avatar ${showPhoto ? "avatar-upload" : `avatar-${index}`} avatar-${size} ${fallback === "user" && !showPhoto ? "avatar-fallback-profile" : ""} ${className}`,
		children: showPhoto ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: photo,
			alt: "",
			loading: "eager",
			decoding: "async",
			onError: () => setFailedPhoto(photo)
		}) : fallback === "user" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, {
			className: "avatar-profile-icon",
			"aria-hidden": "true"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "avatar-initial",
			children: initial
		})
	});
}
function IconButton({ children, label, className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		variant: "ghost",
		size: "icon",
		title: label,
		"aria-label": label,
		className: `news-icon ${className ?? ""}`,
		...props,
		children
	});
}
function Sheet({ open, onClose, title, children, footer, variant = "sheet", keyboardAware = false, className = "", style }) {
	const [keyboardOpen, setKeyboardOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!open || typeof window === "undefined") return;
		const viewport = window.visualViewport;
		const updateHeight = () => {
			const top = Math.round(viewport?.offsetTop ?? 0);
			const height = Math.round(Math.min(viewport?.height ?? window.innerHeight, window.innerHeight));
			const bottom = Math.max(0, Math.round(window.innerHeight - top - height));
			document.documentElement.style.setProperty("--news-viewport-height", `${height}px`);
			document.documentElement.style.setProperty("--news-viewport-top", `${top}px`);
			document.documentElement.style.setProperty("--news-viewport-bottom", `${bottom}px`);
			setKeyboardOpen(window.innerHeight - height > 120);
		};
		updateHeight();
		viewport?.addEventListener("resize", updateHeight);
		viewport?.addEventListener("scroll", updateHeight);
		window.addEventListener("resize", updateHeight);
		return () => {
			viewport?.removeEventListener("resize", updateHeight);
			viewport?.removeEventListener("scroll", updateHeight);
			window.removeEventListener("resize", updateHeight);
		};
	}, [open]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange: (v) => {
			if (!v) {
				sfx("close");
				onClose();
			}
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: `news-sheet ${variant === "page" ? "news-sheet-page" : ""} ${keyboardOpen && (variant === "page" || keyboardAware) ? "keyboard-open" : ""} ${className}`,
			style,
			"aria-describedby": void 0,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "sheet-header",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "sheet-handle" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						className: "text-xl font-bold",
						children: title
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "sheet-body",
					children
				}),
				footer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "sheet-footer",
					children: footer
				})
			]
		})
	});
}
function FollowButton({ id, compact = false }) {
	const { following, t, toggleFollow } = useNews();
	const active = following.includes(id);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
		"aria-label": active ? t("unfollow") : t("follow"),
		variant: active ? "secondary" : "outline",
		className: `follow-control ${active ? "is-following" : ""} ${compact ? "follow-compact" : ""}`,
		onClick: () => {
			toggleFollow(id);
			sfx(active ? "tick" : "bloom");
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
			initial: {
				scale: .5,
				rotate: -45
			},
			animate: {
				scale: 1,
				rotate: 0
			},
			transition: {
				type: "spring",
				stiffness: 400,
				damping: 16
			},
			children: active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { size: 17 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 17 })
		}, String(active)), !compact && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: active ? t("unfollow") : t("follow") })]
	});
}
function EmojiPicker({ onSelect }) {
	const reduced = useReducedMotion();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "reaction-picker",
		children: [
			"❤️",
			"👏",
			"😂",
			"😮",
			"🥹",
			"🔥",
			"🙌",
			"☀️",
			"🌱",
			"🎬",
			"✨",
			"📍"
		].map((emoji, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			initial: reduced ? false : {
				scale: .4,
				y: 15
			},
			animate: {
				scale: 1,
				y: 0
			},
			transition: {
				type: "spring",
				delay: i * .025,
				stiffness: 300,
				damping: 17
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "ghost",
				className: "emoji-orbit",
				"aria-label": emoji,
				onClick: () => {
					sfx("bloom");
					onSelect(emoji);
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: emoji })
			})
		}, emoji))
	});
}
function Reveal({ children, className = "", delay = 0, dir }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		className,
		dir,
		initial: {
			opacity: 0,
			y: 18,
			filter: "blur(6px)"
		},
		animate: {
			opacity: 1,
			y: 0,
			filter: "blur(0px)"
		},
		transition: {
			duration: .65,
			delay,
			ease: [
				.16,
				1,
				.3,
				1
			]
		},
		children
	});
}
function LanguagePicker() {
	const { locale, setLocale, t } = useNews();
	const options = [
		{
			code: "fr",
			label: "Français",
			flag: "🇫🇷"
		},
		{
			code: "ar",
			label: "العربية",
			flag: "🌐"
		},
		{
			code: "en",
			label: "English",
			flag: "🇬🇧"
		}
	];
	const selected = options.find((option) => option.code === locale) ?? options[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			variant: "ghost",
			size: "sm",
			className: "language-trigger",
			"aria-label": t("language"),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": "true",
					children: selected.flag
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: selected.code.toUpperCase() }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 13 })
			]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuContent, {
		align: "end",
		className: "language-dropdown !z-[110]",
		children: options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
			onSelect: () => {
				sfx("tick");
				setLocale(option.code);
			},
			className: "language-option",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					"aria-hidden": "true",
					children: option.flag
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: option.label }),
				locale === option.code && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
					size: 15,
					className: "ml-auto text-primary"
				})
			]
		}, option.code))
	})] });
}
var news_welcome_art_default = "/assets/news-welcome-art-CQKbsX3O.png";
var news_login_art_default = "/assets/news-login-art-Co_Art0x.png";
function Onboarding() {
	const { stage, setStage, t, authReady, setAuthReady } = useNews();
	const [signup, setSignup] = (0, import_react.useState)(stage === "signup");
	const [phone, setPhone] = (0, import_react.useState)(false);
	const [country, setCountry] = (0, import_react.useState)("🇫🇷 +33");
	const [countries, setCountries] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [authError, setAuthError] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (stage === "signup") setSignup(true);
		if (stage === "login") setSignup(false);
	}, [stage]);
	if (!authReady) return null;
	const beginOAuth = async (provider) => {
		if (!supabase) {
			setAuthError("Authentication is not configured for this project.");
			return;
		}
		setBusy(true);
		setAuthReady(false);
		setAuthError("");
		sfx("open");
		try {
			const { error } = await supabase.auth.signInWithOAuth({
				provider,
				options: { redirectTo: "https://cc-news.netlify.app/" }
			});
			if (error) throw error;
		} catch (error) {
			setBusy(false);
			setAuthReady(true);
			setAuthError(error instanceof Error ? error.message : String(error));
		}
	};
	const submitCredentials = async (event) => {
		event.preventDefault();
		if (!supabase || busy) {
			setAuthError("Authentication is not configured for this project.");
			return;
		}
		const form = new FormData(event.currentTarget);
		const password = String(form.get("password") ?? "");
		const name = String(form.get("name") ?? "").trim();
		const email = String(form.get("email") ?? "").trim();
		const phoneNumber = String(form.get("phone") ?? "").replace(/\D/g, "");
		const countryCode = country.split(" ").at(-1)?.replace(/\D/g, "") ?? "";
		const formattedPhone = `+${countryCode}${phoneNumber.startsWith(countryCode) ? phoneNumber.slice(countryCode.length) : phoneNumber.replace(/^0/, "")}`;
		setBusy(true);
		setAuthReady(false);
		setAuthError("");
		sfx("confirm");
		try {
			const result = signup ? phone ? await supabase.auth.signUp({
				phone: formattedPhone,
				password,
				options: { data: { name } }
			}) : await supabase.auth.signUp({
				email,
				password,
				options: { data: { name } }
			}) : phone ? await supabase.auth.signInWithPassword({
				phone: formattedPhone,
				password
			}) : await supabase.auth.signInWithPassword({
				email,
				password
			});
			setBusy(false);
			if (result.error) {
				setAuthReady(true);
				setAuthError(result.error.message);
				return;
			}
			if (result.data.session) setStage("feed");
			else {
				setAuthReady(true);
				setAuthError("Check your email or phone to confirm your account.");
			}
		} catch (error) {
			setBusy(false);
			setAuthReady(true);
			setAuthError(error instanceof Error ? error.message : String(error));
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: stage !== "feed" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
		className: "onboarding",
		initial: { opacity: 1 },
		exit: {
			opacity: 0,
			scale: 1.025,
			filter: "blur(12px)"
		},
		transition: { duration: .65 },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				className: "onboarding-backdrop",
				src: "/assets/people-grid-B9FNl5ze.jpg",
				alt: "Community members"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "onboarding-shade" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "onboarding-top",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "wordmark",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"C",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "brand-accent",
							children: "."
						}),
						"C",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "brand-accent",
							children: "."
						}),
						"NEWS"
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LanguagePicker, {})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "onboarding-body",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
					mode: "wait",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						className: `onboarding-stage onboarding-stage-${stage}`,
						initial: {
							opacity: 0,
							y: 30,
							filter: "blur(12px)"
						},
						animate: {
							opacity: 1,
							y: 0,
							filter: "blur(0px)"
						},
						exit: {
							opacity: 0,
							y: -20,
							filter: "blur(8px)"
						},
						transition: {
							duration: .7,
							ease: [
								.16,
								1,
								.3,
								1
							]
						},
						children: stage === "role" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "welcome-layout",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
									className: "welcome-copy",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "onboarding-eyebrow",
										children: t("welcome")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: t("choose") })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "welcome-art",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: news_welcome_art_default,
										alt: "A newspaper, globe, and conversation symbol"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "role-choices",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										className: "role-choice",
										variant: "ghost",
										onClick: () => {
											sfx("mode");
											setStage("signup");
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "role-symbol",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "role-copy",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: t("civilian") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("civilhint") })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "role-arrow coral",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										className: "role-choice",
										variant: "ghost",
										onClick: () => {
											sfx("open");
											sfx("open");
											setStage("journalist");
										},
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "role-symbol",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Newspaper, {})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "role-copy",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: t("journalist") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("prohint") })]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "role-arrow",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
											})
										]
									})]
								})
							]
						}) : stage === "journalist" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "journalist-page",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "ghost",
									size: "sm",
									onClick: () => setStage("feed"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {}), t("back")]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "journalist-mark",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Construction, {})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "onboarding-eyebrow",
									children: ["C.C.NEWS · ", t("journalist")]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: t("journalist") }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "journalist-copy",
									children: t("maintenance")
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "auth-layout",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "auth-art",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: news_login_art_default,
									alt: "A sculptural C.C.NEWS newspaper"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "auth-content",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										className: "auth-back",
										variant: "ghost",
										size: "sm",
										onClick: () => {
											sfx("close");
											setSignup(false);
											setStage("feed");
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {}), t("back")]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [signup ? t("signup") : t("login"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "." })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "auth-subtitle",
										children: [t("civilian"), " · C.C.NEWS"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "providers",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "outline",
											className: "social-login",
											type: "button",
											disabled: busy,
											onClick: () => void beginOAuth("google"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GoogleMark, {}), t("google")]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "outline",
											className: "social-login",
											type: "button",
											disabled: busy,
											onClick: () => void beginOAuth("apple"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppleMark, {}), t("apple")]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "auth-divider",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											t("email"),
											" / ",
											t("phone")
										] })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "segmented auth-methods",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "ghost",
											className: !phone ? "selected" : "",
											type: "button",
											onClick: () => {
												sfx("select");
												setPhone(false);
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AtSign, {}), t("email")]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											variant: "ghost",
											className: phone ? "selected" : "",
											type: "button",
											onClick: () => {
												sfx("select");
												setPhone(true);
											},
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {}), t("phone")]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
										className: "auth-form",
										onSubmit: (event) => void submitCredentials(event),
										children: [
											signup && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												className: "news-input",
												placeholder: t("name"),
												name: "name",
												required: true,
												autoComplete: "name"
											}),
											phone ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "phone-fields",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													className: "country-code",
													type: "button",
													variant: "outline",
													onClick: () => {
														sfx("open");
														setCountries(true);
													},
													children: country
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
													className: "news-input min-w-0",
													placeholder: t("phone"),
													name: "phone",
													type: "tel",
													autoComplete: "tel-national",
													inputMode: "tel",
													required: true
												})]
											}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												className: "news-input",
												placeholder: t("email"),
												name: "email",
												type: "email",
												required: true,
												autoComplete: "email"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												className: "news-input",
												placeholder: t("password"),
												name: "password",
												type: "password",
												minLength: 8,
												required: true,
												autoComplete: signup ? "new-password" : "current-password"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
												type: "submit",
												className: "rounded-full",
												disabled: busy,
												children: busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : t("continue")
											})
										]
									}),
									authError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "auth-error",
										role: "alert",
										children: authError
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "link",
										className: "account-switch",
										onClick: () => {
											sfx("mode");
											setSignup((current) => !current);
										},
										children: signup ? t("login") : t("signup")
									})
								]
							})]
						})
					}, stage)
				})
			}),
			stage !== "journalist" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "onboarding-footer",
				children: "Worldwide News"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
				open: countries,
				onClose: () => setCountries(false),
				title: t("phone"),
				children: [
					"🇵🇱 +48",
					"🇫🇷 +33",
					"🇹🇳 +216",
					"🇲🇦 +212",
					"🇬🇧 +44",
					"🇺🇸 +1",
					"🇩🇪 +49",
					"🇸🇦 +966",
					"🇦🇪 +971"
				].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					onClick: () => {
						setCountry(c);
						setCountries(false);
					},
					children: c
				}, c))
			})
		]
	}) });
}
function AppleMark() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		"aria-hidden": "true",
		viewBox: "0 0 24 24",
		fill: "currentColor",
		className: "h-5 w-5",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
			d: "M16.365 1.43c0 1.14-.416 2.263-1.162 3.139-.867 1.018-2.282 1.798-3.67 1.7-.18-1.112.476-2.296 1.233-3.19.835-.994 2.291-1.73 3.599-1.649zM20.914 17.2c-.649 1.504-.96 2.176-1.796 3.502-1.166 1.849-2.809 4.155-4.842 4.174-1.808.016-2.275-1.18-4.73-1.167-2.455.012-2.97 1.187-4.778 1.17-2.033-.018-3.588-2.1-4.754-3.95-3.26-5.167-3.602-11.23-1.59-14.48 1.43-2.27 3.689-3.6 5.812-3.6 2.165 0 3.525 1.186 5.315 1.186 1.736 0 2.794-1.188 5.3-1.188 1.89 0 3.89 1.03 5.316 2.808-4.67 2.56-3.91 9.23.747 11.545z",
			transform: "translate(1.5 0) scale(.9)"
		})
	});
}
function GoogleMark() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		viewBox: "0 0 48 48",
		"aria-hidden": "true",
		className: "google-mark",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "#4285f4",
				d: "M47.5 24.5c0-1.6-.1-3.1-.4-4.6H24v8.7h13.2a11.3 11.3 0 0 1-4.8 7.4l7.5 5.8c4.5-4.2 7.6-10.4 7.6-17.3Z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "#34a853",
				d: "M24 48c6.5 0 11.9-2.2 15.9-6.1l-7.5-5.8c-2.1 1.4-4.8 2.3-8.4 2.3-6.4 0-11.8-4.3-13.8-10.1l-7.8 6C6.3 42.3 14.5 48 24 48Z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "#fbbc05",
				d: "M10.2 28.3a14.4 14.4 0 0 1 0-8.6l-7.8-6a24 24 0 0 0 0 20.6l7.8-6Z"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				fill: "#ea4335",
				d: "M24 9.5c3.6 0 6.8 1.2 9.3 3.6l6.9-6.9C36 2.3 30.5 0 24 0 14.5 0 6.3 5.7 2.4 13.7l7.8 6C12.2 13.8 17.6 9.5 24 9.5Z"
			})
		]
	});
}
var LocationPicker = (0, import_react.lazy)(() => import("./LocationPicker-Bf3ejoOm.mjs"));
function serializeInline(node) {
	if (node.nodeType === Node.TEXT_NODE) return node.textContent ?? "";
	if (!(node instanceof HTMLElement)) return "";
	if (node.tagName === "BR") return "\n";
	const content = Array.from(node.childNodes).map(serializeInline).join("");
	if (node.tagName === "STRONG" || node.tagName === "B") return `**${content}**`;
	if (node.tagName === "EM" || node.tagName === "I") return `*${content}*`;
	return content;
}
function serializeEditor(editor) {
	return Array.from(editor.childNodes).map((node) => {
		if (!(node instanceof HTMLElement)) return serializeInline(node);
		if (node.tagName === "UL" || node.tagName === "OL") return Array.from(node.querySelectorAll(":scope > li")).map((item) => `- ${serializeInline(item)}`).join("\n");
		const content = serializeInline(node);
		if (node.tagName === "H1" || node.tagName === "H2" || node.tagName === "H3") return `# ${content}`;
		if (node.tagName === "BLOCKQUOTE") return content.split("\n").map((line) => `> ${line}`).join("\n");
		return content;
	}).filter(Boolean).join("\n");
}
function Composer() {
	const { composer, setComposer, setAuthPromptOpen, t, me, refresh, notify, setPosts } = useNews();
	const [text, setText] = (0, import_react.useState)("");
	const [tags, setTags] = (0, import_react.useState)([]);
	const [tagDraft, setTagDraft] = (0, import_react.useState)("");
	const [tagInputOpen, setTagInputOpen] = (0, import_react.useState)(false);
	const [attachments, setAttachments] = (0, import_react.useState)([]);
	const [location, setLocation] = (0, import_react.useState)("");
	const [picker, setPicker] = (0, import_react.useState)(null);
	const [expiry, setExpiry] = (0, import_react.useState)(0);
	const [file, setFile] = (0, import_react.useState)(null);
	const [publishing, setPublishing] = (0, import_react.useState)(false);
	const imageInput = (0, import_react.useRef)(null);
	const videoInput = (0, import_react.useRef)(null);
	const textInput = (0, import_react.useRef)(null);
	const tagInput = (0, import_react.useRef)(null);
	const [place, setPlace] = (0, import_react.useState)("");
	const [coordinates, setCoordinates] = (0, import_react.useState)({
		lng: 3.0586,
		lat: 36.7538
	});
	const addTag = (value) => {
		const tag = value.replace(/^#/, "").trim().replace(/\s+/g, " ");
		if (!tag || tag.length > 30 || !/^[\p{L}\p{N}_ -]+$/u.test(tag) || tags.length >= 8) return;
		setTags((current) => current.some((existing) => existing.toLocaleLowerCase() === tag.toLocaleLowerCase()) ? current : [...current, tag]);
		setTagDraft("");
	};
	const publish = async (mediaToPublish = attachments) => {
		if (!supabase) {
			notify("Publishing is unavailable right now. Please try again later.");
			return false;
		}
		if (!me.id) {
			setAuthPromptOpen(true);
			return false;
		}
		if (publishing) return false;
		const isDraft = mediaToPublish === attachments;
		const storage = supabase.storage.from("news-media");
		setPublishing(true);
		try {
			const uploads = await Promise.all(mediaToPublish.map(async (attachment) => {
				const path = `${me.id}/posts/${crypto.randomUUID()}-${attachment.file.name.replace(/[^\w.-]/g, "-")}`;
				const contentType = attachment.video ? attachment.file.type.split(";")[0]?.trim().toLowerCase() ?? "" : attachment.file.type;
				if (attachment.video && ![
					"video/mp4",
					"video/webm",
					"video/quicktime"
				].includes(contentType)) return {
					path,
					url: "",
					error: /* @__PURE__ */ new Error("Video uploads must be MP4, WebM, or QuickTime files.")
				};
				try {
					const { error } = await storage.upload(path, attachment.file, {
						contentType,
						upsert: false
					});
					return {
						path,
						url: storage.getPublicUrl(path).data.publicUrl,
						error
					};
				} catch (error) {
					return {
						path,
						url: "",
						error: error instanceof Error ? error : new Error(String(error))
					};
				}
			}));
			const uploadError = uploads.find((upload) => upload.error)?.error;
			const mediaPaths = uploads.filter((upload) => !upload.error).map((upload) => upload.path);
			if (uploadError) {
				if (mediaPaths.length) await storage.remove(mediaPaths);
				notify(uploadError.message);
				return false;
			}
			const mediaUrls = uploads.map((upload) => upload.url);
			const mediaType = mediaToPublish[0]?.video ? "video" : mediaToPublish.length ? "image" : null;
			const postId = crypto.randomUUID();
			const { error } = await supabase.from("news_posts").insert({
				id: postId,
				author_id: me.id,
				body: isDraft ? text.trim() : "",
				tags: isDraft ? tags : [],
				media_url: mediaUrls[0] ?? null,
				media_urls: mediaType === "image" ? mediaUrls : [],
				media_type: mediaType,
				location: isDraft ? location || null : null,
				latitude: isDraft && location ? coordinates.lat : null,
				longitude: isDraft && location ? coordinates.lng : null,
				expires_at: isDraft && expiry ? new Date(Date.now() + expiry).toISOString() : null
			});
			if (error) {
				if (mediaPaths.length) await storage.remove(mediaPaths);
				notify(error.message);
				return false;
			}
			setPosts((current) => [{
				id: postId,
				person: me.id,
				text: isDraft ? text.trim() : "",
				...isDraft && tags.length ? { tags } : {},
				...mediaType === "image" && mediaUrls.length ? {
					image: mediaUrls[0],
					images: mediaUrls
				} : {},
				...mediaType === "video" && mediaUrls[0] ? { video: mediaUrls[0] } : {},
				...isDraft && location ? { location } : {},
				likes: 0,
				views: 0,
				comments: [],
				saved: false,
				...isDraft && expiry ? { expires: Date.now() + expiry } : {},
				created: 0
			}, ...current.filter((post) => post.id !== postId)]);
			refresh();
			const app = document.querySelector(".news-app");
			if (app) app.scrollTop = 0;
			if (isDraft) {
				setText("");
				setTags([]);
				setTagDraft("");
				setTagInputOpen(false);
				if (textInput.current) textInput.current.innerHTML = "";
				attachments.forEach((attachment) => URL.revokeObjectURL(attachment.url));
				setAttachments([]);
				setLocation("");
				setComposer(false);
			}
			sfx("success");
			return true;
		} catch (error) {
			notify(error instanceof Error ? error.message : String(error));
			return false;
		} finally {
			setPublishing(false);
		}
	};
	const publishRef = (0, import_react.useRef)(publish);
	publishRef.current = publish;
	(0, import_react.useEffect)(() => {
		const onCameraPublish = (event) => {
			const detail = event.detail;
			if (!detail?.file) return;
			publishRef.current([{
				file: detail.file,
				url: detail.url,
				video: detail.video
			}]).then(detail.onComplete, () => detail.onComplete(false));
		};
		window.addEventListener("ccnews:publish-camera-media", onCameraPublish);
		return () => window.removeEventListener("ccnews:publish-camera-media", onCameraPublish);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
			open: composer,
			onClose: () => setComposer(false),
			title: t("create"),
			variant: "page",
			footer: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				disabled: publishing || !text.trim() && !attachments.length,
				className: "w-full rounded-full publish-button",
				onClick: () => void publish(),
				children: [publishing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
					className: "animate-spin",
					size: 17
				}), t("publish")]
			}),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
						index: me.avatar,
						src: me.photo ?? null
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: me.name })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					ref: textInput,
					className: "composer-text",
					contentEditable: true,
					suppressContentEditableWarning: true,
					role: "textbox",
					"aria-multiline": "true",
					"data-placeholder": t("postplaceholder"),
					onInput: (event) => setText(serializeEditor(event.currentTarget))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "composer-format-tools",
					role: "toolbar",
					"aria-label": "Text formatting",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "ghost",
							className: "composer-format-button",
							"aria-label": t("bold"),
							title: t("bold"),
							onPointerDown: (event) => event.preventDefault(),
							onClick: () => {
								textInput.current?.focus();
								document.execCommand("bold");
								if (textInput.current) setText(serializeEditor(textInput.current));
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bold, {
								size: 16,
								strokeWidth: 2.5
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("bold") })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "ghost",
							className: "composer-format-button",
							"aria-label": t("italic"),
							title: t("italic"),
							onPointerDown: (event) => event.preventDefault(),
							onClick: () => {
								textInput.current?.focus();
								document.execCommand("italic");
								if (textInput.current) setText(serializeEditor(textInput.current));
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Italic, {
								size: 16,
								strokeWidth: 2.2
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("italic") })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "ghost",
							className: "composer-format-button",
							"aria-label": t("title"),
							title: t("title"),
							onPointerDown: (event) => event.preventDefault(),
							onClick: () => {
								textInput.current?.focus();
								document.execCommand("formatBlock", false, "H2");
								if (textInput.current) setText(serializeEditor(textInput.current));
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
								size: 17,
								strokeWidth: 2.2
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("title") })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "ghost",
							className: "composer-format-button",
							"aria-label": t("list"),
							title: t("list"),
							onPointerDown: (event) => event.preventDefault(),
							onClick: () => {
								textInput.current?.focus();
								document.execCommand("insertUnorderedList");
								if (textInput.current) setText(serializeEditor(textInput.current));
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(List, {
								size: 17,
								strokeWidth: 2.2
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("list") })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "ghost",
							className: "composer-format-button",
							"aria-label": t("quote"),
							title: t("quote"),
							onPointerDown: (event) => event.preventDefault(),
							onClick: () => {
								textInput.current?.focus();
								document.execCommand("formatBlock", false, "BLOCKQUOTE");
								if (textInput.current) setText(serializeEditor(textInput.current));
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quote, {
								size: 16,
								strokeWidth: 2.2
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("quote") })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "composer-tag-tools",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "ghost",
							className: "composer-tag-add",
							onClick: () => {
								setTagInputOpen(true);
								requestAnimationFrame(() => tagInput.current?.focus());
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { size: 16 }), t("addTag")]
						}),
						tags.map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "composer-tag-chip",
							children: [
								"#",
								tag,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": `${t("removeTag")} ${tag}`,
									onClick: () => setTags((current) => current.filter((item) => item !== tag)),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 13 })
								})
							]
						}, tag)),
						tagInputOpen && tags.length < 8 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							className: "composer-tag-form",
							onSubmit: (event) => {
								event.preventDefault();
								addTag(tagDraft);
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								ref: tagInput,
								value: tagDraft,
								maxLength: 30,
								"aria-label": t("tagPlaceholder"),
								placeholder: t("tagPlaceholder"),
								onChange: (event) => setTagDraft(event.target.value)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								variant: "ghost",
								"aria-label": t("addTag"),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 16 })
							})]
						})
					]
				}),
				attachments.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `composer-attachments ${attachments[0]?.video ? "has-video" : `photo-count-${Math.min(attachments.length, 5)}`}`,
					children: attachments.map((attachment, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "composer-attachment",
						children: [
							attachment.video ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
								src: attachment.url,
								playsInline: true,
								muted: true
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: attachment.url,
								alt: ""
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Remove media",
								onClick: () => {
									URL.revokeObjectURL(attachment.url);
									setAttachments((items) => items.filter((_, itemIndex) => itemIndex !== index));
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 14 })
							}),
							index === 4 && attachments.length > 5 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "composer-more-count",
								children: ["+", attachments.length - 5]
							})
						]
					}, attachment.url))
				}),
				location && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm text-primary flex gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { size: 16 }), location]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					ref: imageInput,
					type: "file",
					accept: "image/*",
					multiple: true,
					hidden: true,
					onChange: (e) => {
						const files = Array.from(e.target.files ?? []);
						if (files.length) setAttachments((items) => {
							items.filter((item) => item.video).forEach((item) => URL.revokeObjectURL(item.url));
							return [...items.filter((item) => !item.video), ...files.map((file) => ({
								file,
								url: URL.createObjectURL(file),
								video: false
							}))];
						});
						e.target.value = "";
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					ref: videoInput,
					type: "file",
					accept: "video/*",
					hidden: true,
					onChange: (e) => {
						const selectedFile = e.target.files?.[0];
						if (selectedFile) {
							attachments.forEach((attachment) => URL.revokeObjectURL(attachment.url));
							setAttachments([{
								file: selectedFile,
								url: URL.createObjectURL(selectedFile),
								video: true
							}]);
							e.target.value = "";
						}
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "composer-tools",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "ghost",
							className: "media-action",
							onClick: () => imageInput.current?.click(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, {
								size: 18,
								strokeWidth: 1.9
							}), t("photo")]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "ghost",
							className: "media-action",
							onClick: () => videoInput.current?.click(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, {
								size: 18,
								strokeWidth: 1.9
							}), t("video")]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "ghost",
							className: "media-action",
							onClick: () => setPicker("location"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
								size: 18,
								strokeWidth: 1.9
							}), t("location")]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "ghost",
							className: "media-action",
							onClick: () => setPicker("expires"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
								size: 18,
								strokeWidth: 1.9
							}), t("duration")]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "ghost",
							className: "media-action",
							onClick: () => setPicker("emoji"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smile, {
								size: 18,
								strokeWidth: 1.9
							}), t("emoji")]
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
			open: picker === "location",
			onClose: () => setPicker(null),
			title: t("selectLocation"),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_react.Suspense, {
					fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-[300px] animate-pulse rounded-2xl bg-secondary" }),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocationPicker, {
						lng: coordinates.lng,
						lat: coordinates.lat,
						onChange: setCoordinates,
						onAddressChange: setPlace,
						className: "h-[300px] rounded-2xl"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "news-input",
					placeholder: `${t("location")} (optional name)`,
					value: place,
					onChange: (e) => setPlace(e.target.value)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: () => {
						setLocation(place.trim() || `${coordinates.lat.toFixed(5)}, ${coordinates.lng.toFixed(5)}`);
						setPicker(null);
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {}), t("save")]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
			open: picker === "expires",
			onClose: () => setPicker(null),
			title: t("expires"),
			children: [
				{
					n: 0,
					w: "forever"
				},
				{
					n: 864e5,
					w: "day"
				},
				{
					n: 6048e5,
					w: "week"
				}
			].map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: expiry === o.n ? "secondary" : "ghost",
				onClick: () => {
					setExpiry(o.n);
					setPicker(null);
				},
				children: t(o.w)
			}, o.n))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
			open: picker === "emoji",
			onClose: () => setPicker(null),
			title: t("reactions"),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmojiPicker, { onSelect: (e) => {
				textInput.current?.focus();
				document.execCommand("insertText", false, e);
				if (textInput.current) setText(serializeEditor(textInput.current));
				setPicker(null);
			} })
		})
	] });
}
var navigation = [
	{
		to: "/",
		word: "feed",
		icon: Newspaper
	},
	{
		to: "/videos",
		word: "videos",
		icon: Clapperboard
	},
	{
		to: "/map",
		word: "map",
		icon: Compass
	},
	{
		to: "/chat",
		word: "messages",
		icon: MessagesSquare
	},
	{
		to: "/profile",
		word: "profile",
		icon: CircleUserRound
	}
];
function NewsShell({ children }) {
	const { locale, theme, t, posts, postsLoading, feedRefreshing, me, setComposer, authPromptOpen, setAuthPromptOpen, setStage, notice, people, notifications: newsNotifications, markNotificationRead, markAllNotificationsRead } = useNews();
	const navigate = useNavigate();
	const path = useRouterState({ select: (s) => s.location.pathname });
	const [profileScrolled, setProfileScrolled] = (0, import_react.useState)(false);
	const appRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (authPromptOpen) sfx("open");
	}, [authPromptOpen]);
	const [notificationsOpen, setNotificationsOpen] = (0, import_react.useState)(false);
	const [search, setSearch] = (0, import_react.useState)(false);
	const [query, setQuery] = (0, import_react.useState)("");
	const [cameraOpen, setCameraOpen] = (0, import_react.useState)(false);
	const [cameraMode, setCameraMode] = (0, import_react.useState)("photo");
	const [cameraFacingMode, setCameraFacingMode] = (0, import_react.useState)("environment");
	const [cameraPreview, setCameraPreview] = (0, import_react.useState)(null);
	const [cameraPublishing, setCameraPublishing] = (0, import_react.useState)(false);
	const cameraStreamRef = (0, import_react.useRef)(null);
	const cameraVideoRef = (0, import_react.useRef)(null);
	const cameraPreviewVideoRef = (0, import_react.useRef)(null);
	const mediaRecorderRef = (0, import_react.useRef)(null);
	const recordedChunksRef = (0, import_react.useRef)([]);
	const recordingCountdownRef = (0, import_react.useRef)(null);
	const [isRecording, setIsRecording] = (0, import_react.useState)(false);
	const [recordingSecondsLeft, setRecordingSecondsLeft] = (0, import_react.useState)(60);
	const [cameraReady, setCameraReady] = (0, import_react.useState)(false);
	const [previewTime, setPreviewTime] = (0, import_react.useState)(0);
	const [previewDuration, setPreviewDuration] = (0, import_react.useState)(0);
	const [previewPlaying, setPreviewPlaying] = (0, import_react.useState)(false);
	const home = path === "/";
	const homeLoading = home && (postsLoading && !posts.length || feedRefreshing);
	const map = path === "/map";
	const videoFeed = path === "/videos";
	const ownProfile = path === "/profile";
	(0, import_react.useEffect)(() => {
		const app = appRef.current;
		if (!app) return;
		const updateScrollState = () => {
			const scrollTop = app.scrollTop;
			if (ownProfile) setProfileScrolled(scrollTop > 16);
		};
		if (!ownProfile) return;
		updateScrollState();
		app.addEventListener("scroll", updateScrollState, { passive: true });
		return () => app.removeEventListener("scroll", updateScrollState);
	}, [ownProfile]);
	(0, import_react.useEffect)(() => {
		if (!cameraOpen) {
			if (cameraStreamRef.current) {
				cameraStreamRef.current.getTracks().forEach((track) => track.stop());
				cameraStreamRef.current = null;
			}
			if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") mediaRecorderRef.current.stop();
			setIsRecording(false);
			mediaRecorderRef.current = null;
			recordedChunksRef.current = [];
			return;
		}
		let cancelled = false;
		let openingStream = null;
		const openCamera = async () => {
			if (!navigator.mediaDevices?.getUserMedia) {
				setCameraOpen(false);
				return;
			}
			try {
				const stream = await navigator.mediaDevices.getUserMedia({
					video: { facingMode: cameraFacingMode },
					audio: cameraMode === "video"
				});
				if (cancelled) {
					stream.getTracks().forEach((track) => track.stop());
					return;
				}
				openingStream = stream;
				cameraStreamRef.current = stream;
				const videoElement = cameraVideoRef.current;
				if (videoElement) {
					videoElement.srcObject = stream;
					await videoElement.play();
					await new Promise((resolve, reject) => {
						const finish = () => {
							window.clearTimeout(timeout);
							videoElement.removeEventListener("loadeddata", checkFrame);
							videoElement.removeEventListener("resize", checkFrame);
						};
						const checkFrame = () => {
							if (videoElement.readyState < HTMLMediaElement.HAVE_CURRENT_DATA || videoElement.videoWidth === 0) return;
							finish();
							resolve();
						};
						const timeout = window.setTimeout(() => {
							finish();
							reject(/* @__PURE__ */ new Error("Camera frame did not become available."));
						}, 1e4);
						videoElement.addEventListener("loadeddata", checkFrame);
						videoElement.addEventListener("resize", checkFrame);
						checkFrame();
					});
				}
				if (cancelled) return;
				setCameraReady(true);
			} catch {
				if (!cancelled) setCameraOpen(false);
			}
		};
		openCamera();
		return () => {
			cancelled = true;
			if (cameraStreamRef.current) {
				cameraStreamRef.current.getTracks().forEach((track) => track.stop());
				cameraStreamRef.current = null;
			}
			if (openingStream && cameraVideoRef.current?.srcObject === openingStream) cameraVideoRef.current.srcObject = null;
			if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") mediaRecorderRef.current.stop();
			if (recordingCountdownRef.current !== null) {
				window.clearInterval(recordingCountdownRef.current);
				recordingCountdownRef.current = null;
			}
			recordedChunksRef.current = [];
			setCameraReady(false);
		};
	}, [
		cameraOpen,
		cameraMode,
		cameraFacingMode
	]);
	const flushCameraCapture = (file, url, video) => {
		setPreviewTime(0);
		setPreviewDuration(0);
		setPreviewPlaying(false);
		setCameraPreview({
			file,
			url,
			video
		});
	};
	const handleCameraAction = async () => {
		const stream = cameraStreamRef.current;
		const videoElement = cameraVideoRef.current;
		if (!stream || !videoElement) return;
		if (cameraMode === "photo") {
			const canvas = document.createElement("canvas");
			const width = videoElement.videoWidth || 1280;
			const height = videoElement.videoHeight || 720;
			canvas.width = width;
			canvas.height = height;
			const context = canvas.getContext("2d");
			if (!context) return;
			context.drawImage(videoElement, 0, 0, width, height);
			const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/jpeg", .92));
			if (!blob) return;
			const file = new File([blob], `camera-shot-${Date.now()}.jpg`, { type: "image/jpeg" });
			flushCameraCapture(file, URL.createObjectURL(file), false);
			return;
		}
		if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") {
			mediaRecorderRef.current.stop();
			setIsRecording(false);
			if (recordingCountdownRef.current !== null) {
				window.clearInterval(recordingCountdownRef.current);
				recordingCountdownRef.current = null;
			}
			return;
		}
		recordedChunksRef.current = [];
		const mimeType = [
			"video/webm;codecs=vp8,opus",
			"video/webm",
			"video/mp4"
		].find((type) => MediaRecorder.isTypeSupported(type));
		const recorder = new MediaRecorder(stream, {
			...mimeType ? { mimeType } : {},
			videoBitsPerSecond: 15e5,
			audioBitsPerSecond: 96e3
		});
		const recordingMimeType = recorder.mimeType || mimeType || "video/webm";
		mediaRecorderRef.current = recorder;
		recorder.ondataavailable = (event) => {
			if (event.data.size > 0) recordedChunksRef.current.push(event.data);
		};
		recorder.onstop = () => {
			setIsRecording(false);
			if (recordingCountdownRef.current !== null) {
				window.clearInterval(recordingCountdownRef.current);
				recordingCountdownRef.current = null;
			}
			const chunkBlob = new Blob(recordedChunksRef.current, { type: recordingMimeType });
			const extension = recordingMimeType.includes("mp4") ? "mp4" : "webm";
			const file = new File([chunkBlob], `camera-video-${Date.now()}.${extension}`, { type: recordingMimeType });
			flushCameraCapture(file, URL.createObjectURL(file), true);
		};
		recorder.start();
		setIsRecording(true);
		setRecordingSecondsLeft(60);
		let secondsLeft = 60;
		recordingCountdownRef.current = window.setInterval(() => {
			secondsLeft = Math.max(0, secondsLeft - 1);
			setRecordingSecondsLeft(secondsLeft);
			if (secondsLeft === 0) {
				if (recordingCountdownRef.current !== null) {
					window.clearInterval(recordingCountdownRef.current);
					recordingCountdownRef.current = null;
				}
				if (recorder.state === "recording") recorder.stop();
			}
		}, 1e3);
	};
	const publishCameraCapture = () => {
		if (!cameraPreview || cameraPublishing) return;
		if (!me.id) {
			setAuthPromptOpen(true);
			return;
		}
		const startedAt = Date.now();
		setCameraPublishing(true);
		window.dispatchEvent(new CustomEvent("ccnews:publish-camera-media", { detail: {
			file: cameraPreview.file,
			url: cameraPreview.url,
			video: cameraPreview.video,
			onComplete: (published) => {
				const finish = () => {
					setCameraPublishing(false);
					if (!published) return;
					URL.revokeObjectURL(cameraPreview.url);
					setCameraOpen(false);
					setCameraPreview(null);
				};
				window.setTimeout(finish, Math.max(0, 350 - (Date.now() - startedAt)));
			}
		} }));
	};
	const toggleCameraPreviewPlayback = () => {
		const video = cameraPreviewVideoRef.current;
		if (!video) return;
		if (video.paused) video.play().catch(() => void 0);
		else video.pause();
	};
	const formatCameraTime = (time) => {
		const seconds = Math.floor(Number.isFinite(time) ? time : 0);
		return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
	};
	const closeCamera = () => {
		const recorder = mediaRecorderRef.current;
		if (recorder && recorder.state !== "inactive") {
			recorder.onstop = null;
			recorder.stop();
		}
		if (recordingCountdownRef.current !== null) {
			window.clearInterval(recordingCountdownRef.current);
			recordingCountdownRef.current = null;
		}
		cameraStreamRef.current?.getTracks().forEach((track) => track.stop());
		cameraStreamRef.current = null;
		mediaRecorderRef.current = null;
		if (cameraPreview) URL.revokeObjectURL(cameraPreview.url);
		setCameraPreview(null);
		setIsRecording(false);
		setCameraOpen(false);
		navigate({
			to: "/",
			replace: true
		});
	};
	const focused = path === "/chat" || path === "/settings" || path === "/profile/edit" || path === "/about" || path === "/contact" || path === "/authors";
	const guestPrivatePage = !me.id && [
		"/chat",
		"/profile",
		"/profile/edit",
		"/settings"
	].includes(path);
	const unreadCount = newsNotifications.filter((item) => !item.read).length;
	const notificationCopy = {
		reaction: "notificationReaction",
		comment: "notificationComment",
		follow: "notificationFollow",
		event: "notificationEvent",
		message: "notificationMessage"
	};
	const notificationIcon = {
		reaction: Heart,
		comment: MessageCircle,
		follow: UserPlus,
		event: CalendarDays,
		message: MessageCircle
	};
	const title = path === "/settings" ? t("settingsPrivacy") : path === "/profile/edit" ? t("edit") : path === "/about" ? t("aboutUs") : path === "/contact" ? t("contactUs") : path === "/authors" ? t("authorsPublishers") : path.startsWith("/people/") ? people.find((person) => person.id === path.slice(8))?.name.trim() || t("publicProfile") : t(navigation.find((n) => n.to === path)?.word || "feed");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: appRef,
		className: `news-app ${theme === "dark" ? "theme-dark" : "theme-light"} ${home ? "is-home" : "is-secondary"} ${map ? "is-map" : ""} ${videoFeed ? "is-video-feed" : ""} ${ownProfile ? "is-own-profile" : ""} ${guestPrivatePage ? "is-guest-locked" : ""} ${profileScrolled ? "profile-header-scrolled" : ""} ${focused ? "is-focused" : ""}`,
		dir: locale === "ar" ? "rtl" : "ltr",
		children: [
			home ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "news-topbar",
				"aria-busy": homeLoading,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "wordmark",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"C",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "brand-accent",
								children: "."
							}),
							"C",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "brand-accent",
								children: "."
							}),
							"NEWS"
						] })
					}),
					homeLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "home-header-skeleton home-header-skeleton--search shimmer",
						"aria-hidden": "true"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "ghost",
						className: "top-search",
						onClick: () => {
							sfx("open");
							setSearch(true);
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {}), t("search")]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "topbar-right",
						"aria-hidden": homeLoading || void 0,
						children: homeLoading ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "home-header-skeleton home-header-skeleton--language shimmer" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "home-header-skeleton home-header-skeleton--icon shimmer" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "home-header-skeleton home-header-skeleton--icon shimmer" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "home-header-skeleton home-header-skeleton--icon shimmer" })
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LanguagePicker, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
								className: "top-search-icon",
								label: t("search"),
								onClick: () => setSearch(true),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(IconButton, {
								label: t("notifications"),
								onClick: () => {
									sfx("open");
									setNotificationsOpen(true);
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bell, {}), unreadCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "notification-dot",
									children: unreadCount > 9 ? "9+" : unreadCount
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "ghost",
								size: "icon",
								className: "news-icon",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/settings",
									"aria-label": t("settings"),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, {})
								})
							})
						] })
					})
				]
			}) : !map && !videoFeed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "news-page-header",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "ghost",
						size: "icon",
						className: "news-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: path === "/profile/edit" ? "/profile" : "/",
							"aria-label": t("back"),
							onClick: () => sfx("close"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: title }),
					path === "/settings" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "icon",
						className: "news-icon",
						"aria-label": t("searchSettings"),
						onClick: () => document.getElementById("settings-search")?.focus(),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "ghost",
						size: "icon",
						className: "news-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/settings",
							"aria-label": t("settings"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, {})
						})
					})
				]
			}),
			home && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "news-home-tabs",
				"aria-label": t("feed"),
				children: navigation.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: item.to,
					"aria-label": t(item.word),
					className: path === item.to ? "active" : "",
					onClick: () => sfx("select"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, {})
				}, item.to))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "news-layout",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "news-sidebar",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { children: navigation.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "ghost",
							className: path === n.to ? "nav-item active" : "nav-item",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: n.to,
								onClick: () => sfx("select"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(n.icon, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t(n.word) })]
							})
						}, n.to)) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							className: "create-button",
							onClick: () => {
								sfx("open");
								setComposer(true);
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), t("publish")]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "sidebar-bottom",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "ghost",
								className: "nav-item",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/settings",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, {}), t("settings")]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/profile",
								className: "sidebar-user",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
									index: me.avatar,
									src: me.photo ?? null
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: me.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: ["@", me.handle] })] })]
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "news-main",
					children: guestPrivatePage ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						className: "guest-lock-page",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: t("joinPromptTitle") }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t("joinPromptBody") }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								className: "guest-gate-login",
								onClick: () => {
									sfx("open");
									setStage("signup");
								},
								children: t("signup")
							})
						] })
					}) : children
				})]
			}),
			notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "news-toast",
				role: "status",
				style: { zIndex: 100 },
				children: notice
			}),
			home && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "news-floating-actions is-visible",
				"aria-live": "polite",
				style: {
					alignItems: "center",
					gap: 8
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "news-fab news-fab--camera",
					"aria-label": "Take photo",
					style: {
						width: 40,
						height: 40
					},
					onClick: () => {
						setCameraPreview(null);
						setCameraMode("photo");
						setCameraOpen(true);
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { size: 18 })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "news-fab news-fab--plus",
					"aria-label": "Record video",
					style: {
						width: 48,
						height: 48
					},
					onClick: () => {
						setCameraPreview(null);
						setCameraMode("video");
						setCameraOpen(true);
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, {
						size: 24,
						strokeWidth: 2.2
					})
				})]
			}),
			cameraOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "camera-overlay",
				"aria-modal": "true",
				role: "dialog",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "camera-toolbar",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "camera-close",
						onClick: closeCamera,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 22 })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "camera-flip",
						"aria-label": "Flip camera",
						disabled: cameraPublishing || isRecording,
						onClick: () => {
							if (cameraPreview) {
								URL.revokeObjectURL(cameraPreview.url);
								setCameraPreview(null);
								setPreviewTime(0);
								setPreviewDuration(0);
								setPreviewPlaying(false);
							}
							setCameraFacingMode((current) => current === "user" ? "environment" : "user");
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCcw, { size: 18 })
					})]
				}), cameraPreview ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "camera-preview-shell",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "camera-preview-player",
						children: cameraPreview.video ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
							ref: cameraPreviewVideoRef,
							src: cameraPreview.url,
							playsInline: true,
							onClick: toggleCameraPreviewPlayback,
							onLoadedMetadata: (event) => {
								const video = event.currentTarget;
								setPreviewDuration(video.duration);
								video.play().catch(() => void 0);
							},
							onTimeUpdate: (event) => setPreviewTime(event.currentTarget.currentTime),
							onPlay: () => setPreviewPlaying(true),
							onPause: () => setPreviewPlaying(false),
							"aria-label": "Recorded video preview"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "camera-preview-controls",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": previewPlaying ? "Pause video" : "Play video",
									onClick: toggleCameraPreviewPlayback,
									children: previewPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { size: 17 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
										size: 17,
										fill: "currentColor"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatCameraTime(previewTime) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "range",
									"aria-label": "Seek video",
									min: 0,
									max: previewDuration || 0,
									step: .01,
									value: Math.min(previewTime, previewDuration || 0),
									onChange: (event) => {
										const time = Number(event.currentTarget.value);
										if (cameraPreviewVideoRef.current) cameraPreviewVideoRef.current.currentTime = time;
										setPreviewTime(time);
									}
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatCameraTime(previewDuration) })
							]
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: cameraPreview.url,
							alt: "Captured preview"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "camera-preview-actions",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "camera-secondary",
							onClick: () => {
								URL.revokeObjectURL(cameraPreview.url);
								setCameraPreview(null);
							},
							children: "Retake"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: `camera-primary ${cameraPublishing ? "is-publishing" : ""}`,
							disabled: cameraPublishing,
							"aria-busy": cameraPublishing,
							onClick: publishCameraCapture,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "camera-publish-content",
								children: [cameraPublishing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
									size: 17,
									className: "animate-spin"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("publish") })]
							})
						})]
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
						ref: cameraVideoRef,
						className: "camera-video",
						playsInline: true,
						muted: true,
						autoPlay: true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "camera-status-row",
						children: [isRecording && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "camera-record-indicator",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "camera-record-dot",
									"aria-hidden": "true"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatCameraTime(recordingSecondsLeft) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Recording" })
							]
						}), !cameraReady && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "camera-ready-text",
							children: "Opening camera…"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "camera-shot-controls",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: `camera-trigger ${isRecording ? "is-recording" : ""}`,
							disabled: !cameraReady,
							onClick: handleCameraAction,
							"aria-label": isRecording ? "Stop recording" : cameraMode === "video" ? "Record video" : "Capture photo",
							children: isRecording ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, {
								size: 22,
								fill: "currentColor"
							}) : cameraMode === "video" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { size: 28 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { size: 24 })
						})
					})
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Composer, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
				open: authPromptOpen,
				onClose: () => setAuthPromptOpen(false),
				title: t("joinPromptTitle"),
				style: cameraOpen ? { zIndex: 100 } : void 0,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "guest-gate-copy",
					children: t("joinPromptBody")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "guest-gate-actions",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "guest-gate-login",
						onClick: () => {
							sfx("mode");
							setAuthPromptOpen(false);
							setStage("signup");
						},
						children: t("signup")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						className: "guest-gate-continue",
						onClick: () => {
							sfx("close");
							setAuthPromptOpen(false);
						},
						children: t("continue")
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
				open: notificationsOpen,
				onClose: () => setNotificationsOpen(false),
				title: t("notifications"),
				children: [unreadCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					className: "w-full",
					onClick: () => void markAllNotificationsRead(),
					children: t("markAllRead")
				}), newsNotifications.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "py-8 text-center text-sm text-muted-foreground",
					children: t("noNotifications")
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "notification-list",
					children: newsNotifications.map((item) => {
						const Icon = notificationIcon[item.kind];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: `notification-item ${item.read ? "" : "unread"}`,
							onClick: () => {
								markNotificationRead(item.id);
								setNotificationsOpen(false);
								navigate({ to: item.kind === "event" ? "/map" : item.kind === "message" ? "/chat" : "/" });
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "notification-icon",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "notification-copy",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item.actorName }),
										" ",
										t(notificationCopy[item.kind]),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: new Date(item.createdAt).toLocaleDateString(locale === "ar" ? "ar" : locale === "en" ? "en-GB" : "fr-FR") })
									]
								}),
								!item.read && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "notification-unread-dot" })
							]
						}, item.id);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
				open: search,
				onClose: () => setSearch(false),
				title: t("search"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "news-input",
					value: query,
					onChange: (e) => setQuery(e.target.value),
					placeholder: t("search")
				}), people.filter((p) => p.name.toLowerCase().includes(query.toLowerCase())).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/people/$id",
					params: { id: p.id },
					className: "flex items-center gap-3 py-2",
					onClick: () => setSearch(false),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
						index: p.avatar,
						src: p.photo ?? null,
						name: p.name
					}), p.name]
				}, p.id))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Onboarding, {})
		]
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error instanceof Error ? error : new Error(String(error)), { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						onClick: (event) => {
							event.preventDefault();
							router.navigate({
								to: "/",
								replace: true
							});
						},
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$26 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "C.C.NEWS — L’actualité, ensemble" },
			{
				name: "description",
				content: "Actualités citoyennes, histoires locales et rencontres. Français, العربية, English."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Instrument+Serif&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Noto+Sans+Arabic:wght@400;500;600;700&family=Noto+Color+Emoji&display=swap"
			},
			{
				rel: "preconnect",
				href: "https://basemaps.cartocdn.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "dns-prefetch",
				href: "https://basemaps.cartocdn.com"
			},
			{
				rel: "icon",
				href: "/favicon.svg",
				type: "image/svg+xml"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "fr",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$26.useRouteContext();
	const navigate = useNavigate();
	const path = useRouterState({ select: (state) => state.location.pathname });
	const isIntroRoute = [
		"/intro",
		"/language",
		"/onboarding",
		"/location"
	].includes(path);
	(0, import_react.useEffect)(() => {
		const root = document.documentElement;
		const viewport = window.visualViewport;
		let visibilityTimer = 0;
		const keepFocusedFieldVisible = () => {
			const active = document.activeElement;
			if (!(active instanceof HTMLElement) || !active.matches("input, textarea, [contenteditable='true']")) return;
			const visibleTop = viewport?.offsetTop ?? 0;
			const visibleBottom = visibleTop + (viewport?.height ?? window.innerHeight);
			const bounds = active.getBoundingClientRect();
			const delta = bounds.bottom > visibleBottom - 16 ? bounds.bottom - visibleBottom + 24 : bounds.top < visibleTop + 8 ? bounds.top - visibleTop - 8 : 0;
			if (!delta) return;
			let container = active.parentElement;
			while (container && container !== document.body) {
				const overflowY = getComputedStyle(container).overflowY;
				if (/(auto|scroll)/.test(overflowY) && container.scrollHeight > container.clientHeight) {
					container.scrollBy({
						top: delta,
						behavior: "auto"
					});
					return;
				}
				container = container.parentElement;
			}
			window.scrollBy({
				top: delta,
				behavior: "auto"
			});
		};
		const scheduleVisibilityCheck = (delay = 80) => {
			window.clearTimeout(visibilityTimer);
			visibilityTimer = window.setTimeout(keepFocusedFieldVisible, delay);
		};
		const handleFocusIn = () => scheduleVisibilityCheck(220);
		const updateViewport = () => {
			const height = Math.round(viewport?.height ?? window.innerHeight);
			const top = Math.round(viewport?.offsetTop ?? 0);
			root.style.setProperty("--app-viewport-height", `${height}px`);
			root.style.setProperty("--app-viewport-top", `${top}px`);
			scheduleVisibilityCheck();
		};
		updateViewport();
		viewport?.addEventListener("resize", updateViewport);
		viewport?.addEventListener("scroll", updateViewport);
		window.addEventListener("resize", updateViewport);
		document.addEventListener("focusin", handleFocusIn);
		return () => {
			window.clearTimeout(visibilityTimer);
			viewport?.removeEventListener("resize", updateViewport);
			viewport?.removeEventListener("scroll", updateViewport);
			window.removeEventListener("resize", updateViewport);
			document.removeEventListener("focusin", handleFocusIn);
			root.style.removeProperty("--app-viewport-height");
			root.style.removeProperty("--app-viewport-top");
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (isIntroRoute) return;
		let completed = false;
		try {
			completed = window.localStorage.getItem("ccnews.intro-complete") === "true";
		} catch {
			completed = false;
		}
		if (!completed) navigate({
			to: "/intro",
			replace: true
		});
	}, [
		isIntroRoute,
		navigate,
		path
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NewsProvider, { children: isIntroRoute ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NewsShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }) })
	});
}
var $$splitComponentImporter$14 = () => import("./routes-b6SrxABW.mjs");
var Route$25 = createFileRoute("/")({
	head: () => newsHead("Accueil", "Les histoires locales et les voix citoyennes."),
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
var $$splitComponentImporter$13 = () => import("./about-DoF5dj21.mjs");
var Route$24 = createFileRoute("/about")({
	head: () => newsHead("À propos", "Propriétaire, mission éditoriale et politique de corrections de C.C.NEWS."),
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
var Route$23 = createFileRoute("/activity")({
	head: () => newsHead("Nawa", "Les voix citoyennes et les histoires de votre ville."),
	beforeLoad: () => {
		throw redirect({ to: "/" });
	}
});
var $$splitComponentImporter$12 = () => import("./authors-B-7wN_gV.mjs");
var Route$22 = createFileRoute("/authors")({
	head: () => newsHead("Auteurs & Éditeurs", "Découvrez les contributeurs et journalistes de C.C.NEWS."),
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("./chat-BDCMU1DL.mjs");
var Route$21 = createFileRoute("/chat")({
	validateSearch: (search) => ({ person: typeof search.person === "string" ? search.person : void 0 }),
	head: () => newsHead("Messages", "Conversations privées entre citoyens sur C.C.NEWS."),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var Route$20 = createFileRoute("/clients")({
	head: () => newsHead("Nawa", "Les voix citoyennes et les histoires de votre ville."),
	beforeLoad: () => {
		throw redirect({ to: "/" });
	}
});
var $$splitComponentImporter$10 = () => import("./contact-BCRzMYsE.mjs");
var Route$19 = createFileRoute("/contact")({
	head: () => newsHead("Nous contacter", "Envoyez-nous un message, appelez-nous ou visitez notre site."),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var Route$18 = createFileRoute("/inbox")({
	head: () => newsHead("Nawa", "Les voix citoyennes et les histoires de votre ville."),
	beforeLoad: () => {
		throw redirect({ to: "/" });
	}
});
var $$splitComponentImporter$9 = () => import("./intro-BgpL0Jkr.mjs");
var Route$17 = createFileRoute("/intro")({
	head: () => ({ meta: [
		{ title: "Bienvenue — C.C.NEWS" },
		{
			name: "description",
			content: "Le monde prend vie avec C.C.NEWS."
		},
		{
			property: "og:title",
			content: "Bienvenue — C.C.NEWS"
		},
		{
			property: "og:description",
			content: "Le monde prend vie avec C.C.NEWS."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./language-B7RftFOb.mjs");
var Route$16 = createFileRoute("/language")({
	validateSearch: (search) => ({ lang: parseLanguage(search["lang"]) }),
	head: () => ({ meta: [
		{ title: "Votre langue, votre regard — C.C.NEWS" },
		{
			name: "description",
			content: "Découvrez C.C.NEWS en français, en anglais ou en arabe."
		},
		{
			property: "og:title",
			content: "Votre langue, votre regard — C.C.NEWS"
		},
		{
			property: "og:description",
			content: "Choisissez la langue de votre première édition."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./location-RujfAT2F.mjs");
var Route$15 = createFileRoute("/location")({
	validateSearch: (search) => ({ lang: parseLanguage(search["lang"]) }),
	head: () => ({ meta: [
		{ title: "Votre quartier, votre édition — C.C.NEWS" },
		{
			name: "description",
			content: "Choisissez votre ville ou autorisez votre localisation sur C.C.NEWS."
		},
		{
			property: "og:title",
			content: "Votre quartier, votre édition — C.C.NEWS"
		},
		{
			property: "og:description",
			content: "Votre position reste votre choix. Découvrez les voix près de vous."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./map-HMu54Vor.mjs");
var Route$14 = createFileRoute("/map")({
	head: () => newsHead("Événements autour de moi", "Découvrez les rencontres et événements de votre ville."),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./onboarding-BC9S61nP.mjs");
var Route$13 = createFileRoute("/onboarding")({
	validateSearch: (search) => ({
		step: parseStep(search["step"]),
		lang: parseLanguage(search["lang"])
	}),
	head: () => ({ meta: [
		{ title: "Votre première édition — C.C.NEWS" },
		{
			name: "description",
			content: "Des histoires, des rencontres et l’actualité près de vous."
		},
		{
			property: "og:title",
			content: "Votre première édition — C.C.NEWS"
		},
		{
			property: "og:description",
			content: "Découvrez un monde d’histoires et de voix locales."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var Route$12 = createFileRoute("/practice")({
	head: () => newsHead("Nawa", "Les voix citoyennes et les histoires de votre ville."),
	beforeLoad: () => {
		throw redirect({ to: "/" });
	}
});
var Route$11 = createFileRoute("/practice-profile")({
	head: () => newsHead("Nawa", "Les voix citoyennes et les histoires de votre ville."),
	beforeLoad: () => {
		throw redirect({ to: "/" });
	}
});
var $$splitComponentImporter$4 = () => import("./profile-Dz1FncVB.mjs");
var Route$10 = createFileRoute("/profile")({
	head: () => newsHead("Mon profil", "Publications et abonnements de votre profil citoyen."),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var Route$9 = createFileRoute("/scan")({
	head: () => newsHead("Nawa", "Les voix citoyennes et les histoires de votre ville."),
	beforeLoad: () => {
		throw redirect({ to: "/" });
	}
});
var Route$8 = createFileRoute("/send")({
	head: () => newsHead("Nawa", "Les voix citoyennes et les histoires de votre ville."),
	beforeLoad: () => {
		throw redirect({ to: "/" });
	}
});
var $$splitComponentImporter$3 = () => import("./settings-D3W8H8iI.mjs");
var Route$7 = createFileRoute("/settings")({
	head: () => newsHead("Réglages", "Langue, sons et préférences de votre expérience C.C.NEWS."),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./videos-vkaDHpIG.mjs");
var Route$6 = createFileRoute("/videos")({
	head: () => newsHead("Vidéos", "Les vidéos partagées par la communauté C.C.NEWS."),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var Route$5 = createFileRoute("/accountants/$id")({
	head: () => newsHead("Nawa", "Les voix citoyennes et les histoires de votre ville."),
	beforeLoad: () => {
		throw redirect({ to: "/" });
	}
});
var Route$4 = createFileRoute("/book/$id")({
	head: () => newsHead("Nawa", "Les voix citoyennes et les histoires de votre ville."),
	beforeLoad: () => {
		throw redirect({ to: "/" });
	}
});
var Route$3 = createFileRoute("/documents/")({
	head: () => newsHead("Nawa", "Les voix citoyennes et les histoires de votre ville."),
	beforeLoad: () => {
		throw redirect({ to: "/" });
	}
});
var Route$2 = createFileRoute("/documents/$id")({
	head: () => newsHead("Nawa", "Les voix citoyennes et les histoires de votre ville."),
	beforeLoad: () => {
		throw redirect({ to: "/" });
	}
});
var $$splitComponentImporter$1 = () => import("./people._id-BDE7FfnO.mjs");
var Route$1 = createFileRoute("/people/$id")({
	head: () => newsHead("Profil citoyen", "Découvrez les publications et les histoires de ce citoyen sur C.C.NEWS."),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./profile.edit-D9So-EAO.mjs");
var Route = createFileRoute("/profile/edit")({
	head: () => newsHead("Modifier mon profil", "Personnalisez votre photo, couverture et profil citoyen C.C.NEWS."),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$25.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$26
});
var AboutRoute = Route$24.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => Route$26
});
var ActivityRoute = Route$23.update({
	id: "/activity",
	path: "/activity",
	getParentRoute: () => Route$26
});
var AuthorsRoute = Route$22.update({
	id: "/authors",
	path: "/authors",
	getParentRoute: () => Route$26
});
var ChatRoute = Route$21.update({
	id: "/chat",
	path: "/chat",
	getParentRoute: () => Route$26
});
var ClientsRoute = Route$20.update({
	id: "/clients",
	path: "/clients",
	getParentRoute: () => Route$26
});
var ContactRoute = Route$19.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$26
});
var InboxRoute = Route$18.update({
	id: "/inbox",
	path: "/inbox",
	getParentRoute: () => Route$26
});
var IntroRoute = Route$17.update({
	id: "/intro",
	path: "/intro",
	getParentRoute: () => Route$26
});
var LanguageRoute = Route$16.update({
	id: "/language",
	path: "/language",
	getParentRoute: () => Route$26
});
var LocationRoute = Route$15.update({
	id: "/location",
	path: "/location",
	getParentRoute: () => Route$26
});
var MapRoute = Route$14.update({
	id: "/map",
	path: "/map",
	getParentRoute: () => Route$26
});
var OnboardingRoute = Route$13.update({
	id: "/onboarding",
	path: "/onboarding",
	getParentRoute: () => Route$26
});
var PracticeRoute = Route$12.update({
	id: "/practice",
	path: "/practice",
	getParentRoute: () => Route$26
});
var PracticeProfileRoute = Route$11.update({
	id: "/practice-profile",
	path: "/practice-profile",
	getParentRoute: () => Route$26
});
var ProfileRoute = Route$10.update({
	id: "/profile",
	path: "/profile",
	getParentRoute: () => Route$26
});
var ScanRoute = Route$9.update({
	id: "/scan",
	path: "/scan",
	getParentRoute: () => Route$26
});
var SendRoute = Route$8.update({
	id: "/send",
	path: "/send",
	getParentRoute: () => Route$26
});
var SettingsRoute = Route$7.update({
	id: "/settings",
	path: "/settings",
	getParentRoute: () => Route$26
});
var VideosRoute = Route$6.update({
	id: "/videos",
	path: "/videos",
	getParentRoute: () => Route$26
});
var AccountantsIdRoute = Route$5.update({
	id: "/accountants/$id",
	path: "/accountants/$id",
	getParentRoute: () => Route$26
});
var BookIdRoute = Route$4.update({
	id: "/book/$id",
	path: "/book/$id",
	getParentRoute: () => Route$26
});
var DocumentsIndexRoute = Route$3.update({
	id: "/documents/",
	path: "/documents/",
	getParentRoute: () => Route$26
});
var DocumentsIdRoute = Route$2.update({
	id: "/documents/$id",
	path: "/documents/$id",
	getParentRoute: () => Route$26
});
var PeopleIdRoute = Route$1.update({
	id: "/people/$id",
	path: "/people/$id",
	getParentRoute: () => Route$26
});
var ProfileRouteChildren = { ProfileEditRoute: Route.update({
	id: "/edit",
	path: "/edit",
	getParentRoute: () => ProfileRoute
}) };
var rootRouteChildren = {
	IndexRoute,
	AboutRoute,
	ActivityRoute,
	AuthorsRoute,
	ChatRoute,
	ClientsRoute,
	ContactRoute,
	InboxRoute,
	IntroRoute,
	LanguageRoute,
	LocationRoute,
	MapRoute,
	OnboardingRoute,
	PracticeRoute,
	PracticeProfileRoute,
	ProfileRoute: ProfileRoute._addFileChildren(ProfileRouteChildren),
	ScanRoute,
	SendRoute,
	SettingsRoute,
	VideosRoute,
	AccountantsIdRoute,
	BookIdRoute,
	DocumentsIdRoute,
	PeopleIdRoute,
	DocumentsIndexRoute
};
var routeTree = Route$26._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreload: "intent",
		defaultPreloadDelay: 0,
		defaultPreloadStaleTime: 3e4,
		defaultPendingMs: 0,
		defaultPendingMinMs: 0
	});
};
//#endregion
export { buttonVariants as C, Button as S, Dialog as _, Route$16 as a, playSound as b, FollowButton as c, Reveal as d, Sheet as f, DropdownMenuTrigger as g, DropdownMenuItem as h, Route$15 as i, IconButton as l, DropdownMenuContent as m, Route$1 as n, Avatar as o, DropdownMenu as p, Route$13 as r, EmojiPicker as s, router_exports as t, LanguagePicker as u, DialogContent as v, cn as w, words as x, DialogTitle as y };
