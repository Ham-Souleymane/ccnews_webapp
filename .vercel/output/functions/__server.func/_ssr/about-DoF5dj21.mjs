import { a as useNews } from "./store-Bax9hJsw.mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { K as Info, L as MapPin, R as Mail, et as Earth, xt as Building2 } from "../_libs/lucide-react.mjs";
import { d as Reveal } from "./router-BiBpQTIU.mjs";
import { t as AppConfig } from "./app-config-DyjlRUJx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-DoF5dj21.js
var import_jsx_runtime = require_jsx_runtime();
function AboutPage() {
	const { t, locale } = useNews();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
		className: "account-page",
		dir: locale === "ar" ? "rtl" : "ltr",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "settings-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: {
						display: "flex",
						alignItems: "center",
						gap: "0.75rem",
						padding: "1rem 0 0.25rem"
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "bg-primary",
						style: {
							borderRadius: "50%",
							width: 44,
							height: 44,
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							flexShrink: 0
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, {
							size: 22,
							color: "white",
							"aria-hidden": "true"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						style: {
							margin: 0,
							fontSize: "1.2rem",
							fontWeight: 700
						},
						children: t("aboutUs")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						style: {
							margin: 0,
							fontSize: "0.82rem",
							opacity: .6
						},
						children: AppConfig.appName
					})] })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "settings-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: t("aboutOwner") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "settings-group",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "settings-row",
						style: {
							alignItems: "flex-start",
							flexDirection: "column",
							gap: "0.5rem"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									display: "flex",
									alignItems: "center",
									gap: "0.5rem"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building2, {
									size: 16,
									className: "text-primary",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: AppConfig.publisherName })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									display: "flex",
									alignItems: "center",
									gap: "0.5rem"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
									size: 16,
									className: "text-primary",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									style: {
										fontSize: "0.85rem",
										opacity: .7
									},
									children: AppConfig.companyAddress
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									display: "flex",
									alignItems: "center",
									gap: "0.5rem"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Earth, {
									size: 16,
									className: "text-primary",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: AppConfig.websiteUrl,
									target: "_blank",
									rel: "noopener noreferrer",
									className: "text-primary",
									style: { fontSize: "0.85rem" },
									children: AppConfig.websiteUrl
								})]
							})
						]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "settings-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: t("aboutMission") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "settings-group",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "settings-row",
						style: {
							flexDirection: "column",
							alignItems: "flex-start"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							style: {
								margin: 0,
								lineHeight: 1.6,
								fontSize: "0.9rem"
							},
							children: t("aboutContent")
						})
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "settings-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: t("aboutSourcing") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "settings-group",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "settings-row",
						style: {
							flexDirection: "column",
							alignItems: "flex-start"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							style: {
								margin: 0,
								lineHeight: 1.6,
								fontSize: "0.9rem"
							},
							children: t("aboutSourcing")
						})
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "settings-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: t("aboutCorrections") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "settings-group",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "settings-row",
						style: {
							flexDirection: "column",
							alignItems: "flex-start"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							style: {
								margin: 0,
								lineHeight: 1.6,
								fontSize: "0.9rem"
							},
							children: [
								t("aboutCorrections"),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: `mailto:${AppConfig.contactEmail}`,
									className: "text-primary",
									children: AppConfig.contactEmail
								})
							]
						})
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "settings-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "settings-group",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "settings-row",
						style: { gap: "0.5rem" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
							size: 16,
							className: "text-primary",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: `mailto:${AppConfig.contactEmail}`,
							className: "text-primary",
							style: { fontSize: "0.9rem" },
							children: AppConfig.contactEmail
						})]
					})
				})
			})
		]
	});
}
var SplitComponent = AboutPage;
//#endregion
export { SplitComponent as component };
