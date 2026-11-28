import { i as __toESM } from "../_runtime.mjs";
import { a as useNews, c as sfx } from "./store-Bax9hJsw.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { At as ArrowDown, F as MessageCircle, O as Pause, St as Bookmark, T as Play, V as LoaderCircle, Y as Heart, b as Send, n as VolumeX, r as Volume2, t as X, v as Share2 } from "../_libs/lucide-react.mjs";
import { b as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { S as Button, f as Sheet, l as IconButton, o as Avatar } from "./router-BiBpQTIU.mjs";
import { n as pauseNewsVideo, r as playNewsVideo } from "./Post-DTMpcRS7.mjs";
import { t as usePullToRefresh } from "./use-pull-to-refresh-zECw7p4m.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/videos-vkaDHpIG.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function VideoLoadingSkeleton() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "video-feed-skeleton",
		role: "status",
		"aria-label": "Loading videos",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "video-feed-skeleton__media shimmer" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "video-feed-skeleton__line" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "video-feed-skeleton__line short" })
		]
	});
}
function VideoSlide({ post }) {
	const { t, me, people, setPosts, notify, setAuthPromptOpen } = useNews();
	const slideRef = (0, import_react.useRef)(null);
	const videoRef = (0, import_react.useRef)(null);
	const feedbackTimer = (0, import_react.useRef)(null);
	const [playing, setPlaying] = (0, import_react.useState)(false);
	const [muted, setMuted] = (0, import_react.useState)(false);
	const [saved, setSaved] = (0, import_react.useState)(Boolean(post.saved));
	const [liked, setLiked] = (0, import_react.useState)(post.liked ?? "");
	const [playbackFeedback, setPlaybackFeedback] = (0, import_react.useState)(null);
	const [commentsOpen, setCommentsOpen] = (0, import_react.useState)(false);
	const [shareOpen, setShareOpen] = (0, import_react.useState)(false);
	const [commentDraft, setCommentDraft] = (0, import_react.useState)("");
	const person = post.person === me.id ? me : people.find((item) => item.id === post.person) || me;
	const requestAccount = () => {
		if (me.id) return true;
		setAuthPromptOpen(true);
		return false;
	};
	(0, import_react.useEffect)(() => setSaved(Boolean(post.saved)), [post.saved]);
	(0, import_react.useEffect)(() => setLiked(post.liked ?? ""), [post.liked]);
	(0, import_react.useEffect)(() => () => {
		if (feedbackTimer.current !== null) window.clearTimeout(feedbackTimer.current);
	}, []);
	(0, import_react.useEffect)(() => {
		const slide = slideRef.current;
		const video = videoRef.current;
		if (!slide || !video) return;
		video.muted = muted;
		const observer = new IntersectionObserver(([entry]) => {
			if (entry?.isIntersecting && entry.intersectionRatio >= .65) playNewsVideo(video).then(() => setPlaying(true)).catch(() => setPlaying(false));
			else {
				pauseNewsVideo(video);
				setPlaying(false);
			}
		}, { threshold: [
			0,
			.65,
			1
		] });
		observer.observe(slide);
		return () => {
			observer.disconnect();
			pauseNewsVideo(video);
		};
	}, [muted]);
	const toggleSave = async () => {
		if (!requestAccount()) return;
		const next = !saved;
		setSaved(next);
		setPosts((items) => items.map((item) => item.id === post.id ? {
			...item,
			saved: next
		} : item));
	};
	const toggleLike = () => {
		if (!requestAccount()) return;
		const next = liked ? "" : "❤️";
		const delta = Number(Boolean(next)) - Number(Boolean(liked));
		setLiked(next);
		setPosts((items) => items.map((item) => item.id === post.id ? {
			...item,
			liked: next,
			likes: Math.max(0, item.likes + delta)
		} : item));
		sfx("confirm");
	};
	const togglePlayback = () => {
		const video = videoRef.current;
		if (!video) return;
		const action = video.paused ? "play" : "pause";
		setPlaybackFeedback(action);
		if (feedbackTimer.current !== null) window.clearTimeout(feedbackTimer.current);
		feedbackTimer.current = window.setTimeout(() => setPlaybackFeedback(null), 700);
		if (video.paused) playNewsVideo(video).then(() => setPlaying(true)).catch(() => setPlaying(false));
		else {
			pauseNewsVideo(video);
			setPlaying(false);
		}
	};
	const addComment = (event) => {
		event.preventDefault();
		const body = commentDraft.trim();
		if (!body) return;
		const comment = {
			name: me.name,
			text: body,
			...me.photo ? { photo: me.photo } : {},
			reactions: [],
			replies: []
		};
		setPosts((items) => items.map((item) => item.id === post.id ? {
			...item,
			comments: [...item.comments, comment]
		} : item));
		setCommentDraft("");
		sfx("success");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "video-feed-slide",
		ref: slideRef,
		"aria-label": post.text || t("videos"),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
				ref: videoRef,
				className: "video-feed-media",
				src: post.video ?? void 0,
				muted,
				loop: true,
				playsInline: true,
				preload: "metadata",
				"aria-label": post.text.split("\n")[0],
				onClick: togglePlayback,
				onPlay: () => setPlaying(true),
				onPause: () => setPlaying(false)
			}),
			playbackFeedback && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "post-video-feedback",
				"aria-hidden": "true",
				children: playbackFeedback === "play" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { fill: "currentColor" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { fill: "currentColor" })
			}, playbackFeedback),
			!playing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: "video-feed-play",
				type: "button",
				"aria-label": "Play video",
				onClick: togglePlayback,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { fill: "currentColor" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "video-feed-top",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/",
					className: "video-feed-icon",
					"aria-label": t("back"),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "video-feed-icon",
					type: "button",
					"aria-label": muted ? "Turn sound on" : "Turn sound off",
					onClick: () => setMuted((value) => !value),
					children: muted ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, {})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "video-viewer-actions",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-label": t("like"),
						className: liked ? "is-liked" : "",
						onClick: toggleLike,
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
						onClick: () => requestAccount() ? setCommentsOpen(true) : void 0,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: post.comments.length.toLocaleString() }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("comment") })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-label": t("share"),
						onClick: () => requestAccount() ? setShareOpen(true) : void 0,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("share") })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-label": saved ? t("saved") : t("save"),
						className: saved ? "is-saved" : "",
						onClick: () => {
							sfx("tick");
							toggleSave();
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bookmark, { fill: saved ? "currentColor" : "none" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: saved ? t("saved") : t("save") })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "photo-viewer-caption video-viewer-caption",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
					index: person.avatar,
					size: "sm",
					src: person.photo ?? null,
					name: person.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: person.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: post.text.split("\n")[0] })] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
				open: commentsOpen,
				onClose: () => setCommentsOpen(false),
				title: t("comments"),
				variant: "page",
				footer: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					className: "comments-composer",
					onSubmit: addComment,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						className: "news-input min-w-0",
						value: commentDraft,
						onChange: (event) => setCommentDraft(event.target.value),
						placeholder: t("commentplaceholder")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						label: t("send"),
						type: "submit",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {})
					})]
				}),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "comments-list",
					children: [post.comments.map((comment, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "comment-bubble",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: comment.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: comment.text })]
					}, comment.id ?? `${comment.name}-${index}`)), !post.comments.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "py-8 text-center text-muted-foreground",
						children: t("empty")
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sheet, {
				open: shareOpen,
				onClose: () => setShareOpen(false),
				title: t("share"),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "secondary",
					onClick: () => {
						notify(t("shared"));
						setShareOpen(false);
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, {}), t("share")]
				})
			})
		]
	});
}
function Videos() {
	const { t, posts, postsLoading, postsLoadingMore, hasMorePosts, loadMorePosts, refresh } = useNews();
	const videos = posts.filter((post) => post.video).sort((first, second) => second.created - first.created);
	const loadMoreRef = (0, import_react.useRef)(null);
	const { pullDistance, refreshing } = usePullToRefresh(".video-feed-scroll", refresh);
	(0, import_react.useEffect)(() => {
		const root = document.querySelector(".video-feed-scroll");
		const sentinel = loadMoreRef.current;
		if (!root || !sentinel || !hasMorePosts || postsLoading || postsLoadingMore) return;
		const observer = new IntersectionObserver(([entry]) => {
			if (entry?.isIntersecting) loadMorePosts();
		}, {
			root,
			rootMargin: "0px 0px 500px 0px"
		});
		observer.observe(sentinel);
		return () => observer.disconnect();
	}, [
		hasMorePosts,
		loadMorePosts,
		postsLoading,
		postsLoadingMore
	]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "video-feed-scroll",
		children: [
			(pullDistance > 0 || refreshing) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `pull-refresh-indicator video-pull-refresh-indicator ${refreshing ? "is-refreshing" : pullDistance >= 76 ? "is-ready" : ""}`,
				style: {
					transform: `translate(-50%, ${Math.max(-38, pullDistance - 42)}px) scale(${pullDistance >= 76 ? 1.06 : 1})`,
					opacity: Math.min(1, pullDistance / 24),
					"--pull-progress": `${Math.min(100, pullDistance / 76 * 100)}%`
				},
				role: "status",
				"aria-label": t("loading"),
				children: refreshing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { style: { transform: `rotate(${Math.min(180, pullDistance * 2)}deg)` } })
			}),
			postsLoading && (!videos.length || refreshing) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoLoadingSkeleton, {}) : videos.length ? videos.map((post) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoSlide, { post }, post.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "video-feed-empty",
				children: t("empty")
			}),
			postsLoadingMore && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoLoadingSkeleton, {}),
			hasMorePosts && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: loadMoreRef,
				className: "video-feed-load-sentinel"
			})
		]
	});
}
var SplitComponent = Videos;
//#endregion
export { SplitComponent as component };
