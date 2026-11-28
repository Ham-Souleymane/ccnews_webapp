import { a as useNews } from "./store-Bax9hJsw.mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { a as Users, mt as ChevronRight } from "../_libs/lucide-react.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { S as Button, d as Reveal, o as Avatar } from "./router-BiBpQTIU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/authors-B-7wN_gV.js
var import_jsx_runtime = require_jsx_runtime();
function AuthorsPage() {
	const { t, locale, people, me } = useNews();
	const dir = locale === "ar" ? "rtl" : "ltr";
	const allPeople = [me, ...people.filter((p) => p.id !== me.id)];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
		className: "account-page",
		dir,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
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
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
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
					children: t("authorsPublishers")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					style: {
						margin: 0,
						fontSize: "0.82rem",
						opacity: .6
					},
					children: t("authorsSubtitle")
				})] })]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "settings-section",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: t("authorsTitle") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "settings-group",
				children: allPeople.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "settings-row",
					style: {
						opacity: .5,
						justifyContent: "center"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("empty") })
				}) : allPeople.map((person, index) => {
					const displayName = person.name?.trim() || person.handle || "?";
					const bio = person.bio?.trim() || "";
					const city = person.city?.trim() || "";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "ghost",
						className: "settings-row",
						style: {
							height: "auto",
							padding: "0.75rem 1rem"
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/people/$id",
							params: { id: person.id },
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
									index,
									src: person.photo ?? null,
									name: displayName,
									fallback: "initial",
									size: "md"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "settings-row-copy",
									style: { flex: 1 },
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: displayName }), (bio || city) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", {
										style: { opacity: .65 },
										children: bio || city
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
									size: 16,
									style: {
										opacity: .4,
										flexShrink: 0
									}
								})
							]
						})
					}, person.id);
				})
			})]
		})]
	});
}
var SplitComponent = AuthorsPage;
//#endregion
export { SplitComponent as component };
