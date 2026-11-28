import { i as __toESM } from "../_runtime.mjs";
import { a as useNews } from "./store-Bax9hJsw.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { F as MessageCircle, y as Settings } from "../_libs/lucide-react.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { S as Button, c as FollowButton, d as Reveal, f as Sheet, o as Avatar } from "./router-BiBpQTIU.mjs";
import { t as Post } from "./Post-DTMpcRS7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Profile-CwlVtVW_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Profile({ id }) {
	const { t, me, posts, following, follows, people, loadPerson, setAuthPromptOpen } = useNews();
	const person = !id || id === me.id ? me : people.find((p) => p.id === id);
	const mine = !id || id === me.id;
	const [tab, setTab] = (0, import_react.useState)("posts");
	const [list, setList] = (0, import_react.useState)(false);
	const [listType, setListType] = (0, import_react.useState)("followers");
	const [personLookupFailed, setPersonLookupFailed] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!id || id === me.id || person?.id === id) {
			setPersonLookupFailed(false);
			return;
		}
		let active = true;
		setPersonLookupFailed(false);
		loadPerson(id).then((found) => {
			if (active) setPersonLookupFailed(!found);
		});
		return () => {
			active = false;
		};
	}, [
		id,
		me.id,
		person?.id,
		loadPerson
	]);
	(0, import_react.useEffect)(() => {
		if (!id) return;
		const scroller = document.querySelector(".news-app");
		if (scroller) scroller.scrollTop = 0;
	}, [id]);
	if (!person) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
		className: "profile-page",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "profile-cover profile-cover-empty" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "profile-info",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: t("publicProfile") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: personLookupFailed ? t("empty") : t("loading") })]
		})]
	});
	const savedName = person.name.trim();
	const handleName = person.handle.split("-")[0]?.toLowerCase();
	const displayName = mine && (!savedName || savedName.toLowerCase() === handleName) ? "Seif El Islam" : savedName || person.handle.trim() || t("profile");
	const profileFollowing = follows.filter((follow) => follow.followerId === person.id).length;
	const profilePeople = follows.filter((follow) => listType === "followers" ? follow.followedId === person.id : follow.followerId === person.id).map((follow) => listType === "followers" ? follow.followerId : follow.followedId).map((profileId) => profileId === me.id ? me : people.find((candidate) => candidate.id === profileId)).filter((candidate) => Boolean(candidate));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
		className: "profile-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `profile-cover ${person.banner ? "" : "profile-cover-empty"}`,
				children: person.banner && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: person.banner,
					alt: ""
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "profile-info",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
						index: person.avatar,
						size: "xl",
						src: person.photo ?? null,
						name: displayName
					}),
					mine && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "profile-buttons",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/profile/edit",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Settings, {}), t("edit")]
							})
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: displayName }),
					!mine && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "profile-buttons profile-buttons--public",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/chat",
								search: { person: person.id },
								onClick: (event) => {
									if (!me.id) {
										event.preventDefault();
										setAuthPromptOpen(true);
									}
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {}), t("message")]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FollowButton, { id: person.id })]
					}),
					person.bio.trim() ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "profile-bio",
						children: person.bio
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "profile-bio-empty",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: mine ? t("bioEmpty") : t("bioEmptyOther") }), mine && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "sm",
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/profile/edit",
								children: t("addBio")
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-muted-foreground text-sm",
						children: ["@", person.handle || displayName.toLowerCase().replace(/[^a-z0-9]+/g, "-")]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "profile-numbers",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "ghost",
							onClick: () => {
								setListType("followers");
								setList(true);
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: person.followers.toLocaleString() }), t("followers")]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "ghost",
							onClick: () => {
								setListType("following");
								setList(true);
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: (person.id === me.id ? following.length : profileFollowing).toLocaleString() }), t("following")]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "feed-tabs",
				children: ["posts", "saved"].filter((w) => mine || w === "posts").map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					className: tab === w ? "active" : "",
					onClick: () => setTab(w),
					children: t(w)
				}, w))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "profile-posts",
				children: [posts.filter((p) => tab === "saved" ? p.saved : p.person === person.id || mine && p.shared).map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Post, { post: p }, p.id)), !posts.some((p) => tab === "saved" ? p.saved : p.person === person.id || mine && p.shared) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "py-16 text-center text-muted-foreground",
					children: t("empty")
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
				open: list,
				onClose: () => setList(false),
				title: t(listType),
				children: [profilePeople.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/people/$id",
					params: { id: p.id },
					className: "flex items-center gap-3 py-2",
					onClick: () => setList(false),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
						index: p.avatar,
						src: p.photo ?? null,
						name: p.name
					}), p.name]
				}, p.id)), !profilePeople.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "py-8 text-center text-muted-foreground",
					children: t("empty")
				})]
			})
		]
	});
}
//#endregion
export { Profile as t };
