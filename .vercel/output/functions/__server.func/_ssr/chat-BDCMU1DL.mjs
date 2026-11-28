import { i as __toESM } from "../_runtime.mjs";
import { a as useNews, c as sfx } from "./store-Bax9hJsw.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { t as motion } from "../_libs/motion.mjs";
import { $ as Ellipsis, Tt as Ban, b as Send, c as Trash2, h as Smile, kt as ArrowLeft, x as Search } from "../_libs/lucide-react.mjs";
import { S as useSearch, b as Link, x as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { S as Button, f as Sheet, g as DropdownMenuTrigger, h as DropdownMenuItem, l as IconButton, m as DropdownMenuContent, o as Avatar, p as DropdownMenu, s as EmojiPicker } from "./router-BiBpQTIU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/chat-BDCMU1DL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ConversationMenu({ blocked, onBlock, onDelete, t }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DropdownMenuTrigger, {
		asChild: true,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "ghost",
			size: "icon",
			className: "conversation-options",
			"aria-label": t("more"),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ellipsis, { size: 18 })
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuContent, {
		align: "end",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
			onSelect: onBlock,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, {}), t(blocked ? "unblock" : "block")]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DropdownMenuItem, {
			className: "text-destructive",
			onSelect: onDelete,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {}), t("deleteConversation")]
		})]
	})] });
}
function Chat() {
	const { t, messages, send, people, conversationPreferences, markConversationRead, deleteConversation, setConversationBlocked, locale } = useNews();
	const { person: requestedPersonId } = useSearch({ from: "/chat" });
	const navigate = useNavigate();
	const [selected, setSelected] = (0, import_react.useState)("");
	const [mobile, setMobile] = (0, import_react.useState)(false);
	const [query, setQuery] = (0, import_react.useState)("");
	const [text, setText] = (0, import_react.useState)("");
	const [emoji, setEmoji] = (0, import_react.useState)(false);
	const thread = (0, import_react.useRef)(null);
	const preferenceByPerson = (0, import_react.useMemo)(() => new Map(conversationPreferences.map((preference) => [preference.personId, preference])), [conversationPreferences]);
	const { conversations, latestMessageByPerson } = (0, import_react.useMemo)(() => {
		const latestMessageByPerson = /* @__PURE__ */ new Map();
		messages.forEach((message) => latestMessageByPerson.set(message.person, message));
		const ids = new Set(latestMessageByPerson.keys());
		if (requestedPersonId && people.some((person) => person.id === requestedPersonId)) ids.add(requestedPersonId);
		return {
			conversations: [...ids].map((id) => people.find((candidate) => candidate.id === id)).filter((candidate) => Boolean(candidate)).filter((candidate) => {
				const preference = preferenceByPerson.get(candidate.id);
				const latest = latestMessageByPerson.get(candidate.id);
				return !(candidate.id !== requestedPersonId && preference?.hiddenAt && latest && Date.parse(latest.createdAt) <= Date.parse(preference.hiddenAt));
			}).sort((first, second) => {
				if (first.id === requestedPersonId) return -1;
				if (second.id === requestedPersonId) return 1;
				return Date.parse(latestMessageByPerson.get(second.id)?.createdAt ?? "") - Date.parse(latestMessageByPerson.get(first.id)?.createdAt ?? "");
			}),
			latestMessageByPerson
		};
	}, [
		messages,
		people,
		preferenceByPerson,
		requestedPersonId
	]);
	const person = people.find((candidate) => candidate.id === selected);
	const activePreference = preferenceByPerson.get(selected);
	const threadMessages = messages.filter((message) => message.person === selected);
	(0, import_react.useEffect)(() => {
		if (requestedPersonId && conversations.some((candidate) => candidate.id === requestedPersonId)) {
			setSelected(requestedPersonId);
			setMobile(true);
		} else if (selected && !conversations.some((candidate) => candidate.id === selected)) setSelected("");
		thread.current?.scrollTo({
			top: thread.current.scrollHeight,
			behavior: "smooth"
		});
	}, [
		conversations,
		messages,
		requestedPersonId,
		selected
	]);
	(0, import_react.useEffect)(() => {
		if (selected && mobile) markConversationRead(selected);
	}, [
		markConversationRead,
		messages,
		mobile,
		selected
	]);
	const removeConversation = (personId) => {
		deleteConversation(personId);
		if (selected === personId) {
			setSelected("");
			setMobile(false);
			navigate({
				to: "/chat",
				search: { person: void 0 },
				replace: true
			});
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `chat-page ${mobile ? "chat-open" : ""}`,
		dir: locale === "ar" ? "rtl" : "ltr",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "conversation-list",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "conversation-heading",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: t("messages") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: conversations.length })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "conversation-search",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 17 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: "news-input",
							placeholder: t("search"),
							value: query,
							onChange: (event) => setQuery(event.target.value)
						})]
					}),
					conversations.filter((candidate) => candidate.name.toLowerCase().includes(query.toLowerCase())).map((candidate) => {
						const latest = latestMessageByPerson.get(candidate.id);
						const blocked = preferenceByPerson.get(candidate.id)?.blocked ?? false;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `conversation-entry ${selected === candidate.id ? "active" : ""}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "ghost",
								className: `conversation ${selected === candidate.id ? "active" : ""}`,
								onClick: () => {
									setSelected(candidate.id);
									setMobile(true);
									navigate({
										to: "/chat",
										search: { person: candidate.id },
										replace: true
									});
									sfx("select");
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
										index: candidate.avatar,
										src: candidate.photo ?? null,
										name: candidate.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: candidate.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: blocked ? t("block") : latest?.text || t("message") })] }),
									blocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ban, {
										className: "conversation-blocked",
										size: 15
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "conversation-status" })
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConversationMenu, {
								blocked,
								t,
								onBlock: () => void setConversationBlocked(candidate.id, !blocked),
								onDelete: () => removeConversation(candidate.id)
							})]
						}, candidate.id);
					}),
					!conversations.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "conversation-empty",
						children: t("empty")
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "chat-thread",
				children: person ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "thread-header",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
								label: t("back"),
								onClick: () => {
									setMobile(false);
									navigate({
										to: "/chat",
										search: { person: void 0 },
										replace: true
									});
									sfx("close");
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/people/$id",
								params: { id: person.id },
								className: "thread-person flex min-w-0 items-center gap-2.5 rounded-xl px-1 py-1 text-inherit transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
									index: person.avatar,
									src: person.photo ?? null,
									name: person.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "block truncate",
										children: person.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", {
										className: "text-positive",
										children: ["● ", t("online")]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConversationMenu, {
								blocked: activePreference?.blocked ?? false,
								t,
								onBlock: () => void setConversationBlocked(person.id, !(activePreference?.blocked ?? false)),
								onDelete: () => removeConversation(person.id)
							})
						]
					}),
					activePreference?.blocked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "chat-blocked-notice",
						children: t("blockedNotice")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						ref: thread,
						className: "thread-messages",
						children: [threadMessages.map((message) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
							initial: {
								opacity: 0,
								y: 8,
								scale: .96
							},
							animate: {
								opacity: 1,
								y: 0,
								scale: 1
							},
							className: `message-row ${message.mine ? "mine" : ""}`,
							children: [!message.mine && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
								index: person.avatar,
								size: "sm",
								src: person.photo ?? null,
								name: person.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "message-bubble",
								children: [message.text, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", {
									className: "message-time message-meta",
									children: [new Date(message.createdAt).toLocaleTimeString([], {
										hour: "2-digit",
										minute: "2-digit"
									}), message.mine && message.status && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `message-receipt ${message.status}`,
										children: message.status === "sending" ? t("sending") : `${message.status === "seen" ? "✓✓" : "✓"} ${t(message.status)}`
									})]
								})]
							})]
						}, message.id)), !threadMessages.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "thread-first-message",
							children: t("message")
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "chat-composer",
						onSubmit: (event) => {
							event.preventDefault();
							if (!selected || !text.trim() || activePreference?.blocked) return;
							send(selected, text.trim());
							setText("");
							sfx("success");
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
								label: t("reactions"),
								disabled: activePreference?.blocked,
								onClick: () => {
									sfx("open");
									setEmoji(true);
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smile, {})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								className: "news-input",
								placeholder: t("message"),
								value: text,
								disabled: activePreference?.blocked,
								onChange: (event) => setText(event.target.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
								label: t("send"),
								type: "submit",
								disabled: !selected || !text.trim() || activePreference?.blocked,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {})
							})
						]
					})
				] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "thread-empty",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smile, { size: 24 }) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: t("messages") }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t("selectConversation") })
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
				open: emoji,
				onClose: () => setEmoji(false),
				title: t("reactions"),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmojiPicker, { onSelect: (value) => {
					setText((current) => current + value);
					setEmoji(false);
				} })
			})
		]
	});
}
var SplitComponent = Chat;
//#endregion
export { SplitComponent as component };
