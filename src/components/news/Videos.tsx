import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowDown,
  Bookmark,
  Heart,
  LoaderCircle,
  MessageCircle,
  Pause,
  Play,
  Send,
  Share2,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, IconButton, Sheet } from "@/components/news/Primitives";
import { useNews, type Post as PostType } from "@/lib/news/store";
import { pauseNewsVideo, playNewsVideo } from "./Post";
import { sfx } from "@/lib/sfx";
import { usePullToRefresh } from "./use-pull-to-refresh";
import "./video-preview.css";

function VideoLoadingSkeleton() {
  return (
    <div className="video-feed-skeleton" role="status" aria-label="Loading videos">
      <div className="video-feed-skeleton__media shimmer" />
      <span className="video-feed-skeleton__line" />
      <span className="video-feed-skeleton__line short" />
    </div>
  );
}

function VideoSlide({ post }: { post: PostType }) {
  const { t, me, people, setPosts, notify, setAuthPromptOpen } = useNews();
  const slideRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const feedbackTimer = useRef<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [saved, setSaved] = useState(Boolean(post.saved));
  const [liked, setLiked] = useState(post.liked ?? "");
  const [playbackFeedback, setPlaybackFeedback] = useState<"play" | "pause" | null>(null);
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [commentDraft, setCommentDraft] = useState("");
  const person = post.person === me.id ? me : people.find((item) => item.id === post.person) || me;
  const requestAccount = () => {
    if (me.id) return true;
    setAuthPromptOpen(true);
    return false;
  };

  useEffect(() => setSaved(Boolean(post.saved)), [post.saved]);
  useEffect(() => setLiked(post.liked ?? ""), [post.liked]);
  useEffect(
    () => () => {
      if (feedbackTimer.current !== null) window.clearTimeout(feedbackTimer.current);
    },
    [],
  );

  useEffect(() => {
    const slide = slideRef.current;
    const video = videoRef.current;
    if (!slide || !video) return;
    video.muted = muted;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting && entry.intersectionRatio >= 0.65) {
          void playNewsVideo(video)
            .then(() => setPlaying(true))
            .catch(() => setPlaying(false));
        } else {
          pauseNewsVideo(video);
          setPlaying(false);
        }
      },
      { threshold: [0, 0.65, 1] },
    );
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
    setPosts((items) =>
      items.map((item) => (item.id === post.id ? { ...item, saved: next } : item)),
    );
  };

  const toggleLike = () => {
    if (!requestAccount()) return;
    const next = liked ? "" : "❤️";
    const delta = Number(Boolean(next)) - Number(Boolean(liked));
    setLiked(next);
    setPosts((items) =>
      items.map((item) =>
        item.id === post.id
          ? { ...item, liked: next, likes: Math.max(0, item.likes + delta) }
          : item,
      ),
    );
    sfx("confirm");
  };

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    const action = video.paused ? "play" : "pause";
    setPlaybackFeedback(action);
    if (feedbackTimer.current !== null) window.clearTimeout(feedbackTimer.current);
    feedbackTimer.current = window.setTimeout(() => setPlaybackFeedback(null), 700);
    if (video.paused) {
      void playNewsVideo(video)
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    } else {
      pauseNewsVideo(video);
      setPlaying(false);
    }
  };

  const addComment = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const body = commentDraft.trim();
    if (!body) return;
    const comment = {
      name: me.name,
      text: body,
      ...(me.photo ? { photo: me.photo } : {}),
      reactions: [],
      replies: [],
    };
    setPosts((items) =>
      items.map((item) =>
        item.id === post.id ? { ...item, comments: [...item.comments, comment] } : item,
      ),
    );
    setCommentDraft("");
    sfx("success");
  };

  return (
    <section className="video-feed-slide" ref={slideRef} aria-label={post.text || t("videos")}>
      <video
        ref={videoRef}
        className="video-feed-media"
        src={post.video ?? undefined}
        muted={muted}
        loop
        playsInline
        preload="metadata"
        aria-label={post.text.split("\n")[0]}
        onClick={togglePlayback}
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
      {!playing && (
        <button
          className="video-feed-play"
          type="button"
          aria-label="Play video"
          onClick={togglePlayback}
        >
          <Play fill="currentColor" />
        </button>
      )}
      <div className="video-feed-top">
        <Link to="/" className="video-feed-icon" aria-label={t("back")}>
          <X />
        </Link>
        <button
          className="video-feed-icon"
          type="button"
          aria-label={muted ? "Turn sound on" : "Turn sound off"}
          onClick={() => setMuted((value) => !value)}
        >
          {muted ? <VolumeX /> : <Volume2 />}
        </button>
      </div>
      <div className="video-viewer-actions">
        <button
          type="button"
          aria-label={t("like")}
          className={liked ? "is-liked" : ""}
          onClick={toggleLike}
        >
          {liked ? <span className="selected-reaction">{liked}</span> : <Heart />}
          <strong>{post.likes.toLocaleString()}</strong>
          <span>{t("like")}</span>
        </button>
        <button
          type="button"
          aria-label={t("comment")}
          onClick={() => (requestAccount() ? setCommentsOpen(true) : undefined)}
        >
          <MessageCircle />
          <strong>{post.comments.length.toLocaleString()}</strong>
          <span>{t("comment")}</span>
        </button>
        <button
          type="button"
          aria-label={t("share")}
          onClick={() => (requestAccount() ? setShareOpen(true) : undefined)}
        >
          <Send />
          <span>{t("share")}</span>
        </button>
        <button
          type="button"
          aria-label={saved ? t("saved") : t("save")}
          className={saved ? "is-saved" : ""}
          onClick={() => {
            sfx("tick");
            void toggleSave();
          }}
        >
          <Bookmark fill={saved ? "currentColor" : "none"} />
          <span>{saved ? t("saved") : t("save")}</span>
        </button>
      </div>
      <div className="photo-viewer-caption video-viewer-caption">
        <Avatar index={person.avatar} size="sm" src={person.photo ?? null} name={person.name} />
        <span>
          <strong>{person.name}</strong>
          <small>{post.text.split("\n")[0]}</small>
        </span>
      </div>
      <Sheet
        open={commentsOpen}
        onClose={() => setCommentsOpen(false)}
        title={t("comments")}
        variant="page"
        footer={
          <form className="comments-composer" onSubmit={addComment}>
            <input
              className="news-input min-w-0"
              value={commentDraft}
              onChange={(event) => setCommentDraft(event.target.value)}
              placeholder={t("commentplaceholder")}
            />
            <IconButton label={t("send")} type="submit">
              <Send />
            </IconButton>
          </form>
        }
      >
        <div className="comments-list">
          {post.comments.map((comment, index) => (
            <div className="comment-bubble" key={comment.id ?? `${comment.name}-${index}`}>
              <strong>{comment.name}</strong>
              <p>{comment.text}</p>
            </div>
          ))}
          {!post.comments.length && (
            <p className="py-8 text-center text-muted-foreground">{t("empty")}</p>
          )}
        </div>
      </Sheet>
      <Sheet open={shareOpen} onClose={() => setShareOpen(false)} title={t("share")}>
        <Button
          variant="secondary"
          onClick={() => {
            notify(t("shared"));
            setShareOpen(false);
          }}
        >
          <Share2 />
          {t("share")}
        </Button>
      </Sheet>
    </section>
  );
}

