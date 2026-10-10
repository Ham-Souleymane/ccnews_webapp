import { useEffect, useState, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import { Plus, Image, Video, MapPin, ArrowUpRight, ArrowDown, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNews } from "@/lib/news/store";
import { Avatar, Reveal, IconButton, FollowButton } from "./Primitives";
import { Post } from "./Post";
import { SurveyCard } from "./SurveyCard";
import { LocalDayWidget } from "./LocalDayWidget";
import { usePullToRefresh } from "./use-pull-to-refresh";
import "./feed-banner.css";

function PostLoadingSkeleton({ kind }: { kind: "text" | "image" | "video" }) {
  return (
    <div className={`post-loading-skeleton post-loading-skeleton--${kind}`} aria-hidden="true">
      <div className="post-loading-skeleton__header">
        <span className="post-loading-skeleton__avatar" />
        <span className="post-loading-skeleton__identity">
          <i />
          <i />
        </span>
      </div>
      {kind !== "image" && (
        <div className="post-loading-skeleton__copy">
          <i />
          <i />
          {kind === "text" && <i />}
        </div>
      )}
      {kind !== "text" && (
        <div className="post-loading-skeleton__media">
          {kind === "image" ? <Image aria-hidden="true" /> : <Video aria-hidden="true" />}
        </div>
      )}
      <div className="post-loading-skeleton__actions">
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

function CampaignAd({ locale }: { locale: "fr" | "ar" | "en" }) {
  const copy = {
    fr: {
      label: "Ad",
      title: "Mettez fin à la famine à Gaza",
      body: "Du pain frais peut être le seul repas d’une famille affamée à Gaza.",
      action: "Aidez maintenant",
    },
    en: {
      label: "Ad",
      title: "Help end hunger in Gaza",
      body: "Fresh bread may be the only meal for a family facing hunger in Gaza.",
      action: "Help now",
    },
    ar: {
      label: "إعلان",
      title: "ساعدوا في إنهاء الجوع في غزة",
      body: "قد يكون الخبز الطازج الوجبة الوحيدة لعائلة تواجه الجوع في غزة.",
      action: "ساعد الآن",
    },
  }[locale];

  return (
    <article className="campaign-ad" dir={locale === "ar" ? "rtl" : "ltr"}>
      <div className="campaign-ad__art">
        <img className="campaign-ad__image" src="/campain-gaza.jpg" alt="" />
        <span className="campaign-ad__label">{copy.label}</span>
        <div className="campaign-ad__copy">
          <h2>{copy.title}</h2>
          <p>{copy.body}</p>
        </div>
        <button className="campaign-ad__action" type="button">
          {copy.action}
        </button>
      </div>
    </article>
  );
}

export function Feed() {
  const {
    t,
    me,
    posts,
    postsLoading,
    setFeedRefreshing,
    postsLoadingMore,
    loadMorePosts,
    refresh,
    setComposer,
    events,
    people,
    locale,
  } = useNews();
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const filtered = posts.filter(
    (post) =>
      (!post.expires || post.expires > Date.now()) &&
      (!selectedTag ||
        post.tags?.some((tag) => tag.toLocaleLowerCase() === selectedTag.toLocaleLowerCase())),
  );
  const relevance = (post: (typeof posts)[number]) => {
    const freshness = 40 / (1 + post.created / 24);
    const communityLikes = Math.max(0, post.likes - Number(Boolean(post.liked)));
    const communityComments = post.comments.filter((comment) => comment.authorId !== me.id).length;
    const engagement = Math.log2(1 + communityLikes * 2 + communityComments * 4) * 2;
    return freshness + engagement;
  };
  const sorted = [...filtered].sort((first, second) => {
    const scoreDifference = relevance(second) - relevance(first);
    return Math.abs(scoreDifference) > 0.01 ? scoreDifference : first.created - second.created;
  });
  const { pullDistance, refreshing, indicatorVisible } = usePullToRefresh(
    ".news-app",
    refresh,
    setFeedRefreshing,
  );
  const initialFeedLoading = postsLoading && !posts.length && !refreshing;
  const showFeedSkeletons = initialFeedLoading || refreshing;
  useEffect(() => {
    const scroller = document.querySelector<HTMLElement>(".news-app");
    if (!scroller) return;
    let previousScrollTop = scroller.scrollTop;
    const onScroll = () => {
      const scrollTop = scroller.scrollTop;
      const movingDown = scrollTop > previousScrollTop;
      previousScrollTop = scrollTop;
      if (
        movingDown &&
        scrollTop > 0 &&
        scrollTop + scroller.clientHeight >= scroller.scrollHeight - 160
      ) {
        void loadMorePosts();
      }
    };
    scroller.addEventListener("scroll", onScroll, { passive: true });
    return () => scroller.removeEventListener("scroll", onScroll);
  }, [loadMorePosts]);
  return (
    <>
      {(indicatorVisible || refreshing) && (
        <div
          className={`pull-refresh-indicator ${refreshing ? "is-refreshing" : pullDistance >= 76 ? "is-ready" : ""}`}
          style={
            {
              transform: `translate(-50%, ${Math.max(-38, pullDistance - 42)}px) scale(${pullDistance >= 76 ? 1.06 : 1})`,
              opacity: Math.min(1, pullDistance / 24),
              transition: pullDistance > 0 && !refreshing ? "none" : undefined,
              "--pull-progress": `${Math.min(100, (pullDistance / 76) * 100)}%`,
            } as CSSProperties
          }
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
      <div className="feed-layout">
        <div className="feed-column">
          <Reveal>
            <div
              className={`feed-banner ${showFeedSkeletons ? "feed-banner--loading" : ""}`}
              role="region"
              aria-label="C.C.NEWS social media banners"
              aria-busy={showFeedSkeletons}
            >
              {showFeedSkeletons ? (
                <span className="feed-banner__placeholder feed-skeleton-shimmer" aria-hidden="true" />
              ) : (
                <div className="feed-banner__track">
                  <img src="/first.jpg" alt="" />
                  <a
                    className="feed-banner__link"
                    href="https://whatsapp.com/channel/0029VbE1adEDJ6GtOJpnUN3e"
                    aria-label="Open the C.C.NEWS WhatsApp channel"
                  >
                    <img src="/second.jpg" alt="C.C.NEWS WhatsApp channel" />
                  </a>
                  <a
                    className="feed-banner__link"
                    href="https://t.me/+L3NjNFhjnWswMDFk"
                    aria-label="Open the C.C.NEWS Telegram channel"
                  >
                    <img src="/third.jpg" alt="C.C.NEWS Telegram channel" />
                  </a>
                  <img src="/first.jpg" alt="" />
                </div>
              )}
            </div>
            {showFeedSkeletons ? (
              <div className="feed-compose feed-compose--loading" aria-hidden="true">
                <div className="feed-compose__loading-prompt">
                  <span className="feed-compose__loading-avatar feed-skeleton-shimmer" />
                  <span className="feed-compose__loading-input feed-skeleton-shimmer" />
                  <span className="feed-compose__loading-action feed-skeleton-shimmer" />
                </div>
                <div className="feed-compose__loading-shortcuts">
                  <span className="feed-skeleton-shimmer" />
                  <span className="feed-skeleton-shimmer" />
                  <span className="feed-skeleton-shimmer" />
                </div>
              </div>
            ) : (
              <div className="feed-compose">
                <div className="flex items-center gap-3">
                  <Avatar index={me.avatar} src={me.photo ?? null} />
                  <Button
                    variant="ghost"
                    className="composer-prompt"
                    onClick={() => setComposer(true)}
                  >
                    {t("write").replace("{name}", me.name || "")}
                  </Button>
                  <IconButton label={t("publish")} onClick={() => setComposer(true)}>
                    <Plus />
                  </IconButton>
                </div>
                <div className="compose-shortcuts">
                  <Button variant="ghost" onClick={() => setComposer(true)}>
                    <Image className="text-positive" />
                    {t("photo")}
                  </Button>
                  <Button variant="ghost" onClick={() => setComposer(true)}>
                    <Video className="text-primary" />
                    {t("video")}
                  </Button>
                  <Button asChild variant="ghost">
                    <Link to="/map">
                      <MapPin />
                      {t("event")}
                    </Link>
                  </Button>
                </div>
              </div>
            )}
          </Reveal>
          <LocalDayWidget loading={showFeedSkeletons} />
          {selectedTag && (
            <div className="feed-tag-filter">
              <span>{t("showingTag").replace("{tag}", selectedTag)}</span>
              <Button variant="ghost" onClick={() => setSelectedTag(null)}>
                {t("clearTagFilter")}
              </Button>
            </div>
          )}
          <div className="feed-posts">
            {refreshing || (postsLoading && !sorted.length) ? (
              <>
                <PostLoadingSkeleton kind="image" />
                <PostLoadingSkeleton kind="text" />
                <PostLoadingSkeleton kind="video" />
              </>
            ) : (
              sorted.flatMap((p, i) => [
                <Reveal key={p.id} delay={i * 0.08}>
                  <Post post={p} onTagSelect={setSelectedTag} />
                </Reveal>,
                ...(i + 1 === 10
                  ? [
                      <Reveal key="community-survey" delay={(i + 1) * 0.08}>
                        <SurveyCard locale={locale} />
                      </Reveal>,
                    ]
                  : []),
                ...((i + 1) % 5 === 0 && i + 1 !== 10
                  ? [
                      <Reveal key={`campaign-ad-${i + 1}`} delay={(i + 1) * 0.08}>
                        <CampaignAd locale={locale} />
                      </Reveal>,
                    ]
                  : []),
              ])
            )}
            {postsLoadingMore && <PostLoadingSkeleton kind="image" />}
            {!postsLoading && !sorted.length && (
              <p className="py-12 text-center text-muted-foreground">{t("empty")}</p>
            )}
          </div>
        </div>
        <aside className="feed-right">
          <div className="right-heading">
            <h2>{t("events")}</h2>
            <Link to="/map">
              <ArrowUpRight size={18} />
            </Link>
          </div>
          {events.slice(0, 1).map((e) => (
            <Link to="/map" className="event-feature" key={e.id}>
              <img src={e.image} alt={e.title} />
              <span className="event-date">
                <strong>
                  {new Date(e.date).toLocaleDateString(
                    locale === "ar" ? "ar" : locale === "en" ? "en-GB" : "fr-FR",
                    { day: "2-digit" },
                  )}
                </strong>
                {new Date(e.date)
                  .toLocaleDateString(
                    locale === "ar" ? "ar" : locale === "en" ? "en-GB" : "fr-FR",
                    { month: "short" },
                  )
                  .toUpperCase()}
              </span>
              <div>
                <small>{e.category.toUpperCase()}</small>
                <h3>{e.title}</h3>
                <p>
                  <MapPin size={13} />
                  {e.location}
                </p>
              </div>
            </Link>
          ))}
          <div className="right-heading mt-8">
            <h2>{t("people")}</h2>
            <span>↗</span>
          </div>
          <div className="suggestions">
            {people.map((p) => (
              <div className="suggestion" key={p.id}>
                <Link to="/people/$id" params={{ id: p.id }}>
                  <Avatar index={p.avatar} src={p.photo ?? null} name={p.name} />
                </Link>
                <Link to="/people/$id" params={{ id: p.id }} className="min-w-0 flex-1">
                  <strong>{p.name}</strong>
                  <small>
                    {p.city.split(",")[0]} · {p.followers.toLocaleString()}
                  </small>
                </Link>
                <FollowButton id={p.id} compact />
              </div>
            ))}
          </div>
          <div className="local-note">
            <span>📍</span>
            <h3>Des voix, partout.</h3>
            <p>
              Les histoires de votre quartier.
              <br />
              Les voix de votre ville.
            </p>
            <Button variant="link" asChild>
              <Link to="/map">
                {t("nearby")}
                <ArrowUpRight />
              </Link>
            </Button>
          </div>
          <p className="preview-caption">
            C.C.NEWS · {t("demo")}
            <br />© 2026
          </p>
        </aside>
      </div>
    </>
  );
}
