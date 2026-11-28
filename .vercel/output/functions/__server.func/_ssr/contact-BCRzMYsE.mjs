import { i as __toESM } from "../_runtime.mjs";
import { a as useNews } from "./store-Bax9hJsw.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { E as Phone, R as Mail, b as Send, et as Earth } from "../_libs/lucide-react.mjs";
import { S as Button, d as Reveal } from "./router-BiBpQTIU.mjs";
import { t as AppConfig } from "./app-config-DyjlRUJx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-BCRzMYsE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ContactPage() {
	const { t, locale } = useNews();
	const dir = locale === "ar" ? "rtl" : "ltr";
	const [name, setName] = (0, import_react.useState)("");
	const [message, setMessage] = (0, import_react.useState)("");
	const [sent, setSent] = (0, import_react.useState)(false);
	const handleSend = () => {
		if (!message.trim()) return;
		const subject = encodeURIComponent(`[C.C.NEWS] Message from ${name || "visitor"}`);
		const body = encodeURIComponent(`From: ${name}\n\n${message}`);
		window.location.href = `mailto:${AppConfig.contactEmail}?subject=${subject}&body=${body}`;
		setSent(true);
		setTimeout(() => setSent(false), 3e3);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
		className: "account-page",
		dir,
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
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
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
						children: t("contactUs")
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
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: t("contactTitle") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "settings-group",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "settings-row",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
								size: 18,
								className: "text-primary",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "settings-row-copy",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: t("contactEmailLabel") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: `mailto:${AppConfig.contactEmail}`,
									className: "text-primary",
									style: { textDecoration: "none" },
									children: AppConfig.contactEmail
								}) })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "settings-row",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
								size: 18,
								className: "text-primary",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "settings-row-copy",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: t("contactPhoneLabel") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: `tel:${AppConfig.contactPhone.replace(/\s/g, "")}`,
									className: "text-primary",
									style: { textDecoration: "none" },
									children: AppConfig.contactPhone
								}) })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "settings-row",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Earth, {
								size: 18,
								className: "text-primary",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "settings-row-copy",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: t("website") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: AppConfig.websiteUrl,
									target: "_blank",
									rel: "noopener noreferrer",
									className: "text-primary",
									style: { textDecoration: "none" },
									children: AppConfig.websiteUrl
								}) })]
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "settings-section",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: t("contactFormTitle") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "settings-group",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							padding: "1rem",
							display: "flex",
							flexDirection: "column",
							gap: "0.75rem"
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									display: "flex",
									flexDirection: "column",
									gap: "0.3rem"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "contact-name",
									style: {
										fontSize: "0.82rem",
										fontWeight: 600,
										opacity: .7
									},
									children: t("contactFormName")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "contact-name",
									type: "text",
									value: name,
									onChange: (e) => setName(e.target.value),
									placeholder: t("contactFormName"),
									style: {
										borderRadius: "0.5rem",
										border: "1.5px solid var(--border, #e5e7eb)",
										padding: "0.5rem 0.75rem",
										fontSize: "0.9rem",
										background: "transparent",
										color: "inherit",
										outline: "none",
										width: "100%",
										boxSizing: "border-box"
									}
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								style: {
									display: "flex",
									flexDirection: "column",
									gap: "0.3rem"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "contact-message",
									style: {
										fontSize: "0.82rem",
										fontWeight: 600,
										opacity: .7
									},
									children: t("contactFormMessage")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									id: "contact-message",
									value: message,
									onChange: (e) => setMessage(e.target.value),
									placeholder: t("contactFormMessage"),
									rows: 4,
									style: {
										borderRadius: "0.5rem",
										border: "1.5px solid var(--border, #e5e7eb)",
										padding: "0.5rem 0.75rem",
										fontSize: "0.9rem",
										background: "transparent",
										color: "inherit",
										outline: "none",
										width: "100%",
										resize: "vertical",
										boxSizing: "border-box",
										fontFamily: "inherit"
									}
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								className: "bg-primary text-white",
								onClick: handleSend,
								disabled: !message.trim() || sent,
								style: {
									gap: "0.5rem",
									alignSelf: "flex-end"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 16 }), sent ? t("contactFormSent") : t("contactFormSend")]
							})
						]
					})
				})]
			})
		]
	});
}
var SplitComponent = ContactPage;
//#endregion
export { SplitComponent as component };