export function Videos() {
  const { t, posts, postsLoading, postsLoadingMore, hasMorePosts, loadMorePosts, refresh } =
    useNews();
  const videos = posts
    .filter((post) => post.video)
    .sort((first, second) => second.created - first.created);
  const loadMoreRef = useRef<HTMLDivElement>(null);
  const { pullDistance, refreshing } = usePullToRefresh(".video-feed-scroll", refresh);

  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".video-feed-scroll");
    const sentinel = loadMoreRef.current;
    if (!root || !sentinel || !hasMorePosts || postsLoading || postsLoadingMore) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) void loadMorePosts();
      },
      { root, rootMargin: "0px 0px 500px 0px" },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMorePosts, loadMorePosts, postsLoading, postsLoadingMore]);

  return (
    <div className="video-feed-scroll">
      {(pullDistance > 0 || refreshing) && (
        <div
          className={`pull-refresh-indicator video-pull-refresh-indicator ${refreshing ? "is-refreshing" : pullDistance >= 76 ? "is-ready" : ""}`}
          style={{
            transform: `translate(-50%, ${Math.max(-38, pullDistance - 42)}px) scale(${pullDistance >= 76 ? 1.06 : 1})`,
            opacity: Math.min(1, pullDistance / 24),
            "--pull-progress": `${Math.min(100, (pullDistance / 76) * 100)}%`,
          } as CSSProperties}
          role="status"
          aria-label={t("loading")}
        >
          {refreshing ? (
            <LoaderCircle className="animate-spin" />
          ) : (
            <ArrowDown style={{ transform: `rotate(${Math.min(180, pullDistance * 2)}deg)` }} />
          )}
        </div>
      )}
      {postsLoading && (!videos.length || refreshing) ? (
        <VideoLoadingSkeleton />
      ) : videos.length ? (
        videos.map((post) => <VideoSlide key={post.id} post={post} />)
      ) : (
        <div className="video-feed-empty">{t("empty")}</div>
      )}
      {postsLoadingMore && <VideoLoadingSkeleton />}
      {hasMorePosts && <div ref={loadMoreRef} className="video-feed-load-sentinel" />}
    </div>
  );
}
