import { i as __toESM } from "../_runtime.mjs";
import { a as useNews, c as sfx, i as supabase, o as isMuted, s as setMuted } from "./store-Bax9hJsw.mjs";
import { l as require_react_dom, u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { K as Info, Q as ExternalLink, R as Mail, Z as FileText, _ as Shield, a as Users, et as Earth, f as Sun, j as Moon, mt as ChevronRight, n as VolumeX, o as UserRound, r as Volume2, x as Search, z as LogOut } from "../_libs/lucide-react.mjs";
import { b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { S as Button, d as Reveal, o as Avatar, u as LanguagePicker } from "./router-BiBpQTIU.mjs";
import { t as AppConfig } from "./app-config-DyjlRUJx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/AccountPages-B2VjZXNT.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var import_react_dom = /* @__PURE__ */ __toESM(require_react_dom());
var HANDLE_PATTERN = /^[a-z0-9][a-z0-9._-]{2,23}$/;
var USERNAME_STATUS_WORD = {
	checking: "usernameChecking",
	available: "usernameAvailable",
	taken: "usernameTaken",
	invalid: "usernameInvalid",
	error: "usernameError"
};
function SettingsPage() {
	const { t, setStage, theme, setTheme, notify } = useNews();
	const [muted, updateMuted] = (0, import_react.useState)(isMuted);
	const [search, setSearch] = (0, import_react.useState)("");
	const [transition, setTransition] = (0, import_react.useState)(null);
	const [transitioning, setTransitioning] = (0, import_react.useState)(false);
	const transitionTheme = transition?.theme;
	const query = search.trim().toLocaleLowerCase();
	const matches = (...values) => !query || values.some((value) => value.toLocaleLowerCase().includes(query));
	const accountSection = matches(t("yourAccount"));
	const toolsSection = matches(t("toolsResources"));
	const preferencesSection = matches(t("preferences"));
	const showProfile = accountSection || matches(t("edit"), t("settingsAccountDescription"));
	const showRole = accountSection || matches(t("role"), t("settingsRoleDescription"));
	const showLanguage = toolsSection || matches(t("language"), t("settingsLanguageDescription"));
	const showAppearance = preferencesSection || matches(t("appearance"), t("settingsAppearanceDescription"));
	const showSound = preferencesSection || matches(t("sound"), t("settingsSoundDescription"));
	const showAbout = matches(t("aboutContact")) || matches(t("aboutUs"), t("contactUs"), t("authorsPublishers"), t("privacyPolicy"), t("terms"), t("website"));
	(0, import_react.useEffect)(() => {
		if (!transitionTheme) return;
		const applyTimer = window.setTimeout(() => setTheme(transitionTheme), 180);
		const bloomTimer = window.setTimeout(() => sfx("bloom"), 200);
		const finishTimer = window.setTimeout(() => {
			setTransition((current) => current ? {
				...current,
				phase: "leaving"
			} : null);
		}, 440);
		return () => {
			window.clearTimeout(applyTimer);
			window.clearTimeout(bloomTimer);
			window.clearTimeout(finishTimer);
		};
	}, [setTheme, transitionTheme]);
	const changeTheme = (nextTheme) => {
		if (nextTheme === theme || transitioning) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			sfx("confirm");
			setTheme(nextTheme);
			return;
		}
		sfx("mode");
		setTransitioning(true);
		setTransition({
			theme: nextTheme,
			phase: "covering"
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
		className: "account-page settings-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "settings-search",
				htmlFor: "settings-search",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { "aria-hidden": "true" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id: "settings-search",
					type: "search",
					value: search,
					onChange: (event) => setSearch(event.target.value),
					placeholder: t("searchSettings"),
					autoComplete: "off"
				})]
			}),
			showProfile || showRole ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "settings-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: t("yourAccount") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "settings-group",
					children: [showProfile && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "ghost",
						className: "settings-row",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/profile/edit",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserRound, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "settings-row-copy",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: t("edit") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: t("settingsAccountDescription") })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {})
							]
						})
					}), showRole && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "ghost",
						className: "settings-row",
						onClick: () => {
							sfx("close");
							supabase?.auth.signOut().then(({ error }) => {
								if (error) notify(error.message);
								else setStage("feed");
							});
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "settings-row-copy",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: t("role") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: t("settingsRoleDescription") })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {})
						]
					})]
				})]
			}) : null,
			showLanguage ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "settings-section",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: t("toolsResources") }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t("settingsToolsDescription") }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "settings-group",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "settings-row settings-language-row",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Earth, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "settings-row-copy",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: t("language") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: t("settingsLanguageDescription") })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LanguagePicker, {})
							]
						})
					})
				]
			}) : null,
			showAppearance || showSound ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "settings-section",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: t("preferences") }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t("settingsPreferencesDescription") }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "settings-group",
						children: [showAppearance && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "settings-row settings-theme-row",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "settings-row-copy",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: t("appearance") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: t("settingsAppearanceDescription") })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "segmented",
									role: "group",
									"aria-label": t("appearance"),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "ghost",
										className: theme === "light" ? "selected" : "",
										disabled: transitioning,
										onClick: () => changeTheme("light"),
										"aria-pressed": theme === "light",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, {}), t("light")]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										variant: "ghost",
										className: theme === "dark" ? "selected" : "",
										disabled: transitioning,
										onClick: () => changeTheme("dark"),
										"aria-pressed": theme === "dark",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, {}), t("dark")]
									})]
								})
							]
						}), showSound && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "ghost",
							className: "settings-row",
							role: "switch",
							"aria-checked": !muted,
							onClick: () => {
								setMuted(!muted);
								updateMuted(!muted);
								if (muted) sfx("bloom");
							},
							children: [
								muted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "settings-row-copy",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: t("sound") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: t("settingsSoundDescription") })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `glass-switch ${muted ? "" : "on"}`,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
								})
							]
						})]
					})
				]
			}) : null,
			showAbout ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "settings-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: t("aboutContact") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "settings-group",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "ghost",
							className: "settings-row",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/about",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "settings-row-copy",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: t("aboutUs") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: ["C.C.NEWS · ", t("aboutMission")] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "ghost",
							className: "settings-row",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/contact",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "settings-row-copy",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: t("contactUs") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: AppConfig.contactEmail })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "ghost",
							className: "settings-row",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/authors",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "settings-row-copy",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: t("authorsPublishers") })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "ghost",
							className: "settings-row",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `${AppConfig.websiteUrl}/privacy`,
								target: "_blank",
								rel: "noopener noreferrer",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shield, {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "settings-row-copy",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: t("privacyPolicy") })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "ghost",
							className: "settings-row",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `${AppConfig.websiteUrl}/terms`,
								target: "_blank",
								rel: "noopener noreferrer",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "settings-row-copy",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: t("terms") })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {})
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "ghost",
							className: "settings-row",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: AppConfig.websiteUrl,
								target: "_blank",
								rel: "noopener noreferrer",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Earth, {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "settings-row-copy",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: t("website") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: AppConfig.websiteUrl })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { size: 16 })
								]
							})
						})
					]
				})]
			}) : null,
			query && !showProfile && !showRole && !showLanguage && !showAppearance && !showSound && !showAbout ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "settings-empty",
				children: t("noSettingsResults")
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeReveal, {
				entry: transition,
				onComplete: () => {
					setTransition(null);
					setTransitioning(false);
					sfx("reveal");
				}
			})
		]
	});
}
function ThemeReveal({ entry, onComplete }) {
	const [mounted, setMounted] = (0, import_react.useState)(false);
	const { t } = useNews();
	(0, import_react.useEffect)(() => setMounted(true), []);
	if (!mounted) return null;
	return (0, import_react_dom.createPortal)(entry && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"aria-hidden": "true",
		className: `theme-transition-curtain ${entry.phase === "leaving" ? "theme-transition-curtain--out" : ""}`,
		onAnimationEnd: (event) => {
			if (entry.phase === "leaving" && event.currentTarget === event.target) onComplete();
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "theme-transition-backdrop",
			style: { backgroundColor: entry.theme === "dark" ? "#18191a" : "#f2f2f2" }
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "theme-transition-copy",
			style: { color: entry.theme === "dark" ? "#e4e6eb" : "#252525" },
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "theme-transition-icon",
					children: entry.theme === "dark" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, {})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "theme-transition-eyebrow",
					children: ["C.C.NEWS · ", t("appearance")]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "theme-transition-title",
					children: t(entry.theme)
				})
			] })
		})]
	}, entry.theme), document.body);
}
function EditProfilePage() {
	const { me, setMe, t, notify, refresh } = useNews();
	const navigate = useNavigate();
	const existingNameParts = me.name.trim().split(/\s+/).filter(Boolean);
	const [firstName, setFirstName] = (0, import_react.useState)(me.firstName || existingNameParts[0] || "");
	const [middleName, setMiddleName] = (0, import_react.useState)(me.middleName || (existingNameParts.length > 2 ? existingNameParts.slice(1, -1).join(" ") : ""));
	const [lastName, setLastName] = (0, import_react.useState)(me.lastName || (existingNameParts.length > 1 ? existingNameParts.at(-1) || "" : ""));
	const [username, setUsername] = (0, import_react.useState)(me.handle);
	const [usernameStatus, setUsernameStatus] = (0, import_react.useState)("available");
	const [bio, setBio] = (0, import_react.useState)(me.bio);
	const [photo, setPhoto] = (0, import_react.useState)(me.photo);
	const [banner, setBanner] = (0, import_react.useState)(me.banner);
	const [photoFile, setPhotoFile] = (0, import_react.useState)(null);
	const [bannerFile, setBannerFile] = (0, import_react.useState)(null);
	const [saving, setSaving] = (0, import_react.useState)(false);
	const normalizedUsername = username.trim().toLowerCase();
	const name = [
		firstName,
		middleName,
		lastName
	].map((part) => part.trim()).filter(Boolean).join(" ");
	(0, import_react.useEffect)(() => {
		const nameParts = me.name.trim().split(/\s+/).filter(Boolean);
		setFirstName(me.firstName || nameParts[0] || "");
		setMiddleName(me.middleName || (nameParts.length > 2 ? nameParts.slice(1, -1).join(" ") : ""));
		setLastName(me.lastName || (nameParts.length > 1 ? nameParts.at(-1) || "" : ""));
	}, [me.id]);
	(0, import_react.useEffect)(() => {
		if (normalizedUsername === me.handle.toLowerCase()) {
			setUsernameStatus("available");
			return;
		}
		if (!HANDLE_PATTERN.test(normalizedUsername)) {
			setUsernameStatus("invalid");
			return;
		}
		if (!supabase || !me.id) {
			setUsernameStatus("error");
			return;
		}
		let active = true;
		setUsernameStatus("checking");
		const timeout = window.setTimeout(() => {
			supabase.from("news_profiles").select("id").eq("handle", normalizedUsername).neq("id", me.id).maybeSingle().then(({ data, error }) => {
				if (active) setUsernameStatus(error ? "error" : data ? "taken" : "available");
			});
		}, 350);
		return () => {
			active = false;
			window.clearTimeout(timeout);
		};
	}, [
		me.handle,
		me.id,
		normalizedUsername
	]);
	const file = (0, import_react.useRef)(null);
	const target = (0, import_react.useRef)("photo");
	const pick = (type) => {
		target.current = type;
		file.current?.click();
		sfx("open");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
		className: "account-page edit-profile-page",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			className: "grid gap-6",
			onSubmit: async (e) => {
				e.preventDefault();
				if (!supabase || !me.id || saving || !HANDLE_PATTERN.test(normalizedUsername) || usernameStatus !== "available") return;
				setSaving(true);
				const upload = async (selected, kind) => {
					if (!selected) return null;
					const path = `${me.id}/profile/${kind}-${crypto.randomUUID()}-${selected.name.replace(/[^\w.-]/g, "-")}`;
					const { error } = await supabase.storage.from("news-media").upload(path, selected, {
						contentType: selected.type,
						upsert: false
					});
					if (error) throw error;
					return supabase.storage.from("news-media").getPublicUrl(path).data.publicUrl;
				};
				try {
					const [avatarUrl, bannerUrl] = await Promise.all([upload(photoFile, "avatar"), upload(bannerFile, "banner")]);
					const { error } = await supabase.from("news_profiles").update({
						name,
						first_name: firstName.trim(),
						middle_name: middleName.trim(),
						last_name: lastName.trim(),
						handle: normalizedUsername,
						bio,
						avatar_url: avatarUrl ?? me.photo ?? null,
						banner_url: bannerUrl ?? me.banner ?? null,
						updated_at: (/* @__PURE__ */ new Date()).toISOString()
					}).eq("id", me.id);
					if (error) throw error;
					setMe((current) => ({
						...current,
						name,
						firstName: firstName.trim(),
						middleName: middleName.trim(),
						lastName: lastName.trim(),
						handle: normalizedUsername,
						bio,
						photo: avatarUrl ?? photo,
						banner: bannerUrl ?? banner
					}));
					await refresh();
				} catch (error) {
					notify(error instanceof Error ? error.message : String(error));
					setSaving(false);
					return;
				}
				setSaving(false);
				sfx("success");
				notify(t("save") + " ✓");
				navigate({ to: "/profile" });
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "edit-media",
					children: [
						banner ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							className: "edit-banner",
							src: banner,
							alt: ""
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "edit-banner edit-banner-empty",
							"aria-label": t("profile")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "secondary",
							className: "edit-banner-button",
							"aria-label": t("photo") + " — banner",
							onClick: () => pick("banner"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sr-only",
								children: t("photo")
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "ghost",
							className: "edit-avatar-button",
							"aria-label": t("photo") + " — avatar",
							onClick: () => pick("photo"),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
								src: photo,
								index: me.avatar,
								size: "xl",
								name: me.name
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					ref: file,
					type: "file",
					accept: "image/*",
					hidden: true,
					onChange: (e) => {
						const f = e.target.files?.[0];
						if (!f) return;
						const reader = new FileReader();
						reader.onload = () => {
							if (typeof reader.result !== "string") return;
							if (target.current === "photo") setPhoto(reader.result);
							else setBanner(reader.result);
						};
						if (target.current === "photo") setPhotoFile(f);
						else setBannerFile(f);
						reader.readAsDataURL(f);
						e.target.value = "";
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "account-label",
					children: [t("firstName"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						required: true,
						maxLength: 40,
						className: "news-input",
						value: firstName,
						onChange: (e) => setFirstName(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "account-label",
					children: [t("middleName"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						maxLength: 40,
						className: "news-input",
						value: middleName,
						onChange: (e) => setMiddleName(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "account-label",
					children: [t("lastName"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						maxLength: 40,
						className: "news-input",
						value: lastName,
						onChange: (e) => setLastName(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "account-label",
					children: [
						t("username"),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "username-field",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": "true",
								children: "@"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								"aria-label": t("username"),
								autoComplete: "username",
								maxLength: 24,
								value: username,
								onChange: (e) => setUsername(e.target.value.replace(/^@/, "").toLowerCase())
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `username-status username-status-${usernameStatus}`,
							role: "status",
							"aria-live": "polite",
							children: t(USERNAME_STATUS_WORD[usernameStatus])
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					className: "account-label",
					children: [t("bio"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						rows: 3,
						maxLength: 220,
						className: "news-input",
						value: bio,
						onChange: (e) => setBio(e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					className: "account-save",
					disabled: !firstName.trim() || !HANDLE_PATTERN.test(normalizedUsername) || usernameStatus !== "available" || saving,
					children: saving ? "…" : t("save")
				})
			]
		})
	});
}
//#endregion
export { SettingsPage as n, EditProfilePage as t };
