import { motion, AnimatePresence } from "motion/react";
import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type TouchEvent,
} from "react";
import { Link } from "@tanstack/react-router";
import {
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  MoreHorizontal,
  MapPin,
  Globe2,
  Copy,
  Pencil,
  Trash2,
  Share2,
  LoaderCircle,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  X,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNews, type NewsComment, type Post as PostType } from "@/lib/news/store";
import { Avatar, IconButton, Sheet } from "./Primitives";
import { sfx } from "@/lib/sfx";
import { supabase } from "@/lib/news/supabase";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import "./video-preview.css";

const likeReactions = [
  { emoji: "👍", label: "Like" },
  { emoji: "❤️", label: "Love" },
  { emoji: "🥰", label: "Care" },
  { emoji: "😂", label: "Haha" },
  { emoji: "😮", label: "Wow" },
  { emoji: "😢", label: "Sad" },
  { emoji: "😡", label: "Angry" },
];

function formatCommentTime(createdAt?: string) {
  if (!createdAt) return "";
  const elapsed = Math.max(0, Date.now() - Date.parse(createdAt));
  if (!Number.isFinite(elapsed)) return "";
  const minutes = Math.floor(elapsed / 60000);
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

function formatPostAge(hours: number, locale: "fr" | "ar" | "en", justNow: string) {
  const ageHours = Math.max(0, Math.floor(hours));
  if (ageHours === 0) return justNow;

  const days = Math.floor(ageHours / 24);
  const months = Math.floor(days / 30);
  const years = Math.floor(months / 12);
  const unit: Intl.RelativeTimeFormatUnit =
    ageHours < 24 ? "hour" : days < 30 ? "day" : months < 12 ? "month" : "year";
  const value =
    unit === "hour"
      ? ageHours
      : unit === "day"
        ? days
        : unit === "month"
          ? months
          : years;
  return new Intl.RelativeTimeFormat(locale, { numeric: "always" }).format(-value, unit);
}

function formatFullDate(isoString: string, locale: "fr" | "ar" | "en"): string {
  try {
    const date = new Date(isoString);
    if (isNaN(date.getTime())) return "";
    const loc = locale === "ar" ? "ar-DZ" : locale === "fr" ? "fr-FR" : "en-GB";
    return date.toLocaleString(loc, {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "";
  }
}

function ReactionControl({
  children,
  onClick,
  onSelect,
  buttonClassName = "",
  wrapperClassName = "",
}: {
  children: ReactNode;
  onClick: () => void;
  onSelect: (emoji: string) => void;
  buttonClassName?: string;
  wrapperClassName?: string;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const timer = useRef<number | null>(null);
  const closeTimer = useRef<number | null>(null);
  const longPress = useRef(false);
  const suppressMainClick = useRef(false);
  const suppressPickerClick = useRef(false);
  const activeRef = useRef("");
  const clearTimer = () => {
    if (timer.current !== null) window.clearTimeout(timer.current);
    timer.current = null;
  };
  const clearCloseTimer = () => {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  useEffect(
    () => () => {
      clearTimer();
      clearCloseTimer();
    },
    [],
  );
  const setActiveReaction = (emoji: string) => {
    activeRef.current = emoji;
    setActive(emoji);
  };
  const selectReaction = (emoji: string) => {
    sfx("bloom");
    clearCloseTimer();
    onSelect(emoji);
    setOpen(false);
    setActiveReaction("");
  };
  return (
    <div
      className={`like-action-anchor reaction-control ${wrapperClassName}`}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") {
          clearCloseTimer();
          setOpen(true);
        }
      }}
      onPointerLeave={(event) => {
        clearTimer();
        if (event.pointerType === "mouse") {
          if (
            event.relatedTarget instanceof Node &&
            event.currentTarget.contains(event.relatedTarget)
          )
            return;
          clearCloseTimer();
          closeTimer.current = window.setTimeout(() => {
            setOpen(false);
            closeTimer.current = null;
          }, 700);
        }
      }}
      onPointerMove={(event) => {
        if (event.pointerType !== "touch" || !longPress.current) return;
        const target = document
          .elementFromPoint(event.clientX, event.clientY)
          ?.closest<HTMLElement>("[data-like-reaction]");
        setActiveReaction(target?.dataset.likeReaction ?? "");
      }}
      onPointerUp={(event) => {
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
      }}
      onPointerCancel={() => {
        clearTimer();
        clearCloseTimer();
        setOpen(false);
      }}
    >
      <Button
        variant="ghost"
        className={buttonClassName}
        onPointerDown={(event) => {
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
        }}
        onClick={() => {
          if (longPress.current || suppressMainClick.current) {
            longPress.current = false;
            suppressMainClick.current = false;
            return;
          }
          onClick();
        }}
        onContextMenu={(event) => {
          event.preventDefault();
          setOpen(true);
        }}
      >
        {children}
      </Button>
      {open && (
        <div className="like-reaction-picker" role="group" aria-label="Reactions">
          {likeReactions.map(({ emoji, label }) => (
            <button
              key={emoji}
              type="button"
              className={active === emoji ? "is-active" : ""}
              data-like-reaction={emoji}
              aria-label={label}
              title={label}
              onPointerEnter={() => setActiveReaction(emoji)}
              onClick={() => {
                if (suppressPickerClick.current) {
                  suppressPickerClick.current = false;
                  return;
                }
                selectReaction(emoji);
              }}
            >
              {emoji}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function countComments(comments: NewsComment[]): number {
  return comments.reduce((total, comment) => {
    const nested = comment.replies?.length ? countComments(comment.replies) : 0;
    return total + 1 + nested;
  }, 0);
}

function updateCommentTree(
  comments: NewsComment[],
  id: string,
  update: (comment: NewsComment) => NewsComment,
): NewsComment[] {
  return comments.map((comment) =>
    comment.id === id
      ? update(comment)
      : { ...comment, replies: updateCommentTree(comment.replies ?? [], id, update) },
  );
}

function appendComment(
  comments: NewsComment[],
  parentId: string | undefined,
  comment: NewsComment,
) {
  if (!parentId) return [...comments, comment];
  return updateCommentTree(comments, parentId, (parent) => ({
    ...parent,
    replies: [...(parent.replies ?? []), comment],
  }));
}

function removeComment(comments: NewsComment[], id: string): NewsComment[] {
  return comments
    .filter((comment) => comment.id !== id)
    .map((comment) => ({ ...comment, replies: removeComment(comment.replies ?? [], id) }));
}

function getNewsMediaPath(url: string) {
  const marker = "/storage/v1/object/public/news-media/";
  try {
    const pathname = new URL(url).pathname;
    const offset = pathname.indexOf(marker);
    return offset < 0 ? null : decodeURIComponent(pathname.slice(offset + marker.length));
  } catch {
    return null;
  }
}

let activeNewsVideo: HTMLVideoElement | null = null;

export function playNewsVideo(video: HTMLVideoElement) {
  if (activeNewsVideo && activeNewsVideo !== video) activeNewsVideo.pause();
  activeNewsVideo = video;
  return video.play().catch((error: unknown) => {
    if (activeNewsVideo === video) activeNewsVideo = null;
    throw error;
  });
}

export function pauseNewsVideo(video: HTMLVideoElement) {
  video.pause();
  if (activeNewsVideo === video) activeNewsVideo = null;
}

function FormattedPostText({
  text,
  expanded,
  onToggle,
  showMore,
  showLess,
}: {
  text: string;
  expanded: boolean;
  onToggle: (button: HTMLButtonElement) => void;
  showMore: string;
  showLess: string;
}) {
  const canExpand = text.length > 240 || text.split("\n").length > 4;
  return (
    <div className="post-text">
      <div dir="auto" className={`post-text-content ${canExpand && !expanded ? "is-collapsed" : ""}`}>
        {(() => {
          const lines = text.split("\n");
          const nodes: ReactNode[] = [];
          const formatInline = (value: string, keyPrefix: string) =>
            value.split(/(\*\*.+?\*\*|\*.+?\*)/g).map((part, partIndex) => {
              const key = `${keyPrefix}-${partIndex}`;
              if (part.startsWith("**") && part.endsWith("**")) {
                return <strong key={key}>{part.slice(2, -2)}</strong>;
              }
              if (part.startsWith("*") && part.endsWith("*")) {
                return <em key={key}>{part.slice(1, -1)}</em>;
              }
              return part;
            });

          for (let index = 0; index < lines.length; index += 1) {
            const line = lines[index];
            if (line.startsWith("- ")) {
              const items: string[] = [];
              while (index < lines.length && lines[index].startsWith("- ")) {
                items.push(lines[index].slice(2));
                index += 1;
              }
              index -= 1;
              nodes.push(
                <ul key={`list-${index}`}>
                  {items.map((item, itemIndex) => (
                    <li key={itemIndex}>{formatInline(item, `list-${index}-${itemIndex}`)}</li>
                  ))}
                </ul>,
              );
              continue;
            }

            const heading = line.startsWith("# ");
            const quote = line.startsWith("> ");
            const content = formatInline(
              heading ? line.slice(2) : quote ? line.slice(2) : line,
              `line-${index}`,
            );
            if (heading) nodes.push(<h3 key={index}>{content}</h3>);
            else if (quote) nodes.push(<blockquote key={index}>{content}</blockquote>);
            else nodes.push(<p key={index}>{content}</p>);
          }

          return nodes;
        })()}
      </div>
      {canExpand && (
        <button
          type="button"
          className="post-text-toggle"
          aria-expanded={expanded}
          onClick={(event) => onToggle(event.currentTarget)}
        >
          {expanded ? showLess : showMore}
        </button>
      )}
    </div>
  );
}

function PostVideo({
  src,
  fullscreenOpen,
  onOpenFullscreen,
}: {
  src: string;
  fullscreenOpen: boolean;
  onOpenFullscreen: (currentTime: number, muted: boolean) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [videoRatio, setVideoRatio] = useState(16 / 9);
  const portrait = videoRatio < 1;
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [playbackFeedback, setPlaybackFeedback] = useState<"play" | "pause" | null>(null);
  const feedbackTimer = useRef<number | null>(null);
  const scrollTimer = useRef<number | null>(null);
  const isVisible = useRef(false);
  const isScrolling = useRef(false);
  useEffect(() => {
    const video = videoRef.current;
    const frame = frameRef.current;
    if (!video || !frame) return;
    const playWhenReady = () => {
      if (isVisible.current && !isScrolling.current && !fullscreenOpen) {
        void playNewsVideo(video)
          .then(() => setPlaying(true))
          .catch(() => setPlaying(false));
      }
    };
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isVisible.current = entry.isIntersecting && entry.intersectionRatio >= 0.4;
        if (isVisible.current) playWhenReady();
        else {
          pauseNewsVideo(video);
          setPlaying(false);
        }
      },
      { threshold: [0, 0.4, 1] },
    );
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
    window.addEventListener("scroll", handleScroll, { capture: true, passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll, true);
      if (scrollTimer.current !== null) window.clearTimeout(scrollTimer.current);
      pauseNewsVideo(video);
    };
  }, [fullscreenOpen]);
  useEffect(
    () => () => {
      if (feedbackTimer.current !== null) window.clearTimeout(feedbackTimer.current);
    },
    [],
  );
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (fullscreenOpen) {
      pauseNewsVideo(video);
    } else if (isVisible.current && !isScrolling.current) {
      void playNewsVideo(video).catch(() => setPlaying(false));
    }
  }, [fullscreenOpen]);
  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    const action = video.paused ? "play" : "pause";
    setPlaybackFeedback(action);
    if (feedbackTimer.current !== null) window.clearTimeout(feedbackTimer.current);
    feedbackTimer.current = window.setTimeout(() => setPlaybackFeedback(null), 700);
    if (action === "play") void playNewsVideo(video).catch(() => setPlaying(false));
    else pauseNewsVideo(video);
  };
  return (
    <div
      ref={frameRef}
      className={`post-video-frame ${portrait ? "is-portrait" : "is-landscape"}`}
      style={{ "--video-ratio": videoRatio } as CSSProperties}
    >
      <video
        ref={videoRef}
        className="video-feed-media"
        src={src}
        playsInline
        muted={muted}
        loop
        preload="metadata"
        onClick={togglePlayback}
        onLoadedMetadata={(event) => {
          const { videoWidth, videoHeight } = event.currentTarget;
          if (videoWidth > 0 && videoHeight > 0) setVideoRatio(videoWidth / videoHeight);
        }}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      {playbackFeedback && (
        <span key={playbackFeedback} className="post-video-feedback" aria-hidden="true">
          {playbackFeedback === "play" ? (
            <Play fill="currentColor" />
          ) : (
            <Pause fill="currentColor" />
          )}
        </span>
      )}
      <div className="post-video-controls">
        <button
          type="button"
          aria-label={playing ? "Pause video" : "Play video"}
          onClick={() => {
            togglePlayback();
          }}
        >
          {playing ? (
            <Pause size={18} fill="currentColor" />
          ) : (
            <Play size={18} fill="currentColor" />
          )}
        </button>
        <button
          type="button"
          aria-label={muted ? "Unmute video" : "Mute video"}
          onClick={() => setMuted((value) => !value)}
        >
          {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
        <button
          type="button"
          aria-label="Fullscreen"
          onClick={() => {
            const video = videoRef.current;
            onOpenFullscreen(video?.currentTime ?? 0, video?.muted ?? muted);
          }}
        >
          <Maximize size={17} />
        </button>
      </div>
    </div>
  );
}
export function Post({ post, onTagSelect }: { post: PostType; onTagSelect?: (tag: string) => void }) {
  const { t, locale, notify, me, people, refresh, setPosts, setAuthPromptOpen } = useNews();
  const [comments, setComments] = useState(false);
  const [commentsScrolled, setCommentsScrolled] = useState(false);
  const [commentsDrag, setCommentsDrag] = useState(0);
  const commentsTouchStartY = useRef<number | null>(null);
  const [share, setShare] = useState(false);
  const [options, setOptions] = useState(false);
  const [editingPost, setEditingPost] = useState(false);
  const [editDraft, setEditDraft] = useState(post.text);
  const [savingEdit, setSavingEdit] = useState(false);
  const [postTextExpanded, setPostTextExpanded] = useState(false);
  const postRef = useRef<HTMLElement>(null);
  const postTextToggleTopRef = useRef<number | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const [videoViewer, setVideoViewer] = useState(false);
  const [viewerMuted, setViewerMuted] = useState(false);
  const [viewerStartTime, setViewerStartTime] = useState(0);
  const [viewerPlaybackFeedback, setViewerPlaybackFeedback] = useState<"play" | "pause" | null>(
    null,
  );
  const [viewerTransform, setViewerTransform] = useState({ scale: 1, x: 0, y: 0 });
  const [text, setText] = useState("");
  const [replyTo, setReplyTo] = useState<NewsComment | null>(null);
  const [expandedReplies, setExpandedReplies] = useState<Record<string, boolean>>({});
  const [liked, setLiked] = useState(post.liked ?? "");
  const [saved, setSaved] = useState(Boolean(post.saved));
  const pinchStart = useRef<{
    distance: number;
    centerX: number;
    centerY: number;
    scale: number;
    x: number;
    y: number;
  } | null>(null);
  const viewerVideoRef = useRef<HTMLVideoElement>(null);
  const viewerFeedbackTimer = useRef<number | null>(null);
  const person = post.person === me.id ? me : people.find((p) => p.id === post.person) || me;
  const images = post.images?.length ? post.images : post.image ? [post.image] : [];
  const requestAccount = () => {
    if (me.id) return true;
    setAuthPromptOpen(true);
    return false;
  };
  useEffect(() => {
    const video = viewerVideoRef.current;
    if (!video) return;
    if (!videoViewer) {
      pauseNewsVideo(video);
      return;
    }
    const startPlayback = () => {
      video.currentTime = viewerStartTime;
      void playNewsVideo(video).catch(() => undefined);
    };
    if (video.readyState >= HTMLMediaElement.HAVE_METADATA) startPlayback();
    else video.addEventListener("loadedmetadata", startPlayback, { once: true });
    return () => {
      video.removeEventListener("loadedmetadata", startPlayback);
      pauseNewsVideo(video);
    };
  }, [videoViewer, viewerStartTime]);
  useEffect(
    () => () => {
      if (viewerFeedbackTimer.current !== null) window.clearTimeout(viewerFeedbackTimer.current);
    },
    [],
  );
  useLayoutEffect(() => {
    const previousTop = postTextToggleTopRef.current;
    if (postTextExpanded || previousTop === null) return;
    const toggle = postRef.current?.querySelector<HTMLButtonElement>(".post-text-toggle");
    const scroller = postRef.current?.closest<HTMLElement>(".news-app");
    if (toggle && scroller) {
      scroller.scrollTop += toggle.getBoundingClientRect().top - previousTop;
    }
    postTextToggleTopRef.current = null;
  }, [postTextExpanded]);
  useEffect(() => {
    if (viewerIndex === null) return;
    const navigate = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        setViewerTransform({ scale: 1, x: 0, y: 0 });
        setViewerIndex((index) => (index === null ? 0 : (index + 1) % images.length));
      }
      if (event.key === "ArrowLeft") {
        setViewerTransform({ scale: 1, x: 0, y: 0 });
        setViewerIndex((index) =>
          index === null ? 0 : (index - 1 + images.length) % images.length,
        );
      }
    };
    window.addEventListener("keydown", navigate);
    return () => window.removeEventListener("keydown", navigate);
  }, [viewerIndex, images.length]);
  useEffect(() => {
    setLiked(post.liked ?? "");
    setSaved(Boolean(post.saved));
  }, [post.liked, post.saved]);
  const toggleReaction = async (emoji = "❤️", removeExisting = Boolean(liked)) => {
    if (!requestAccount() || !supabase) return;
    const previous = liked;
    const next = liked && removeExisting ? "" : emoji;
    const likeDelta = Number(Boolean(next)) - Number(Boolean(previous));
    setLiked(next);
    setPosts((items) =>
      items.map((item) => {
        if (item.id !== post.id) return item;
        const updatedPost = { ...item, likes: Math.max(0, item.likes + likeDelta) };
        if (next) updatedPost.liked = next;
        else delete updatedPost.liked;
        return updatedPost;
      }),
    );
    const request =
      liked && removeExisting
        ? supabase.from("news_reactions").delete().eq("post_id", post.id).eq("user_id", me.id)
        : supabase.from("news_reactions").upsert({ post_id: post.id, user_id: me.id, emoji });
    const { error } = await request;
    if (error) {
      setLiked(previous);
      setPosts((items) =>
        items.map((item) => {
          if (item.id !== post.id) return item;
          const updatedPost = { ...item, likes: Math.max(0, item.likes - likeDelta) };
          if (previous) updatedPost.liked = previous;
          else delete updatedPost.liked;
          return updatedPost;
        }),
      );
      notify(error.message);
    } else void refresh();
  };
  const toggleSave = async () => {
    if (!requestAccount() || !supabase) return;
    const previous = saved;
    setSaved(!previous);
    const request = previous
      ? supabase.from("news_saves").delete().eq("post_id", post.id).eq("user_id", me.id)
      : supabase.from("news_saves").insert({ post_id: post.id, user_id: me.id });
    const { error } = await request;
    if (error) {
      setSaved(previous);
      notify(error.message);
    } else void refresh();
  };
  const toggleCommentReaction = async (comment: NewsComment, emoji = "👍") => {
    if (!requestAccount() || !supabase || !comment.id) return;
    const previous = comment.reactions ?? [];
    const current = previous.find((reaction) => reaction.userId === me.id);
    const remove = current?.emoji === emoji;
    const next = remove
      ? previous.filter((reaction) => reaction.userId !== me.id)
      : [...previous.filter((reaction) => reaction.userId !== me.id), { userId: me.id, emoji }];
    const updatePost = (reactions: typeof next) =>
      setPosts((items) =>
        items.map((item) =>
          item.id === post.id
            ? {
                ...item,
                comments: updateCommentTree(item.comments, comment.id!, (currentComment) => ({
                  ...currentComment,
                  reactions,
                })),
              }
            : item,
        ),
      );
    updatePost(next);
    const request = remove
      ? supabase
          .from("news_comment_reactions")
          .delete()
          .eq("comment_id", comment.id)
          .eq("user_id", me.id)
      : supabase
          .from("news_comment_reactions")
          .upsert({ comment_id: comment.id, user_id: me.id, emoji });
    const { error } = await request;
    if (error) {
      updatePost(previous);
      notify(error.message);
    } else void refresh();
  };
  const addComment = async () => {
    if (!requestAccount() || !supabase || !text.trim()) return;
    const body = text.trim();
    const parentId = replyTo?.id;
    const optimisticComment: NewsComment = {
      id: `optimistic-${Date.now()}`,
      authorId: me.id,
      createdAt: new Date().toISOString(),
      name: me.name,
      text: body,
      ...(me.photo ? { photo: me.photo } : {}),
      reactions: [],
      replies: [],
    };
    setText("");
    if (parentId) setExpandedReplies((current) => ({ ...current, [parentId]: true }));
    setReplyTo(null);
    setPosts((items) =>
      items.map((item) =>
        item.id === post.id
          ? { ...item, comments: appendComment(item.comments, parentId, optimisticComment) }
          : item,
      ),
    );
    sfx("success");
    const { error } = await supabase
      .from("news_comments")
      .insert({ post_id: post.id, author_id: me.id, body, parent_comment_id: parentId ?? null });
    if (error) {
      setPosts((items) =>
        items.map((item) =>
          item.id === post.id
            ? {
                ...item,
                comments: removeComment(item.comments, optimisticComment.id!),
              }
            : item,
        ),
      );
      notify(error.message);
    } else void refresh();
  };
  const closeMediaViewer = () => {
    setViewerIndex(null);
    setVideoViewer(false);
    setViewerPlaybackFeedback(null);
    setViewerTransform({ scale: 1, x: 0, y: 0 });
    pinchStart.current = null;
  };
  const openComments = () => {
    if (requestAccount()) setComments(true);
  };
  const openShare = () => {
    if (requestAccount()) setShare(true);
  };
  const toggleViewerPlayback = (video: HTMLVideoElement) => {
    const action = video.paused ? "play" : "pause";
    setViewerPlaybackFeedback(action);
    if (viewerFeedbackTimer.current !== null) window.clearTimeout(viewerFeedbackTimer.current);
    viewerFeedbackTimer.current = window.setTimeout(() => setViewerPlaybackFeedback(null), 700);
    if (action === "play") void playNewsVideo(video).catch(() => undefined);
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
  const startViewerPinch = (event: TouchEvent<HTMLImageElement>) => {
    const firstTouch = event.touches.item(0);
    const secondTouch = event.touches.item(1);
    if (!firstTouch || !secondTouch) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pinchStart.current = {
      distance: Math.hypot(
        secondTouch.clientX - firstTouch.clientX,
        secondTouch.clientY - firstTouch.clientY,
      ),
      centerX: (firstTouch.clientX + secondTouch.clientX) / 2 - bounds.left,
      centerY: (firstTouch.clientY + secondTouch.clientY) / 2 - bounds.top,
      ...viewerTransform,
    };
  };
  const moveViewerPinch = (event: TouchEvent<HTMLImageElement>) => {
    const start = pinchStart.current;
    const firstTouch = event.touches.item(0);
    const secondTouch = event.touches.item(1);
    if (!start || !firstTouch || !secondTouch) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const distance = Math.hypot(
      secondTouch.clientX - firstTouch.clientX,
      secondTouch.clientY - firstTouch.clientY,
    );
    const centerX = (firstTouch.clientX + secondTouch.clientX) / 2 - bounds.left;
    const centerY = (firstTouch.clientY + secondTouch.clientY) / 2 - bounds.top;
    const scale = Math.min(4, Math.max(1, start.scale * (distance / start.distance)));
    const nextX =
      centerX -
      bounds.width / 2 -
      ((start.centerX - bounds.width / 2 - start.x) / start.scale) * scale;
    const nextY =
      centerY -
      bounds.height / 2 -
      ((start.centerY - bounds.height / 2 - start.y) / start.scale) * scale;
    const maxX = (bounds.width * (scale - 1)) / 2;
    const maxY = (bounds.height * (scale - 1)) / 2;
    setViewerTransform({
      scale,
      x: Math.max(-maxX, Math.min(maxX, nextX)),
      y: Math.max(-maxY, Math.min(maxY, nextY)),
    });
  };
  const endViewerPinch = (event: TouchEvent<HTMLImageElement>) => {
    if (event.touches.length < 2) pinchStart.current = null;
  };
  const renderViewerActions = (className: string) => (
    <div className={className}>
      <ReactionControl
        buttonClassName={liked ? "is-liked" : ""}
        onClick={() => {
          sfx("confirm");
          void toggleReaction();
        }}
        onSelect={(emoji) => void toggleReaction(emoji, false)}
      >
        {liked ? <span className="selected-reaction">{liked}</span> : <Heart />}
        <strong>{post.likes.toLocaleString()}</strong>
        <span>{t("like")}</span>
      </ReactionControl>
      <button type="button" aria-label={t("comment")} onClick={openViewerComments}>
        <MessageCircle />
        <strong>{countComments(post.comments).toLocaleString()}</strong>
        <span>{t("comment")}</span>
      </button>
      <button type="button" aria-label={t("share")} onClick={openViewerShare}>
        <Send />
        <span>{t("share")}</span>
      </button>
      {className === "video-viewer-actions" && (
        <button
          type="button"
          aria-label={saved ? t("saved") : t("save")}
          onClick={() => {
            sfx("tick");
            void toggleSave();
          }}
        >
          <Bookmark fill={saved ? "currentColor" : "none"} />
          <span>{saved ? t("saved") : t("save")}</span>
        </button>
      )}
    </div>
  );
  const renderViewerCaption = (className: string) => (
    <div className={className}>
      <Avatar index={person.avatar} size="sm" src={person.photo ?? null} name={person.name} />
      <span>
        <strong>{person.name}</strong>
        <small>{post.text.split("\n")[0]}</small>
      </span>
    </div>
  );
  const renderComment = (
    comment: NewsComment,
    index: number,
    root: NewsComment = comment,
    isReply = false,
  ): ReactNode => {
    const reactions = comment.reactions ?? [];
    const selected = reactions.find((reaction) => reaction.userId === me.id);
    const commentTime = formatCommentTime(comment.createdAt);
    const replies = comment.replies ?? [];
    const hasReplies = replies.length > 0;
    const expanded = Boolean(comment.id && expandedReplies[comment.id]);
    const commentPerson =
      comment.authorId === me.id
        ? me
        : people.find((candidate) => candidate.id === comment.authorId);
    const commentPhoto = comment.photo ?? commentPerson?.photo;
    return (
      <div
        key={comment.id ?? `${comment.name}-${index}`}
        className={`comment-thread ${isReply ? "is-reply" : ""}`}
      >
        <div className="comment-row">
          <Avatar
            index={index % 4}
            size="sm"
            name={comment.name}
            src={commentPhoto ?? null}
            fallback="initial"
          />
          <div className="comment-content">
            <div className="comment-bubble">
              <div className="comment-header">
                <strong>{comment.name}</strong>
                {commentTime && <time dateTime={comment.createdAt}>{commentTime}</time>}
              </div>
              <p>{comment.text}</p>
            </div>
            <div className="comment-actions">
              <button
                type="button"
                className="comment-text-action"
                onClick={() => {
                  setReplyTo(root);
                  if (root.id) setExpandedReplies((current) => ({ ...current, [root.id!]: true }));
                }}
              >
                {t("reply")}
              </button>
              <ReactionControl
                wrapperClassName="comment-reaction-control"
                buttonClassName={selected ? "is-liked" : ""}
                onClick={() => void toggleCommentReaction(comment, selected?.emoji ?? "👍")}
                onSelect={(emoji) => void toggleCommentReaction(comment, emoji)}
              >
                {selected ? <span className="selected-reaction">{selected.emoji}</span> : <Heart />}
                {reactions.length > 0 && <strong>{reactions.length}</strong>}
              </ReactionControl>
              {hasReplies && comment.id && (
                <button
                  type="button"
                  className="comment-text-action comment-replies-toggle"
                  aria-expanded={expanded}
                  onClick={() =>
                    setExpandedReplies((current) => ({ ...current, [comment.id!]: !expanded }))
                  }
                >
                  <ChevronDown size={15} className={expanded ? "is-expanded" : ""} />
                  {expanded
                    ? t("hideReplies")
                    : t("viewReplies").replace("{count}", String(replies.length))}
                </button>
              )}
            </div>
          </div>
        </div>
        {expanded && hasReplies && (
          <div className="comment-replies">
            {replies.map((reply, replyIndex) => renderComment(reply, replyIndex, comment, true))}
          </div>
        )}
      </div>
    );
  };
  return (
    <article ref={postRef} className="news-post">
      <div className="post-header">
        <Link to="/people/$id" params={{ id: person.id }} className="flex items-center gap-3">
          <Avatar index={person.avatar} src={person.photo ?? null} name={person.name} />
          <span>
            <strong>{person.name}</strong>
            <small>
              {post.shared ? "↗ " : ""}
              {formatPostAge(post.created, locale, t("justNow"))}
              {post.publishedAt ? (
                <>
                  {" · "}
                  <time dateTime={post.publishedAt} className="post-full-date">
                    {formatFullDate(post.publishedAt, locale)}
                  </time>
                </>
              ) : null}
              {" "}· <Globe2 size={11} />
            </small>
            {post.updatedAt ? (
              <span className="post-updated-badge">
                {t("updatedAt")}: {formatFullDate(post.updatedAt, locale)}
              </span>
            ) : null}
            {(post.sourceName || post.sourceUrl) ? (
              <span className="post-source-line">
                {t("publishedBy")}:{" "}
                {post.sourceUrl ? (
                  <a href={post.sourceUrl} target="_blank" rel="noopener noreferrer">
                    {post.sourceName || post.sourceUrl}
                  </a>
                ) : (
                  <span>{post.sourceName}</span>
                )}
              </span>
            ) : null}
          </span>
        </Link>
        <IconButton
          label={t("more")}
          onClick={() => (requestAccount() ? setOptions(true) : undefined)}
        >
          <MoreHorizontal />
        </IconButton>
      </div>
      {post.text && (
        <FormattedPostText
          text={post.text}
          expanded={postTextExpanded}
          onToggle={(button) => {
            if (!postTextExpanded) {
              postTextToggleTopRef.current = button.getBoundingClientRect().top;
            }
            setPostTextExpanded((expanded) => !expanded);
          }}
          showMore={t("showPostText")}
          showLess={t("hidePostText")}
        />
      )}
      {!!post.tags?.length && (
        <div className="post-tags" aria-label="Post tags">
          {post.tags.map((tag) => (
            onTagSelect ? (
              <button
                key={tag}
                type="button"
                aria-label={`#${tag}`}
                onClick={() => onTagSelect(tag)}
              >
                #{tag}
              </button>
            ) : (
              <span key={tag}>#{tag}</span>
            )
          ))}
        </div>
      )}
      {images.length > 0 && (
        <div className={`post-photo-grid photo-count-${Math.min(images.length, 4)}`}>
          {images.slice(0, 4).map((image, index) => (
            <button
              type="button"
              className="post-photo-tile"
              key={`${image}-${index}`}
              onClick={() => {
                setViewerTransform({ scale: 1, x: 0, y: 0 });
                setViewerIndex(index);
              }}
            >
              <img src={image} alt={post.text.split("\n")[0]} loading="lazy" />
              {index === 3 && images.length > 4 && (
                <span className="post-photo-count">+{images.length - 4}</span>
              )}
            </button>
          ))}
        </div>
      )}
      {post.video && (
        <PostVideo
          src={post.video}
          fullscreenOpen={videoViewer}
          onOpenFullscreen={(currentTime, muted) => {
            setViewerStartTime(currentTime);
            setViewerMuted(muted);
            setVideoViewer(true);
          }}
        />
      )}
      {post.location && (
        <Link
          to="/map"
          className="post-location"
          aria-label={`${t("map")}: ${post.location}`}
        >
          <span className="post-location-map" aria-hidden="true">
            <MapPin size={19} />
          </span>
          <span className="post-location-copy">
            <span>{t("map")}</span>
            <strong>{post.location}</strong>
          </span>
          <ChevronRight className="post-location-chevron" size={18} aria-hidden="true" />
        </Link>
      )}
      {(post.likes > 0 || countComments(post.comments) > 0) && (
        <div className="post-stats">
          {post.likes > 0 && (
            <span>
              <span className="post-reaction-summary" aria-hidden="true">
                {(post.reactionSummary?.length ? post.reactionSummary : ["❤️"]).map((emoji, index) => (
                  <span key={`${emoji}-${index}`}>{emoji}</span>
                ))}
              </span>{" "}
              {post.likes.toLocaleString()}
            </span>
          )}
          {countComments(post.comments) > 0 && (
            <Button variant="ghost" size="sm" onClick={openComments}>
              {countComments(post.comments)} {t("comments")}
            </Button>
          )}
        </div>
      )}
            {(post.sourceName || post.sourceUrl) ? (
        <div className="post-source-footer" style={{ padding: "0.25rem 1rem 0.5rem", fontSize: "0.75rem", color: "var(--muted-foreground)" }}>
          <span>{t("publishedBy")}: </span>
          {post.sourceUrl ? (
            <a href={post.sourceUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--primary)", textDecoration: "underline" }}>
              {post.sourceName || post.sourceUrl}
            </a>
          ) : (
            <span>{post.sourceName}</span>
          )}
        </div>
      ) : null}
      <div className="post-actions">
        <ReactionControl
          buttonClassName={liked ? "is-liked" : ""}
          onClick={() => {
            sfx("confirm");
            void toggleReaction();
          }}
          onSelect={(emoji) => void toggleReaction(emoji, false)}
        >
          <motion.span
            key={post.liked || "none"}
            className="like-motion"
            initial={{ scale: 0.6 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 450, damping: 12 }}
          >
            {liked ? <span className="selected-reaction">{liked}</span> : <Heart />}
            <AnimatePresence>
              {liked && (
                <motion.span
                  className="reaction-sparkles"
                  initial={{ opacity: 1, scale: 0.3 }}
                  animate={{ opacity: 0, scale: 2, y: -15 }}
                  transition={{ duration: 0.8 }}
                >
                  ✦ · ✧
                </motion.span>
              )}
            </AnimatePresence>
          </motion.span>
          <span>{t("like")}</span>
        </ReactionControl>
        <Button variant="ghost" onClick={openComments}>
          <MessageCircle />
          <span>{t("comment")}</span>
        </Button>
        <Button variant="ghost" onClick={openShare}>
          <Send />
          <span>{t("share")}</span>
        </Button>
        <IconButton
          label={t("save")}
          className={saved ? "is-saved" : ""}
          onClick={() => {
            sfx("tick");
            void toggleSave();
          }}
        >
          <Bookmark fill={saved ? "currentColor" : "none"} />
        </IconButton>
      </div>
      <Sheet
        open={comments}
        onClose={() => {
          setComments(false);
          setCommentsScrolled(false);
        }}
        title={t("comments")}
        variant="page"
        className={`${commentsScrolled ? "comments-scrolled" : ""} ${commentsDrag > 0 ? "comments-dragging" : ""}`}
        style={{ "--comments-drag-y": `${commentsDrag}px` } as CSSProperties}
        footer={
          <div className="comments-footer">
            {replyTo && (
              <div className="replying-to">
                <span>
                  {t("reply")} <strong>{replyTo.name}</strong>
                </span>
                <button type="button" aria-label={t("close")} onClick={() => setReplyTo(null)}>
                  <X size={16} />
                </button>
              </div>
            )}
            <form
              className="comments-composer"
              onSubmit={(e) => {
                e.preventDefault();
                if (!text.trim()) return;
                void addComment();
              }}
            >
              <input
                className="news-input min-w-0"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={t(replyTo ? "replyplaceholder" : "commentplaceholder")}
              />
              <IconButton label={t("send")} type="submit">
                <Send />
              </IconButton>
            </form>
          </div>
        }
      >
        <div
          className="comments-list"
          onScroll={(event) => setCommentsScrolled(event.currentTarget.scrollTop > 4)}
          onTouchStart={(event: TouchEvent<HTMLDivElement>) => {
            const touch = event.touches[0];
            commentsTouchStartY.current =
              touch && event.currentTarget.scrollTop <= 0 ? touch.clientY : null;
          }}
          onTouchMove={(event: TouchEvent<HTMLDivElement>) => {
            const touch = event.touches[0];
            if (!touch || commentsTouchStartY.current === null) return;
            setCommentsDrag(Math.max(0, Math.min(touch.clientY - commentsTouchStartY.current, 220)));
          }}
          onTouchEnd={(event: TouchEvent<HTMLDivElement>) => {
            const startY = commentsTouchStartY.current;
            const touch = event.changedTouches[0];
            commentsTouchStartY.current = null;
            if (startY !== null && touch && event.currentTarget.scrollTop <= 0 && touch.clientY - startY > 110) {
              setComments(false);
              setCommentsScrolled(false);
            }
            setCommentsDrag(0);
          }}
          onTouchCancel={() => {
            commentsTouchStartY.current = null;
            setCommentsDrag(0);
          }}
                >
          {(post.sourceName || post.sourceUrl || post.publishedAt) && (
            <div
              className="post-detail-source"
              style={{
                padding: "0.75rem 1rem",
                margin: "0 0.5rem 0.75rem",
                borderRadius: "12px",
                border: "1px solid var(--news-line, #e5e7eb)",
                background: "var(--card, #fafafa)",
                fontSize: "0.8rem",
              }}
            >
              <div style={{ fontWeight: 600, color: "var(--foreground)" }}>
                {person.name}
              </div>
              {post.publishedAt && (
                <div style={{ color: "var(--muted-foreground)", fontSize: "0.75rem", marginTop: 2 }}>
                  {t("publishedOn")}: {formatFullDate(post.publishedAt, locale)}
                </div>
              )}
              {(post.sourceName || post.sourceUrl) && (
                <div style={{ color: "var(--muted-foreground)", fontSize: "0.75rem", marginTop: 2 }}>
                  {t("publishedBy")}:{" "}
                  {post.sourceUrl ? (
                    <a href={post.sourceUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--primary)", textDecoration: "underline" }}>
                      {post.sourceName || post.sourceUrl}
                    </a>
                  ) : (
                    <span>{post.sourceName}</span>
                  )}
                </div>
              )}
            </div>
          )}
          {post.comments.map((comment, index) => renderComment(comment, index))}
          {!post.comments.length && (
            <p className="text-muted-foreground py-8 text-center">{t("empty")}</p>
          )}
        </div>
      </Sheet>
      <Sheet open={share} onClose={() => setShare(false)} title={t("share")}>
        <Button
          variant="secondary"
          onClick={async () => {
            const url = `${window.location.origin}/?post=${post.id}`;
            try {
              if (navigator.share) await navigator.share({ url, text: post.text });
              else await navigator.clipboard.writeText(url);
              notify(t("shared"));
              setShare(false);
            } catch (error) {
              if (error instanceof Error && error.name !== "AbortError") notify(error.message);
            }
          }}
        >
          <Share2 />
          {t("profile")}
        </Button>
        <Button
          variant="outline"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(`${window.location.origin}/?post=${post.id}`);
              notify(t("copied"));
              setShare(false);
            } catch {
              notify("Copie indisponible");
            }
          }}
        >
          <Copy />
          {t("copied")}
        </Button>
      </Sheet>
      <Sheet open={options} onClose={() => setOptions(false)} title={t("more")}>
        <Button
          variant="secondary"
          onClick={() => {
            void toggleSave();
            setOptions(false);
          }}
        >
          <Bookmark />
          {t("save")}
        </Button>
        {post.person === me.id && (
          <>
          {!post.image && !post.video && post.text.trim() && (
            <Button
              variant="secondary"
              onClick={() => {
                setEditDraft(post.text);
                setOptions(false);
                setEditingPost(true);
              }}
            >
              <Pencil />
              {t("editPost")}
            </Button>
          )}
          <Button
            variant="destructive"
            disabled={deleting}
            onClick={async () => {
              if (!supabase || deleting) return;
              setDeleting(true);
              sfx("delete");
              const mediaPaths = [
                ...new Set(
                  [...images, ...(post.video ? [post.video] : [])]
                    .map(getNewsMediaPath)
                    .filter((path): path is string => Boolean(path)),
                ),
              ];
              const { error } = await supabase.from("news_posts").delete().eq("id", post.id);
              if (error) {
                notify(error.message);
                setDeleting(false);
                return;
              }
              setPosts((items) => items.filter((item) => item.id !== post.id));
              setOptions(false);
              setDeleting(false);
              if (mediaPaths.length) {
                void supabase.storage
                  .from("news-media")
                  .remove(mediaPaths)
                  .then(({ error: mediaError }) => {
                    if (mediaError) notify(mediaError.message);
                  })
                  .catch((mediaError: unknown) => {
                    notify(mediaError instanceof Error ? mediaError.message : String(mediaError));
                  });
              }
            }}
          >
            {deleting ? <LoaderCircle className="animate-spin" /> : <Trash2 />}
            {t("delete")}
          </Button>
          </>
        )}
      </Sheet>
      <Sheet
        open={editingPost}
        onClose={() => setEditingPost(false)}
        title={t("editPost")}
        footer={
          <Button
            className="w-full rounded-full"
            disabled={savingEdit || !editDraft.trim()}
            onClick={async () => {
              if (!supabase || savingEdit) return;
              const body = editDraft.trim();
              if (!body) return;
              setSavingEdit(true);
              const { error } = await supabase
                .from("news_posts")
                .update({ body })
                .eq("id", post.id)
                .eq("author_id", me.id);
              if (error) {
                notify(error.message);
                setSavingEdit(false);
                return;
              }
              setPosts((items) =>
                items.map((item) => (item.id === post.id ? { ...item, text: body } : item)),
              );
              setEditingPost(false);
              setSavingEdit(false);
              notify(t("postUpdated"));
              void refresh();
              sfx("success");
            }}
          >
            {savingEdit && <LoaderCircle className="animate-spin" size={17} />}
            {t("saveChanges")}
          </Button>
        }
      >
        <textarea
          className="news-input min-h-32 resize-y"
          aria-label={t("editPost")}
          placeholder={t("postplaceholder")}
          rows={5}
          value={editDraft}
          onChange={(event) => setEditDraft(event.target.value)}
        />
      </Sheet>
      <Dialog
        open={viewerIndex !== null || videoViewer}
        onOpenChange={(open) => {
          if (!open) closeMediaViewer();
        }}
      >
        <DialogContent
          className={`photo-viewer ${videoViewer ? "video-viewer" : ""}`}
          aria-describedby={undefined}
        >
          <DialogTitle className="sr-only">
            {videoViewer
              ? "Video preview"
              : `Photo ${viewerIndex === null ? "" : viewerIndex + 1} of ${images.length}`}
          </DialogTitle>
          {videoViewer && post.video && (
            <video
              ref={viewerVideoRef}
              className="immersive-video"
              src={post.video}
              muted={viewerMuted}
              loop
              playsInline
              autoPlay
              aria-label={post.text.split("\n")[0]}
              onLoadedMetadata={(event) => {
                const video = event.currentTarget;
                video.currentTime = viewerStartTime;
                void playNewsVideo(video).catch(() => undefined);
              }}
              onClick={(event) => {
                toggleViewerPlayback(event.currentTarget);
              }}
            />
          )}
          {videoViewer && viewerPlaybackFeedback && (
            <span key={viewerPlaybackFeedback} className="post-video-feedback" aria-hidden="true">
              {viewerPlaybackFeedback === "play" ? (
                <Play fill="currentColor" />
              ) : (
                <Pause fill="currentColor" />
              )}
            </span>
          )}
          <div className="photo-viewer-top">
            <button
              className="photo-viewer-close"
              type="button"
              aria-label="Close media viewer"
              onClick={closeMediaViewer}
            >
              <X size={24} />
            </button>
            <strong>
              {videoViewer
                ? ""
                : `${viewerIndex === null ? "" : viewerIndex + 1} of ${images.length}`}
            </strong>
            {videoViewer ? (
              <button
                className="photo-viewer-close"
                type="button"
                aria-label={viewerMuted ? "Unmute video" : "Mute video"}
                onClick={() => setViewerMuted((muted) => !muted)}
              >
                {viewerMuted ? <VolumeX size={21} /> : <Volume2 size={21} />}
              </button>
            ) : (
              <span />
            )}
          </div>
          {viewerIndex !== null && images[viewerIndex] && (
            <img
              className="photo-viewer-image"
              src={images[viewerIndex]}
              alt={post.text.split("\n")[0]}
              style={{
                transform: `translate3d(${viewerTransform.x}px, ${viewerTransform.y}px, 0) scale(${viewerTransform.scale})`,
              }}
              onTouchStart={startViewerPinch}
              onTouchMove={moveViewerPinch}
              onTouchEnd={endViewerPinch}
              onTouchCancel={endViewerPinch}
            />
          )}
          {videoViewer && renderViewerActions("video-viewer-actions")}
          {!videoViewer && images.length > 1 && (
            <>
              <button
                className="photo-viewer-prev"
                type="button"
                aria-label="Previous photo"
                onClick={() => {
                  setViewerTransform({ scale: 1, x: 0, y: 0 });
                  setViewerIndex((index) =>
                    index === null ? 0 : (index - 1 + images.length) % images.length,
                  );
                }}
              >
                <ChevronLeft />
              </button>
              <button
                className="photo-viewer-next"
                type="button"
                aria-label="Next photo"
                onClick={() => {
                  setViewerTransform({ scale: 1, x: 0, y: 0 });
                  setViewerIndex((index) => (index === null ? 0 : (index + 1) % images.length));
                }}
              >
                <ChevronRight />
              </button>
            </>
          )}
          {!videoViewer && renderViewerActions("photo-viewer-actions")}
          {renderViewerCaption(`photo-viewer-caption ${videoViewer ? "video-viewer-caption" : ""}`)}
        </DialogContent>
      </Dialog>
    </article>
  );
}
