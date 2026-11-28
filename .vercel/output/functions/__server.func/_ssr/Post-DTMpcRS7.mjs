import { i as __toESM } from "../_runtime.mjs";
import { a as useNews, c as sfx, i as supabase } from "./store-Bax9hJsw.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { r as AnimatePresence } from "../_libs/framer-motion+[...].mjs";
import { t as motion } from "../_libs/motion.mjs";
import { $ as Ellipsis, D as Pencil, F as MessageCircle, I as Maximize, L as MapPin, O as Pause, St as Bookmark, T as Play, V as LoaderCircle, Y as Heart, b as Send, c as Trash2, et as Earth, gt as ChevronDown, ht as ChevronLeft, mt as ChevronRight, n as VolumeX, r as Volume2, t as X, tt as Copy, v as Share2 } from "../_libs/lucide-react.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { S as Button, _ as Dialog, f as Sheet, l as IconButton, o as Avatar, v as DialogContent, y as DialogTitle } from "./router-BiBpQTIU.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Post-DTMpcRS7.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var likeReactions = [
	{
		emoji: "👍",
		label: "Like"
	},
	{
		emoji: "❤️",
		label: "Love"
	},
	{
		emoji: "🥰",
		label: "Care"
	},
	{
		emoji: "😂",
		label: "Haha"
	},
	{
		emoji: "😮",
		label: "Wow"
	},
	{
		emoji: "😢",
		label: "Sad"
	},
	{
		emoji: "😡",
		label: "Angry"
	}
];
function formatCommentTime(createdAt) {
	if (!createdAt) return "";
	const elapsed = Math.max(0, Date.now() - Date.parse(createdAt));
	if (!Number.isFinite(elapsed)) return "";
	const minutes = Math.floor(elapsed / 6e4);
	if (minutes < 1) return "now";
	if (minutes < 60) return `${minutes}m`;
	const hours = Math.floor(minutes / 60);
	if (hours < 24) return `${hours}h`;
	const days = Math.floor(hours / 24);
	if (days < 7) return `${days}d`;
	const weeks = Math.floor(days / 7);
	if (weeks < 52) return `${weeks}w`;
	return `${Math.floor(weeks / 52)}y`;
}
function formatPostAge(hours, locale, justNow) {
	const ageHours = Math.max(0, Math.floor(hours));
	if (ageHours === 0) return justNow;
	const days = Math.floor(ageHours / 24);
	const months = Math.floor(days / 30);
	const years = Math.floor(months / 12);
	const unit = ageHours < 24 ? "hour" : days < 30 ? "day" : months < 12 ? "month" : "year";
	const value = unit === "hour" ? ageHours : unit === "day" ? days : unit === "month" ? months : years;
	return new Intl.RelativeTimeFormat(locale, { numeric: "always" }).format(-value, unit);
}
function formatFullDate(isoString, locale) {
	try {
		const date = new Date(isoString);
		if (isNaN(date.getTime())) return "";
		const loc = locale === "ar" ? "ar-DZ" : locale === "fr" ? "fr-FR" : "en-GB";
		return date.toLocaleString(loc, {
			day: "numeric",
			month: "long",
			year: "numeric",
			hour: "2-digit",
			minute: "2-digit"
		});
	} catch {
		return "";
	}
}
function ReactionControl({ children, onClick, onSelect, buttonClassName = "", wrapperClassName = "" }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [active, setActive] = (0, import_react.useState)("");
	const timer = (0, import_react.useRef)(null);
	const closeTimer = (0, import_react.useRef)(null);
	const longPress = (0, import_react.useRef)(false);
	const suppressMainClick = (0, import_react.useRef)(false);
	const suppressPickerClick = (0, import_react.useRef)(false);
	const activeRef = (0, import_react.useRef)("");
	const clearTimer = () => {
		if (timer.current !== null) window.clearTimeout(timer.current);
		timer.current = null;
	};
	const clearCloseTimer = () => {
		if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
		closeTimer.current = null;
	};
	(0, import_react.useEffect)(() => () => {
		clearTimer();
		clearCloseTimer();
	}, []);
	const setActiveReaction = (emoji) => {
		activeRef.current = emoji;
		setActive(emoji);
	};
	const selectReaction = (emoji) => {
		sfx("bloom");
		clearCloseTimer();
		onSelect(emoji);
		setOpen(false);
		setActiveReaction("");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `like-action-anchor reaction-control ${wrapperClassName}`,
		onPointerEnter: (event) => {
			if (event.pointerType === "mouse") {
				clearCloseTimer();
				setOpen(true);
			}
		},
		onPointerLeave: (event) => {
			clearTimer();
			if (event.pointerType === "mouse") {
				if (event.relatedTarget instanceof Node && event.currentTarget.contains(event.relatedTarget)) return;
				clearCloseTimer();
				closeTimer.current = window.setTimeout(() => {
					setOpen(false);
					closeTimer.current = null;
				}, 700);
			}
		},
		onPointerMove: (event) => {
			if (event.pointerType !== "touch" || !longPress.current) return;
			const target = document.elementFromPoint(event.clientX, event.clientY)?.closest("[data-like-reaction]");
			setActiveReaction(target?.dataset.likeReaction ?? "");
		},
		onPointerUp: (event) => {
			clearTimer();
			clearCloseTimer();
			if (event.pointerType !== "touch" || !longPress.current) return;
			longPress.current = false;
			suppressMainClick.current = true;
			const emoji = activeRef.current;
			if (emoji) {
				suppressPickerClick.current = true;
				selectReaction(emoji);
			} else setOpen(false);
		},
		onPointerCancel: () => {
			clearTimer();
			clearCloseTimer();
			setOpen(false);
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "ghost",
			className: buttonClassName,
			onPointerDown: (event) => {
				if (event.pointerType === "mouse" && event.button !== 0) return;
				longPress.current = false;
				suppressMainClick.current = false;
				setActiveReaction("");
				clearTimer();
				timer.current = window.setTimeout(() => {
					longPress.current = true;
					setOpen(true);
					sfx("open");
				}, 450);
			},
			onClick: () => {
				if (longPress.current || suppressMainClick.current) {
					longPress.current = false;
					suppressMainClick.current = false;
					return;
				}
				onClick();
			},
			onContextMenu: (event) => {
				event.preventDefault();
				setOpen(true);
			},
			children
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "like-reaction-picker",
			role: "group",
			"aria-label": "Reactions",
			children: likeReactions.map(({ emoji, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: active === emoji ? "is-active" : "",
				"data-like-reaction": emoji,
				"aria-label": label,
				title: label,
				onPointerEnter: () => setActiveReaction(emoji),
				onClick: () => {
					if (suppressPickerClick.current) {
						suppressPickerClick.current = false;
						return;
					}
					selectReaction(emoji);
				},
				children: emoji
			}, emoji))
		})]
	});
}
function countComments(comments) {
	return comments.reduce((total, comment) => {
		const nested = comment.replies?.length ? countComments(comment.replies) : 0;
		return total + 1 + nested;
	}, 0);
}
function updateCommentTree(comments, id, update) {
	return comments.map((comment) => comment.id === id ? update(comment) : {
		...comment,
		replies: updateCommentTree(comment.replies ?? [], id, update)
	});
}
function appendComment(comments, parentId, comment) {
	if (!parentId) return [...comments, comment];
	return updateCommentTree(comments, parentId, (parent) => ({
		...parent,
		replies: [...parent.replies ?? [], comment]
	}));
}
function removeComment(comments, id) {
	return comments.filter((comment) => comment.id !== id).map((comment) => ({
		...comment,
		replies: removeComment(comment.replies ?? [], id)
	}));
}
function getNewsMediaPath(url) {
	const marker = "/storage/v1/object/public/news-media/";
	try {
		const pathname = new URL(url).pathname;
		const offset = pathname.indexOf(marker);
		return offset < 0 ? null : decodeURIComponent(pathname.slice(offset + 37));
	} catch {
		return null;
	}
}
var activeNewsVideo = null;
function playNewsVideo(video) {
	if (activeNewsVideo && activeNewsVideo !== video) activeNewsVideo.pause();
	activeNewsVideo = video;
	return video.play().catch((error) => {
		if (activeNewsVideo === video) activeNewsVideo = null;
		throw error;
	});
}
function pauseNewsVideo(video) {
	video.pause();
	if (activeNewsVideo === video) activeNewsVideo = null;
}
function FormattedPostText({ text, expanded, onToggle, showMore, showLess }) {
	const canExpand = text.length > 240 || text.split("\n").length > 4;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "post-text",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			dir: "auto",
			className: `post-text-content ${canExpand && !expanded ? "is-collapsed" : ""}`,
			children: (() => {
				const lines = text.split("\n");
				const nodes = [];
				const formatInline = (value, keyPrefix) => value.split(/(\*\*.+?\*\*|\*.+?\*)/g).map((part, partIndex) => {
					const key = `${keyPrefix}-${partIndex}`;
					if (part.startsWith("**") && part.endsWith("**")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: part.slice(2, -2) }, key);
					if (part.startsWith("*") && part.endsWith("*")) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: part.slice(1, -1) }, key);
					return part;
				});
				for (let index = 0; index < lines.length; index += 1) {
					const line = lines[index];
					if (line.startsWith("- ")) {
						const items = [];
						while (index < lines.length && lines[index].startsWith("- ")) {
							items.push(lines[index].slice(2));
							index += 1;
						}
						index -= 1;
						nodes.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: items.map((item, itemIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: formatInline(item, `list-${index}-${itemIndex}`) }, itemIndex)) }, `list-${index}`));
						continue;
					}
					const heading = line.startsWith("# ");
					const quote = line.startsWith("> ");
					const content = formatInline(heading ? line.slice(2) : quote ? line.slice(2) : line, `line-${index}`);
					if (heading) nodes.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: content }, index));
					else if (quote) nodes.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", { children: content }, index));
					else nodes.push(/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: content }, index));
				}
				return nodes;
			})()
		}), canExpand && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			type: "button",
			className: "post-text-toggle",
			"aria-expanded": expanded,
			onClick: (event) => onToggle(event.currentTarget),
			children: expanded ? showLess : showMore
		})]
	});
}
function PostVideo({ src, fullscreenOpen, onOpenFullscreen }) {
	const videoRef = (0, import_react.useRef)(null);
	const frameRef = (0, import_react.useRef)(null);
	const [videoRatio, setVideoRatio] = (0, import_react.useState)(16 / 9);
	const portrait = videoRatio < 1;
	const [playing, setPlaying] = (0, import_react.useState)(false);
	const [muted, setMuted] = (0, import_react.useState)(false);
	const [playbackFeedback, setPlaybackFeedback] = (0, import_react.useState)(null);
	const feedbackTimer = (0, import_react.useRef)(null);
	const scrollTimer = (0, import_react.useRef)(null);
	const isVisible = (0, import_react.useRef)(false);
	const isScrolling = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		const video = videoRef.current;
		const frame = frameRef.current;
		if (!video || !frame) return;
		const playWhenReady = () => {
			if (isVisible.current && !isScrolling.current && !fullscreenOpen) playNewsVideo(video).then(() => setPlaying(true)).catch(() => setPlaying(false));
		};
		const observer = new IntersectionObserver((entries) => {
			const entry = entries[0];
			if (!entry) return;
			isVisible.current = entry.isIntersecting && entry.intersectionRatio >= .4;
			if (isVisible.current) playWhenReady();
			else {
				pauseNewsVideo(video);
				setPlaying(false);
			}
		}, { threshold: [
			0,
			.4,
			1
		] });
		const handleScroll = () => {
			isScrolling.current = true;
			pauseNewsVideo(video);
			setPlaying(false);
			if (scrollTimer.current !== null) window.clearTimeout(scrollTimer.current);
			scrollTimer.current = window.setTimeout(() => {
				isScrolling.current = false;
				playWhenReady();
			}, 180);
		};
		observer.observe(frame);
		window.addEventListener("scroll", handleScroll, {
			capture: true,
			passive: true
		});
		return () => {
			observer.disconnect();
			window.removeEventListener("scroll", handleScroll, true);
			if (scrollTimer.current !== null) window.clearTimeout(scrollTimer.current);
			pauseNewsVideo(video);
		};
	}, [fullscreenOpen]);
	(0, import_react.useEffect)(() => () => {
		if (feedbackTimer.current !== null) window.clearTimeout(feedbackTimer.current);
	}, []);
	(0, import_react.useEffect)(() => {
		const video = videoRef.current;
		if (!video) return;
		if (fullscreenOpen) pauseNewsVideo(video);
		else if (isVisible.current && !isScrolling.current) playNewsVideo(video).catch(() => setPlaying(false));
	}, [fullscreenOpen]);
	const togglePlayback = () => {
		const video = videoRef.current;
		if (!video) return;
		const action = video.paused ? "play" : "pause";
		setPlaybackFeedback(action);
		if (feedbackTimer.current !== null) window.clearTimeout(feedbackTimer.current);
		feedbackTimer.current = window.setTimeout(() => setPlaybackFeedback(null), 700);
		if (action === "play") playNewsVideo(video).catch(() => setPlaying(false));
		else pauseNewsVideo(video);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: frameRef,
		className: `post-video-frame ${portrait ? "is-portrait" : "is-landscape"}`,
		style: { "--video-ratio": videoRatio },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
				ref: videoRef,
				className: "video-feed-media",
				src,
				playsInline: true,
				muted,
				loop: true,
				preload: "metadata",
				onClick: togglePlayback,
				onLoadedMetadata: (event) => {
					const { videoWidth, videoHeight } = event.currentTarget;
					if (videoWidth > 0 && videoHeight > 0) setVideoRatio(videoWidth / videoHeight);
				},
				onPlay: () => setPlaying(true),
				onPause: () => setPlaying(false)
			}),
			playbackFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "post-video-feedback",
				"aria-hidden": "true",
				children: playbackFeedback === "play" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { fill: "currentColor" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { fill: "currentColor" })
			}, playbackFeedback),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "post-video-controls",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": playing ? "Pause video" : "Play video",
						onClick: () => {
							togglePlayback();
						},
						children: playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, {
							size: 18,
							fill: "currentColor"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {
							size: 18,
							fill: "currentColor"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": muted ? "Unmute video" : "Mute video",
						onClick: () => setMuted((value) => !value),
						children: muted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { size: 18 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 18 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Fullscreen",
						onClick: () => {
							const video = videoRef.current;
							onOpenFullscreen(video?.currentTime ?? 0, video?.muted ?? muted);
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Maximize, { size: 17 })
					})
				]
			})
		]
	});
}
function Post({ post, onTagSelect }) {
	const { t, locale, notify, me, people, refresh, setPosts, setAuthPromptOpen } = useNews();
	const [comments, setComments] = (0, import_react.useState)(false);
	const [commentsScrolled, setCommentsScrolled] = (0, import_react.useState)(false);
	const [commentsDrag, setCommentsDrag] = (0, import_react.useState)(0);
	const commentsTouchStartY = (0, import_react.useRef)(null);
	const [share, setShare] = (0, import_react.useState)(false);
	const [options, setOptions] = (0, import_react.useState)(false);
	const [editingPost, setEditingPost] = (0, import_react.useState)(false);
	const [editDraft, setEditDraft] = (0, import_react.useState)(post.text);
	const [savingEdit, setSavingEdit] = (0, import_react.useState)(false);
	const [postTextExpanded, setPostTextExpanded] = (0, import_react.useState)(false);
	const postRef = (0, import_react.useRef)(null);
	const postTextToggleTopRef = (0, import_react.useRef)(null);
	const [deleting, setDeleting] = (0, import_react.useState)(false);
	const [viewerIndex, setViewerIndex] = (0, import_react.useState)(null);
	const [videoViewer, setVideoViewer] = (0, import_react.useState)(false);
	const [viewerMuted, setViewerMuted] = (0, import_react.useState)(false);
	const [viewerStartTime, setViewerStartTime] = (0, import_react.useState)(0);
	const [viewerPlaybackFeedback, setViewerPlaybackFeedback] = (0, import_react.useState)(null);
	const [viewerTransform, setViewerTransform] = (0, import_react.useState)({
		scale: 1,
		x: 0,
		y: 0
	});
	const [text, setText] = (0, import_react.useState)("");
	const [replyTo, setReplyTo] = (0, import_react.useState)(null);
	const [expandedReplies, setExpandedReplies] = (0, import_react.useState)({});
	const [liked, setLiked] = (0, import_react.useState)(post.liked ?? "");
	const [saved, setSaved] = (0, import_react.useState)(Boolean(post.saved));
	const pinchStart = (0, import_react.useRef)(null);
	const viewerVideoRef = (0, import_react.useRef)(null);
	const viewerFeedbackTimer = (0, import_react.useRef)(null);
	const person = post.person === me.id ? me : people.find((p) => p.id === post.person) || me;
	const images = post.images?.length ? post.images : post.image ? [post.image] : [];
	const requestAccount = () => {
		if (me.id) return true;
		setAuthPromptOpen(true);
		return false;
	};
	(0, import_react.useEffect)(() => {
		const video = viewerVideoRef.current;
		if (!video) return;
		if (!videoViewer) {
			pauseNewsVideo(video);
			return;
		}
		const startPlayback = () => {
			video.currentTime = viewerStartTime;
			playNewsVideo(video).catch(() => void 0);
		};
		if (video.readyState >= HTMLMediaElement.HAVE_METADATA) startPlayback();
		else video.addEventListener("loadedmetadata", startPlayback, { once: true });
		return () => {
			video.removeEventListener("loadedmetadata", startPlayback);
			pauseNewsVideo(video);
		};
	}, [videoViewer, viewerStartTime]);
	(0, import_react.useEffect)(() => () => {
		if (viewerFeedbackTimer.current !== null) window.clearTimeout(viewerFeedbackTimer.current);
	}, []);
	(0, import_react.useLayoutEffect)(() => {
		const previousTop = postTextToggleTopRef.current;
		if (postTextExpanded || previousTop === null) return;
		const toggle = postRef.current?.querySelector(".post-text-toggle");
		const scroller = postRef.current?.closest(".news-app");
		if (toggle && scroller) scroller.scrollTop += toggle.getBoundingClientRect().top - previousTop;
		postTextToggleTopRef.current = null;
	}, [postTextExpanded]);
	(0, import_react.useEffect)(() => {
		if (viewerIndex === null) return;
		const navigate = (event) => {
			if (event.key === "ArrowRight") {
				setViewerTransform({
					scale: 1,
					x: 0,
					y: 0
				});
				setViewerIndex((index) => index === null ? 0 : (index + 1) % images.length);
			}
			if (event.key === "ArrowLeft") {
				setViewerTransform({
					scale: 1,
					x: 0,
					y: 0
				});
				setViewerIndex((index) => index === null ? 0 : (index - 1 + images.length) % images.length);
			}
		};
		window.addEventListener("keydown", navigate);
		return () => window.removeEventListener("keydown", navigate);
	}, [viewerIndex, images.length]);
	(0, import_react.useEffect)(() => {
		setLiked(post.liked ?? "");
		setSaved(Boolean(post.saved));
	}, [post.liked, post.saved]);
	const toggleReaction = async (emoji = "❤️", removeExisting = Boolean(liked)) => {
		if (!requestAccount() || !supabase) return;
		const previous = liked;
		const next = liked && removeExisting ? "" : emoji;
		const likeDelta = Number(Boolean(next)) - Number(Boolean(previous));
		setLiked(next);
		setPosts((items) => items.map((item) => {
			if (item.id !== post.id) return item;
			const updatedPost = {
				...item,
				likes: Math.max(0, item.likes + likeDelta)
			};
			if (next) updatedPost.liked = next;
			else delete updatedPost.liked;
			return updatedPost;
		}));
		const { error } = await (liked && removeExisting ? supabase.from("news_reactions").delete().eq("post_id", post.id).eq("user_id", me.id) : supabase.from("news_reactions").upsert({
			post_id: post.id,
			user_id: me.id,
			emoji
		}));
		if (error) {
			setLiked(previous);
			setPosts((items) => items.map((item) => {
				if (item.id !== post.id) return item;
				const updatedPost = {
					...item,
					likes: Math.max(0, item.likes - likeDelta)
				};
				if (previous) updatedPost.liked = previous;
				else delete updatedPost.liked;
				return updatedPost;
			}));
			notify(error.message);
		} else refresh();
	};
	const toggleSave = async () => {
		if (!requestAccount() || !supabase) return;
		const previous = saved;
		setSaved(!previous);
		const { error } = await (previous ? supabase.from("news_saves").delete().eq("post_id", post.id).eq("user_id", me.id) : supabase.from("news_saves").insert({
			post_id: post.id,
			user_id: me.id
		}));
		if (error) {
			setSaved(previous);
			notify(error.message);
		} else refresh();
	};
	const toggleCommentReaction = async (comment, emoji = "👍") => {
		if (!requestAccount() || !supabase || !comment.id) return;
		const previous = comment.reactions ?? [];
		const remove = previous.find((reaction) => reaction.userId === me.id)?.emoji === emoji;
		const next = remove ? previous.filter((reaction) => reaction.userId !== me.id) : [...previous.filter((reaction) => reaction.userId !== me.id), {
			userId: me.id,
			emoji
		}];
		const updatePost = (reactions) => setPosts((items) => items.map((item) => item.id === post.id ? {
			...item,
			comments: updateCommentTree(item.comments, comment.id, (currentComment) => ({
				...currentComment,
				reactions
			}))
		} : item));
		updatePost(next);
		const { error } = await (remove ? supabase.from("news_comment_reactions").delete().eq("comment_id", comment.id).eq("user_id", me.id) : supabase.from("news_comment_reactions").upsert({
			comment_id: comment.id,
			user_id: me.id,
			emoji
		}));
		if (error) {
			updatePost(previous);
			notify(error.message);
		} else refresh();
	};
	const addComment = async () => {
		if (!requestAccount() || !supabase || !text.trim()) return;
		const body = text.trim();
		const parentId = replyTo?.id;
		const optimisticComment = {
			id: `optimistic-${Date.now()}`,
			authorId: me.id,
			createdAt: (/* @__PURE__ */ new Date()).toISOString(),
			name: me.name,
			text: body,
			...me.photo ? { photo: me.photo } : {},
			reactions: [],
			replies: []
		};
		setText("");
		if (parentId) setExpandedReplies((current) => ({
			...current,
			[parentId]: true
		}));
		setReplyTo(null);
		setPosts((items) => items.map((item) => item.id === post.id ? {
			...item,
			comments: appendComment(item.comments, parentId, optimisticComment)
		} : item));
		sfx("success");
		const { error } = await supabase.from("news_comments").insert({
			post_id: post.id,
			author_id: me.id,
			body,
			parent_comment_id: parentId ?? null
		});
		if (error) {
			setPosts((items) => items.map((item) => item.id === post.id ? {
				...item,
				comments: removeComment(item.comments, optimisticComment.id)
			} : item));
			notify(error.message);
		} else refresh();
	};
	const closeMediaViewer = () => {
		setViewerIndex(null);
		setVideoViewer(false);
		setViewerPlaybackFeedback(null);
		setViewerTransform({
			scale: 1,
			x: 0,
			y: 0
		});
		pinchStart.current = null;
	};
	const openComments = () => {
		if (requestAccount()) setComments(true);
	};
	const openShare = () => {
		if (requestAccount()) setShare(true);
	};
	const toggleViewerPlayback = (video) => {
		const action = video.paused ? "play" : "pause";
		setViewerPlaybackFeedback(action);
		if (viewerFeedbackTimer.current !== null) window.clearTimeout(viewerFeedbackTimer.current);
		viewerFeedbackTimer.current = window.setTimeout(() => setViewerPlaybackFeedback(null), 700);
		if (action === "play") playNewsVideo(video).catch(() => void 0);
		else pauseNewsVideo(video);
	};
	const openViewerComments = () => {
		closeMediaViewer();
		openComments();
	};
	const openViewerShare = () => {
		closeMediaViewer();
		openShare();
	};
	const startViewerPinch = (event) => {
		const firstTouch = event.touches.item(0);
		const secondTouch = event.touches.item(1);
		if (!firstTouch || !secondTouch) return;
		const bounds = event.currentTarget.getBoundingClientRect();
		pinchStart.current = {
			distance: Math.hypot(secondTouch.clientX - firstTouch.clientX, secondTouch.clientY - firstTouch.clientY),
			centerX: (firstTouch.clientX + secondTouch.clientX) / 2 - bounds.left,
			centerY: (firstTouch.clientY + secondTouch.clientY) / 2 - bounds.top,
			...viewerTransform
		};
	};
	const moveViewerPinch = (event) => {
		const start = pinchStart.current;
		const firstTouch = event.touches.item(0);
		const secondTouch = event.touches.item(1);
		if (!start || !firstTouch || !secondTouch) return;
		const bounds = event.currentTarget.getBoundingClientRect();
		const distance = Math.hypot(secondTouch.clientX - firstTouch.clientX, secondTouch.clientY - firstTouch.clientY);
		const centerX = (firstTouch.clientX + secondTouch.clientX) / 2 - bounds.left;
		const centerY = (firstTouch.clientY + secondTouch.clientY) / 2 - bounds.top;
		const scale = Math.min(4, Math.max(1, start.scale * (distance / start.distance)));
		const nextX = centerX - bounds.width / 2 - (start.centerX - bounds.width / 2 - start.x) / start.scale * scale;
		const nextY = centerY - bounds.height / 2 - (start.centerY - bounds.height / 2 - start.y) / start.scale * scale;
		const maxX = bounds.width * (scale - 1) / 2;
		const maxY = bounds.height * (scale - 1) / 2;
		setViewerTransform({
			scale,
			x: Math.max(-maxX, Math.min(maxX, nextX)),
			y: Math.max(-maxY, Math.min(maxY, nextY))
		});
	};
	const endViewerPinch = (event) => {
		if (event.touches.length < 2) pinchStart.current = null;
	};
	const renderViewerActions = (className) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ReactionControl, {
				buttonClassName: liked ? "is-liked" : "",
				onClick: () => {
					sfx("confirm");
					toggleReaction();
				},
				onSelect: (emoji) => void toggleReaction(emoji, false),
				children: [
					liked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "selected-reaction",
						children: liked
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: post.likes.toLocaleString() }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("like") })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				"aria-label": t("comment"),
				onClick: openViewerComments,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: countComments(post.comments).toLocaleString() }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("comment") })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				"aria-label": t("share"),
				onClick: openViewerShare,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("share") })]
			}),
			className === "video-viewer-actions" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				"aria-label": saved ? t("saved") : t("save"),
				onClick: () => {
					sfx("tick");
					toggleSave();
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { fill: saved ? "currentColor" : "none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: saved ? t("saved") : t("save") })]
			})
		]
	});
	const renderViewerCaption = (className) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
			index: person.avatar,
			size: "sm",
			src: person.photo ?? null,
			name: person.name
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: person.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: post.text.split("\n")[0] })] })]
	});
	const renderComment = (comment, index, root = comment, isReply = false) => {
		const reactions = comment.reactions ?? [];
		const selected = reactions.find((reaction) => reaction.userId === me.id);
		const commentTime = formatCommentTime(comment.createdAt);
		const replies = comment.replies ?? [];
		const hasReplies = replies.length > 0;
		const expanded = Boolean(comment.id && expandedReplies[comment.id]);
		const commentPerson = comment.authorId === me.id ? me : people.find((candidate) => candidate.id === comment.authorId);
		const commentPhoto = comment.photo ?? commentPerson?.photo;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: `comment-thread ${isReply ? "is-reply" : ""}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "comment-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
					index: index % 4,
					size: "sm",
					name: comment.name,
					src: commentPhoto ?? null,
					fallback: "initial"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "comment-content",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "comment-bubble",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "comment-header",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: comment.name }), commentTime && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
								dateTime: comment.createdAt,
								children: commentTime
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: comment.text })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "comment-actions",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "comment-text-action",
								onClick: () => {
									setReplyTo(root);
									if (root.id) setExpandedReplies((current) => ({
										...current,
										[root.id]: true
									}));
								},
								children: t("reply")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ReactionControl, {
								wrapperClassName: "comment-reaction-control",
								buttonClassName: selected ? "is-liked" : "",
								onClick: () => void toggleCommentReaction(comment, selected?.emoji ?? "👍"),
								onSelect: (emoji) => void toggleCommentReaction(comment, emoji),
								children: [selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "selected-reaction",
									children: selected.emoji
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {}), reactions.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: reactions.length })]
							}),
							hasReplies && comment.id && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "comment-text-action comment-replies-toggle",
								"aria-expanded": expanded,
								onClick: () => setExpandedReplies((current) => ({
									...current,
									[comment.id]: !expanded
								})),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
									size: 15,
									className: expanded ? "is-expanded" : ""
								}), expanded ? t("hideReplies") : t("viewReplies").replace("{count}", String(replies.length))]
							})
						]
					})]
				})]
			}), expanded && hasReplies && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "comment-replies",
				children: replies.map((reply, replyIndex) => renderComment(reply, replyIndex, comment, true))
			})]
		}, comment.id ?? `${comment.name}-${index}`);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		ref: postRef,
		className: "news-post",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "post-header",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/people/$id",
					params: { id: person.id },
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
						index: person.avatar,
						src: person.photo ?? null,
						name: person.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: person.name }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
							post.shared ? "↗ " : "",
							formatPostAge(post.created, locale, t("justNow")),
							post.publishedAt ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [" · ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
								dateTime: post.publishedAt,
								className: "post-full-date",
								children: formatFullDate(post.publishedAt, locale)
							})] }) : null,
							" ",
							"· ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Earth, { size: 11 })
						] }),
						post.updatedAt ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "post-updated-badge",
							children: [
								t("updatedAt"),
								": ",
								formatFullDate(post.updatedAt, locale)
							]
						}) : null,
						post.sourceName || post.sourceUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "post-source-line",
							children: [
								t("publishedBy"),
								":",
								" ",
								post.sourceUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: post.sourceUrl,
									target: "_blank",
									rel: "noopener noreferrer",
									children: post.sourceName || post.sourceUrl
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: post.sourceName })
							]
						}) : null
					] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
					label: t("more"),
					onClick: () => requestAccount() ? setOptions(true) : void 0,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Ellipsis, {})
				})]
			}),
			post.text && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormattedPostText, {
				text: post.text,
				expanded: postTextExpanded,
				onToggle: (button) => {
					if (!postTextExpanded) postTextToggleTopRef.current = button.getBoundingClientRect().top;
					setPostTextExpanded((expanded) => !expanded);
				},
				showMore: t("showPostText"),
				showLess: t("hidePostText")
			}),
			!!post.tags?.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "post-tags",
				"aria-label": "Post tags",
				children: post.tags.map((tag) => onTagSelect ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					"aria-label": `#${tag}`,
					onClick: () => onTagSelect(tag),
					children: ["#", tag]
				}, tag) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["#", tag] }, tag))
			}),
			images.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `post-photo-grid photo-count-${Math.min(images.length, 4)}`,
				children: images.slice(0, 4).map((image, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "post-photo-tile",
					onClick: () => {
						setViewerTransform({
							scale: 1,
							x: 0,
							y: 0
						});
						setViewerIndex(index);
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: image,
						alt: post.text.split("\n")[0],
						loading: "lazy"
					}), index === 3 && images.length > 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "post-photo-count",
						children: ["+", images.length - 4]
					})]
				}, `${image}-${index}`))
			}),
			post.video && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostVideo, {
				src: post.video,
				fullscreenOpen: videoViewer,
				onOpenFullscreen: (currentTime, muted) => {
					setViewerStartTime(currentTime);
					setViewerMuted(muted);
					setVideoViewer(true);
				}
			}),
			post.location && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/map",
				className: "post-location",
				"aria-label": `${t("map")}: ${post.location}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "post-location-map",
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { size: 19 })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "post-location-copy",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("map") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: post.location })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
						className: "post-location-chevron",
						size: 18,
						"aria-hidden": "true"
					})
				]
			}),
			(post.likes > 0 || countComments(post.comments) > 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "post-stats",
				children: [post.likes > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "post-reaction-summary",
						"aria-hidden": "true",
						children: (post.reactionSummary?.length ? post.reactionSummary : ["❤️"]).map((emoji, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: emoji }, `${emoji}-${index}`))
					}),
					" ",
					post.likes.toLocaleString()
				] }), countComments(post.comments) > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "ghost",
					size: "sm",
					onClick: openComments,
					children: [
						countComments(post.comments),
						" ",
						t("comments")
					]
				})]
			}),
			post.sourceName || post.sourceUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "post-source-footer",
				style: {
					padding: "0.25rem 1rem 0.5rem",
					fontSize: "0.75rem",
					color: "var(--muted-foreground)"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [t("publishedBy"), ": "] }), post.sourceUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: post.sourceUrl,
					target: "_blank",
					rel: "noopener noreferrer",
					style: {
						color: "var(--primary)",
						textDecoration: "underline"
					},
					children: post.sourceName || post.sourceUrl
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: post.sourceName })]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "post-actions",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(ReactionControl, {
						buttonClassName: liked ? "is-liked" : "",
						onClick: () => {
							sfx("confirm");
							toggleReaction();
						},
						onSelect: (emoji) => void toggleReaction(emoji, false),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.span, {
							className: "like-motion",
							initial: { scale: .6 },
							animate: { scale: 1 },
							transition: {
								type: "spring",
								stiffness: 450,
								damping: 12
							},
							children: [liked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "selected-reaction",
								children: liked
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: liked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
								className: "reaction-sparkles",
								initial: {
									opacity: 1,
									scale: .3
								},
								animate: {
									opacity: 0,
									scale: 2,
									y: -15
								},
								transition: { duration: .8 },
								children: "✦ · ✧"
							}) })]
						}, post.liked || "none"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("like") })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "ghost",
						onClick: openComments,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("comment") })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "ghost",
						onClick: openShare,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("share") })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						label: t("save"),
						className: saved ? "is-saved" : "",
						onClick: () => {
							sfx("tick");
							toggleSave();
						},
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { fill: saved ? "currentColor" : "none" })
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
				open: comments,
				onClose: () => {
					setComments(false);
					setCommentsScrolled(false);
				},
				title: t("comments"),
				variant: "page",
				className: `${commentsScrolled ? "comments-scrolled" : ""} ${commentsDrag > 0 ? "comments-dragging" : ""}`,
				style: { "--comments-drag-y": `${commentsDrag}px` },
				footer: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "comments-footer",
					children: [replyTo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "replying-to",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							t("reply"),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: replyTo.name })
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							"aria-label": t("close"),
							onClick: () => setReplyTo(null),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 16 })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						className: "comments-composer",
						onSubmit: (e) => {
							e.preventDefault();
							if (!text.trim()) return;
							addComment();
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							className: "news-input min-w-0",
							value: text,
							onChange: (e) => setText(e.target.value),
							placeholder: t(replyTo ? "replyplaceholder" : "commentplaceholder")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
							label: t("send"),
							type: "submit",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {})
						})]
					})]
				}),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "comments-list",
					onScroll: (event) => setCommentsScrolled(event.currentTarget.scrollTop > 4),
					onTouchStart: (event) => {
						const touch = event.touches[0];
						commentsTouchStartY.current = touch && event.currentTarget.scrollTop <= 0 ? touch.clientY : null;
					},
					onTouchMove: (event) => {
						const touch = event.touches[0];
						if (!touch || commentsTouchStartY.current === null) return;
						setCommentsDrag(Math.max(0, Math.min(touch.clientY - commentsTouchStartY.current, 220)));
					},
					onTouchEnd: (event) => {
						const startY = commentsTouchStartY.current;
						const touch = event.changedTouches[0];
						commentsTouchStartY.current = null;
						if (startY !== null && touch && event.currentTarget.scrollTop <= 0 && touch.clientY - startY > 110) {
							setComments(false);
							setCommentsScrolled(false);
						}
						setCommentsDrag(0);
					},
					onTouchCancel: () => {
						commentsTouchStartY.current = null;
						setCommentsDrag(0);
					},
					children: [
						(post.sourceName || post.sourceUrl || post.publishedAt) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "post-detail-source",
							style: {
								padding: "0.75rem 1rem",
								margin: "0 0.5rem 0.75rem",
								borderRadius: "12px",
								border: "1px solid var(--news-line, #e5e7eb)",
								background: "var(--card, #fafafa)",
								fontSize: "0.8rem"
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									style: {
										fontWeight: 600,
										color: "var(--foreground)"
									},
									children: person.name
								}),
								post.publishedAt && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: {
										color: "var(--muted-foreground)",
										fontSize: "0.75rem",
										marginTop: 2
									},
									children: [
										t("publishedOn"),
										": ",
										formatFullDate(post.publishedAt, locale)
									]
								}),
								(post.sourceName || post.sourceUrl) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									style: {
										color: "var(--muted-foreground)",
										fontSize: "0.75rem",
										marginTop: 2
									},
									children: [
										t("publishedBy"),
										":",
										" ",
										post.sourceUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: post.sourceUrl,
											target: "_blank",
											rel: "noopener noreferrer",
											style: {
												color: "var(--primary)",
												textDecoration: "underline"
											},
											children: post.sourceName || post.sourceUrl
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: post.sourceName })
									]
								})
							]
						}),
						post.comments.map((comment, index) => renderComment(comment, index)),
						!post.comments.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-muted-foreground py-8 text-center",
							children: t("empty")
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
				open: share,
				onClose: () => setShare(false),
				title: t("share"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "secondary",
					onClick: async () => {
						const url = `${window.location.origin}/?post=${post.id}`;
						try {
							if (navigator.share) await navigator.share({
								url,
								text: post.text
							});
							else await navigator.clipboard.writeText(url);
							notify(t("shared"));
							setShare(false);
						} catch (error) {
							if (error instanceof Error && error.name !== "AbortError") notify(error.message);
						}
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, {}), t("profile")]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					onClick: async () => {
						try {
							await navigator.clipboard.writeText(`${window.location.origin}/?post=${post.id}`);
							notify(t("copied"));
							setShare(false);
						} catch {
							notify("Copie indisponible");
						}
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {}), t("copied")]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
				open: options,
				onClose: () => setOptions(false),
				title: t("more"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "secondary",
					onClick: () => {
						toggleSave();
						setOptions(false);
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, {}), t("save")]
				}), post.person === me.id && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [!post.image && !post.video && post.text.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "secondary",
					onClick: () => {
						setEditDraft(post.text);
						setOptions(false);
						setEditingPost(true);
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {}), t("editPost")]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "destructive",
					disabled: deleting,
					onClick: async () => {
						if (!supabase || deleting) return;
						setDeleting(true);
						sfx("delete");
						const mediaPaths = [...new Set([...images, ...post.video ? [post.video] : []].map(getNewsMediaPath).filter((path) => Boolean(path)))];
						const { error } = await supabase.from("news_posts").delete().eq("id", post.id);
						if (error) {
							notify(error.message);
							setDeleting(false);
							return;
						}
						setPosts((items) => items.filter((item) => item.id !== post.id));
						setOptions(false);
						setDeleting(false);
						if (mediaPaths.length) supabase.storage.from("news-media").remove(mediaPaths).then(({ error: mediaError }) => {
							if (mediaError) notify(mediaError.message);
						}).catch((mediaError) => {
							notify(mediaError instanceof Error ? mediaError.message : String(mediaError));
						});
					},
					children: [deleting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {}), t("delete")]
				})] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
				open: editingPost,
				onClose: () => setEditingPost(false),
				title: t("editPost"),
				footer: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					className: "w-full rounded-full",
					disabled: savingEdit || !editDraft.trim(),
					onClick: async () => {
						if (!supabase || savingEdit) return;
						const body = editDraft.trim();
						if (!body) return;
						setSavingEdit(true);
						const { error } = await supabase.from("news_posts").update({ body }).eq("id", post.id).eq("author_id", me.id);
						if (error) {
							notify(error.message);
							setSavingEdit(false);
							return;
						}
						setPosts((items) => items.map((item) => item.id === post.id ? {
							...item,
							text: body
						} : item));
						setEditingPost(false);
						setSavingEdit(false);
						notify(t("postUpdated"));
						refresh();
						sfx("success");
					},
					children: [savingEdit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, {
						className: "animate-spin",
						size: 17
					}), t("saveChanges")]
				}),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					className: "news-input min-h-32 resize-y",
					"aria-label": t("editPost"),
					placeholder: t("postplaceholder"),
					rows: 5,
					value: editDraft,
					onChange: (event) => setEditDraft(event.target.value)
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: viewerIndex !== null || videoViewer,
				onOpenChange: (open) => {
					if (!open) closeMediaViewer();
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
					className: `photo-viewer ${videoViewer ? "video-viewer" : ""}`,
					"aria-describedby": void 0,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
							className: "sr-only",
							children: videoViewer ? "Video preview" : `Photo ${viewerIndex === null ? "" : viewerIndex + 1} of ${images.length}`
						}),
						videoViewer && post.video && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
							ref: viewerVideoRef,
							className: "immersive-video",
							src: post.video,
							muted: viewerMuted,
							loop: true,
							playsInline: true,
							autoPlay: true,
							"aria-label": post.text.split("\n")[0],
							onLoadedMetadata: (event) => {
								const video = event.currentTarget;
								video.currentTime = viewerStartTime;
								playNewsVideo(video).catch(() => void 0);
							},
							onClick: (event) => {
								toggleViewerPlayback(event.currentTarget);
							}
						}),
						videoViewer && viewerPlaybackFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "post-video-feedback",
							"aria-hidden": "true",
							children: viewerPlaybackFeedback === "play" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { fill: "currentColor" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { fill: "currentColor" })
						}, viewerPlaybackFeedback),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "photo-viewer-top",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "photo-viewer-close",
									type: "button",
									"aria-label": "Close media viewer",
									onClick: closeMediaViewer,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 24 })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: videoViewer ? "" : `${viewerIndex === null ? "" : viewerIndex + 1} of ${images.length}` }),
								videoViewer ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									className: "photo-viewer-close",
									type: "button",
									"aria-label": viewerMuted ? "Unmute video" : "Mute video",
									onClick: () => setViewerMuted((muted) => !muted),
									children: viewerMuted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { size: 21 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { size: 21 })
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
							]
						}),
						viewerIndex !== null && images[viewerIndex] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							className: "photo-viewer-image",
							src: images[viewerIndex],
							alt: post.text.split("\n")[0],
							style: { transform: `translate3d(${viewerTransform.x}px, ${viewerTransform.y}px, 0) scale(${viewerTransform.scale})` },
							onTouchStart: startViewerPinch,
							onTouchMove: moveViewerPinch,
							onTouchEnd: endViewerPinch,
							onTouchCancel: endViewerPinch
						}),
						videoViewer && renderViewerActions("video-viewer-actions"),
						!videoViewer && images.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "photo-viewer-prev",
							type: "button",
							"aria-label": "Previous photo",
							onClick: () => {
								setViewerTransform({
									scale: 1,
									x: 0,
									y: 0
								});
								setViewerIndex((index) => index === null ? 0 : (index - 1 + images.length) % images.length);
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "photo-viewer-next",
							type: "button",
							"aria-label": "Next photo",
							onClick: () => {
								setViewerTransform({
									scale: 1,
									x: 0,
									y: 0
								});
								setViewerIndex((index) => index === null ? 0 : (index + 1) % images.length);
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {})
						})] }),
						!videoViewer && renderViewerActions("photo-viewer-actions"),
						renderViewerCaption(`photo-viewer-caption ${videoViewer ? "video-viewer-caption" : ""}`)
					]
				})
			})
		]
	});
}
//#endregion
export { pauseNewsVideo as n, playNewsVideo as r, Post as t };
