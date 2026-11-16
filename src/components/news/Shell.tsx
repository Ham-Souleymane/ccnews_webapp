import { useEffect, useRef, useState, type ReactNode } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import {
  Newspaper,
  Clapperboard,
  Compass,
  MessagesSquare,
  MessageCircle,
  Plus,
  Search,
  Bell,
  Settings,
  CircleUserRound,
  ArrowLeft,
  Heart,
  CalendarDays,
  UserPlus,
  Camera,
  X,
  Video,
  Circle,
  Square,
  RefreshCcw,
  Play,
  Pause,
  LoaderCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNews } from "@/lib/news/store";
import { Avatar, IconButton, LanguagePicker, Sheet } from "./Primitives";
import { Onboarding } from "./Onboarding";
import { Composer } from "./Composer";
import { sfx } from "@/lib/sfx";
const navigation = [
  { to: "/", word: "feed", icon: Newspaper },
  { to: "/videos", word: "videos", icon: Clapperboard },
  { to: "/map", word: "map", icon: Compass },
  { to: "/chat", word: "messages", icon: MessagesSquare },
  { to: "/profile", word: "profile", icon: CircleUserRound },
] as const;

export function NewsShell({ children }: { children: ReactNode }) {
  const {
    locale,
    theme,
    t,
    posts,
    postsLoading,
    feedRefreshing,
    me,
    setComposer,
    authPromptOpen,
    setAuthPromptOpen,
    setStage,
    notice,
    people,
    notifications: newsNotifications,
    markNotificationRead,
    markAllNotificationsRead,
  } = useNews();
  const navigate = useNavigate();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [profileScrolled, setProfileScrolled] = useState(false);
  const appRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (authPromptOpen) sfx("open");
  }, [authPromptOpen]);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [search, setSearch] = useState(false);
  const [query, setQuery] = useState("");
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraMode, setCameraMode] = useState<"photo" | "video">("photo");
  const [cameraFacingMode, setCameraFacingMode] = useState<"user" | "environment">("environment");
  const [cameraPreview, setCameraPreview] = useState<{
    file: File;
    url: string;
    video: boolean;
  } | null>(null);
  const [cameraPublishing, setCameraPublishing] = useState(false);
  const cameraStreamRef = useRef<MediaStream | null>(null);
  const cameraVideoRef = useRef<HTMLVideoElement | null>(null);
  const cameraPreviewVideoRef = useRef<HTMLVideoElement | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  const recordingCountdownRef = useRef<number | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSecondsLeft, setRecordingSecondsLeft] = useState(60);
  const [cameraReady, setCameraReady] = useState(false);
  const [previewTime, setPreviewTime] = useState(0);
  const [previewDuration, setPreviewDuration] = useState(0);
  const [previewPlaying, setPreviewPlaying] = useState(false);
  const home = path === "/";
  const homeLoading = home && ((postsLoading && !posts.length) || feedRefreshing);
  const map = path === "/map";
  const videoFeed = path === "/videos";
  const ownProfile = path === "/profile";
  useEffect(() => {
    const app = appRef.current;
    if (!app) return;

    const updateScrollState = () => {
      const scrollTop = app.scrollTop;
      if (ownProfile) setProfileScrolled(scrollTop > 16);
    };

    if (!ownProfile) return;

    updateScrollState();
    app.addEventListener("scroll", updateScrollState, { passive: true });
    return () => app.removeEventListener("scroll", updateScrollState);
  }, [ownProfile]);

  useEffect(() => {
    if (!cameraOpen) {
      if (cameraStreamRef.current) {
        cameraStreamRef.current.getTracks().forEach((track) => track.stop());
        cameraStreamRef.current = null;
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
        mediaRecorderRef.current.stop();
      }
      setIsRecording(false);
      mediaRecorderRef.current = null;
      recordedChunksRef.current = [];
      return;
    }

    let cancelled = false;
    let openingStream: MediaStream | null = null;
    const openCamera = async () => {
      if (!navigator.mediaDevices?.getUserMedia) {
        setCameraOpen(false);
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: cameraFacingMode },
          audio: cameraMode === "video",
        });
        if (cancelled) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }
        openingStream = stream;
        cameraStreamRef.current = stream;
        const videoElement = cameraVideoRef.current;
        if (videoElement) {
          videoElement.srcObject = stream;
          await videoElement.play();
          await new Promise<void>((resolve, reject) => {
            const finish = () => {
              window.clearTimeout(timeout);
              videoElement.removeEventListener("loadeddata", checkFrame);
              videoElement.removeEventListener("resize", checkFrame);
            };
            const checkFrame = () => {
              if (
                videoElement.readyState < HTMLMediaElement.HAVE_CURRENT_DATA ||
                videoElement.videoWidth === 0
              ) {
                return;
              }
              finish();
              resolve();
            };
            const timeout = window.setTimeout(() => {
              finish();
              reject(new Error("Camera frame did not become available."));
            }, 10000);
            videoElement.addEventListener("loadeddata", checkFrame);
            videoElement.addEventListener("resize", checkFrame);
            checkFrame();
          });
        }
        if (cancelled) return;
        setCameraReady(true);
      } catch {
        if (!cancelled) setCameraOpen(false);
      }
    };

    void openCamera();
    return () => {
      cancelled = true;
      if (cameraStreamRef.current) {
        cameraStreamRef.current.getTracks().forEach((track) => track.stop());
        cameraStreamRef.current = null;
      }
      if (openingStream && cameraVideoRef.current?.srcObject === openingStream) {
        cameraVideoRef.current.srcObject = null;
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
        mediaRecorderRef.current.stop();
      }
      if (recordingCountdownRef.current !== null) {
        window.clearInterval(recordingCountdownRef.current);
        recordingCountdownRef.current = null;
      }
      recordedChunksRef.current = [];
      setCameraReady(false);
    };
  }, [cameraOpen, cameraMode, cameraFacingMode]);

  const flushCameraCapture = (file: File, url: string, video: boolean) => {
    setPreviewTime(0);
    setPreviewDuration(0);
    setPreviewPlaying(false);
    setCameraPreview({ file, url, video });
  };

  const handleCameraAction = async () => {
    const stream = cameraStreamRef.current;
    const videoElement = cameraVideoRef.current;
    if (!stream || !videoElement) return;

    if (cameraMode === "photo") {
      const canvas = document.createElement("canvas");
      const width = videoElement.videoWidth || 1280;
      const height = videoElement.videoHeight || 720;
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext("2d");
      if (!context) return;
      context.drawImage(videoElement, 0, 0, width, height);
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/jpeg", 0.92),
      );
      if (!blob) return;
      const file = new File([blob], `camera-shot-${Date.now()}.jpg`, { type: "image/jpeg" });
      flushCameraCapture(file, URL.createObjectURL(file), false);
      return;
    }

    if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (recordingCountdownRef.current !== null) {
        window.clearInterval(recordingCountdownRef.current);
        recordingCountdownRef.current = null;
      }
      return;
    }

    recordedChunksRef.current = [];
    const mimeType = ["video/webm;codecs=vp8,opus", "video/webm", "video/mp4"].find((type) =>
      MediaRecorder.isTypeSupported(type),
    );
    const recorder = new MediaRecorder(stream, {
      ...(mimeType ? { mimeType } : {}),
      videoBitsPerSecond: 1_500_000,
      audioBitsPerSecond: 96_000,
    });
    const recordingMimeType = recorder.mimeType || mimeType || "video/webm";
    mediaRecorderRef.current = recorder;
    recorder.ondataavailable = (event) => {
      if (event.data.size > 0) recordedChunksRef.current.push(event.data);
    };
    recorder.onstop = () => {
      setIsRecording(false);
      if (recordingCountdownRef.current !== null) {
        window.clearInterval(recordingCountdownRef.current);
        recordingCountdownRef.current = null;
      }
      const chunkBlob = new Blob(recordedChunksRef.current, { type: recordingMimeType });
      const extension = recordingMimeType.includes("mp4") ? "mp4" : "webm";
      const file = new File([chunkBlob], `camera-video-${Date.now()}.${extension}`, {
        type: recordingMimeType,
      });
      flushCameraCapture(file, URL.createObjectURL(file), true);
    };
    recorder.start();
    setIsRecording(true);
    setRecordingSecondsLeft(60);
    let secondsLeft = 60;
    recordingCountdownRef.current = window.setInterval(() => {
      secondsLeft = Math.max(0, secondsLeft - 1);
      setRecordingSecondsLeft(secondsLeft);
      if (secondsLeft === 0) {
        if (recordingCountdownRef.current !== null) {
          window.clearInterval(recordingCountdownRef.current);
          recordingCountdownRef.current = null;
        }
        if (recorder.state === "recording") recorder.stop();
      }
    }, 1000);
  };

  const publishCameraCapture = () => {
    if (!cameraPreview || cameraPublishing) return;
    if (!me.id) {
      setAuthPromptOpen(true);
      return;
    }
    const startedAt = Date.now();
    setCameraPublishing(true);
    window.dispatchEvent(
      new CustomEvent("ccnews:publish-camera-media", {
        detail: {
          file: cameraPreview.file,
          url: cameraPreview.url,
          video: cameraPreview.video,
          onComplete: (published: boolean) => {
            const finish = () => {
              setCameraPublishing(false);
              if (!published) return;
              URL.revokeObjectURL(cameraPreview.url);
              setCameraOpen(false);
              setCameraPreview(null);
            };
            window.setTimeout(finish, Math.max(0, 350 - (Date.now() - startedAt)));
          },
        },
      }),
    );
  };
  const toggleCameraPreviewPlayback = () => {
    const video = cameraPreviewVideoRef.current;
    if (!video) return;
    if (video.paused) void video.play().catch(() => undefined);
    else video.pause();
  };
  const formatCameraTime = (time: number) => {
    const seconds = Math.floor(Number.isFinite(time) ? time : 0);
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
  };
  const closeCamera = () => {
    const recorder = mediaRecorderRef.current;
    if (recorder && recorder.state !== "inactive") {
      recorder.onstop = null;
      recorder.stop();
    }
    if (recordingCountdownRef.current !== null) {
      window.clearInterval(recordingCountdownRef.current);
      recordingCountdownRef.current = null;
    }
    cameraStreamRef.current?.getTracks().forEach((track) => track.stop());
    cameraStreamRef.current = null;
    mediaRecorderRef.current = null;
    if (cameraPreview) URL.revokeObjectURL(cameraPreview.url);
    setCameraPreview(null);
    setIsRecording(false);
    setCameraOpen(false);
    void navigate({ to: "/", replace: true });
  };
  const focused = path === "/chat" || path === "/settings" || path === "/profile/edit" || path === "/about" || path === "/contact" || path === "/authors";
  const guestPrivatePage =
    !me.id && ["/chat", "/profile", "/profile/edit", "/settings"].includes(path);
  const unreadCount = newsNotifications.filter((item) => !item.read).length;
  const notificationCopy = {
    reaction: "notificationReaction",
    comment: "notificationComment",
    follow: "notificationFollow",
    event: "notificationEvent",
    message: "notificationMessage",
  } as const;
  const notificationIcon = {
    reaction: Heart,
    comment: MessageCircle,
    follow: UserPlus,
    event: CalendarDays,
    message: MessageCircle,
  } as const;
  const title =
    path === "/settings"
      ? t("settingsPrivacy")
      : path === "/profile/edit"
        ? t("edit")
        : path === "/about"
          ? t("aboutUs")
          : path === "/contact"
            ? t("contactUs")
            : path === "/authors"
              ? t("authorsPublishers")
              : path.startsWith("/people/")
                ? people.find((person) => person.id === path.slice("/people/".length))?.name.trim() ||
                  t("publicProfile")
                : t(navigation.find((n) => n.to === path)?.word || "feed");
  return (
    <div
      ref={appRef}
      className={`news-app ${theme === "dark" ? "theme-dark" : "theme-light"} ${home ? "is-home" : "is-secondary"} ${map ? "is-map" : ""} ${videoFeed ? "is-video-feed" : ""} ${ownProfile ? "is-own-profile" : ""} ${guestPrivatePage ? "is-guest-locked" : ""} ${profileScrolled ? "profile-header-scrolled" : ""} ${focused ? "is-focused" : ""}`}
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      {home ? (
        <header className="news-topbar" aria-busy={homeLoading}>
          <Link to="/" className="wordmark">
            <span>
              C<span className="brand-accent">.</span>C<span className="brand-accent">.</span>NEWS
            </span>
          </Link>
          {homeLoading ? (
            <span className="home-header-skeleton home-header-skeleton--search shimmer" aria-hidden="true" />
          ) : (
            <Button
              variant="ghost"
              className="top-search"
              onClick={() => {
                sfx("open");
                setSearch(true);
              }}
            >
              <Search />
              {t("search")}
            </Button>
          )}
          <div className="topbar-right" aria-hidden={homeLoading || undefined}>
            {homeLoading ? (
              <>
                <span className="home-header-skeleton home-header-skeleton--language shimmer" />
                <span className="home-header-skeleton home-header-skeleton--icon shimmer" />
                <span className="home-header-skeleton home-header-skeleton--icon shimmer" />
                <span className="home-header-skeleton home-header-skeleton--icon shimmer" />
              </>
            ) : (
              <>
                <LanguagePicker />
                <IconButton
                  className="top-search-icon"
                  label={t("search")}
                  onClick={() => setSearch(true)}
                >
                  <Search />
                </IconButton>
                <IconButton
                  label={t("notifications")}
                  onClick={() => {
                    sfx("open");
                    setNotificationsOpen(true);
                  }}
                >
                  <Bell />
                  {unreadCount > 0 && (
                    <span className="notification-dot">{unreadCount > 9 ? "9+" : unreadCount}</span>
                  )}
                </IconButton>
                <Button asChild variant="ghost" size="icon" className="news-icon">
                  <Link to="/settings" aria-label={t("settings")}>
                    <Settings />
                  </Link>
                </Button>
              </>
            )}
          </div>
        </header>
      ) : (
        !map &&
        !videoFeed && (
          <header className="news-page-header">
            <Button asChild variant="ghost" size="icon" className="news-icon">
              <Link
                to={path === "/profile/edit" ? "/profile" : "/"}
                aria-label={t("back")}
                onClick={() => sfx("close")}
              >
                <ArrowLeft />
              </Link>
            </Button>
            <h1>{title}</h1>
            {path === "/settings" ? (
              <Button
                variant="ghost"
                size="icon"
                className="news-icon"
                aria-label={t("searchSettings")}
                onClick={() => document.getElementById("settings-search")?.focus()}
              >
                <Search />
              </Button>
            ) : (
              <Button asChild variant="ghost" size="icon" className="news-icon">
                <Link to="/settings" aria-label={t("settings")}>
                  <Settings />
                </Link>
              </Button>
            )}
          </header>
        )
      )}
      {home && (
        <nav className="news-home-tabs" aria-label={t("feed")}>
          {navigation.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              aria-label={t(item.word)}
              className={path === item.to ? "active" : ""}
              onClick={() => sfx("select")}
            >
              <item.icon />
            </Link>
          ))}
        </nav>
      )}
      <div className="news-layout">
        <aside className="news-sidebar">
          <nav>
            {navigation.map((n) => (
              <Button
                asChild
                variant="ghost"
                className={path === n.to ? "nav-item active" : "nav-item"}
                key={n.to}
              >
                <Link to={n.to} onClick={() => sfx("select")}>
                  <n.icon />
                  <span>{t(n.word)}</span>
                </Link>
              </Button>
            ))}
          </nav>
          <Button
            className="create-button"
            onClick={() => {
              sfx("open");
              setComposer(true);
            }}
          >
            <Plus />
            {t("publish")}
          </Button>
          <div className="sidebar-bottom">
            <Button asChild variant="ghost" className="nav-item">
              <Link to="/settings">
                <Settings />
                {t("settings")}
              </Link>
            </Button>
            <Link to="/profile" className="sidebar-user">
              <Avatar index={me.avatar} src={me.photo ?? null} />
              <span>
                <strong>{me.name}</strong>
                <small>@{me.handle}</small>
              </span>
            </Link>
          </div>
        </aside>
        <main className="news-main">
          {guestPrivatePage ? (
            <section className="guest-lock-page">
              <div>
                <h1>{t("joinPromptTitle")}</h1>
                <p>{t("joinPromptBody")}</p>
                <Button
                  className="guest-gate-login"
                  onClick={() => {
                    sfx("open");
                    setStage("signup");
                  }}
                >
                  {t("signup")}
                </Button>
              </div>
            </section>
          ) : (
            children
          )}
        </main>
      </div>
      {notice && (
        <div className="news-toast" role="status" style={{ zIndex: 100 }}>
          {notice}
        </div>
      )}
      {home && (
        <div
          className="news-floating-actions is-visible"
          aria-live="polite"
          style={{ alignItems: "center", gap: 8 }}
        >
          <button
            type="button"
            className="news-fab news-fab--camera"
            aria-label="Take photo"
            style={{ width: 40, height: 40 }}
            onClick={() => {
              setCameraPreview(null);
              setCameraMode("photo");
              setCameraOpen(true);
            }}
          >
            <Camera size={18} />
          </button>
          <button
            type="button"
            className="news-fab news-fab--plus"
            aria-label="Record video"
            style={{ width: 48, height: 48 }}
            onClick={() => {
              setCameraPreview(null);
              setCameraMode("video");
              setCameraOpen(true);
            }}
          >
            <Video size={24} strokeWidth={2.2} />
          </button>
        </div>
      )}
      {cameraOpen && (
        <div className="camera-overlay" aria-modal="true" role="dialog">
          <div className="camera-toolbar">
            <button type="button" className="camera-close" onClick={closeCamera}>
              <X size={22} />
            </button>
            <button
              type="button"
              className="camera-flip"
              aria-label="Flip camera"
              disabled={cameraPublishing || isRecording}
              onClick={() => {
                if (cameraPreview) {
                  URL.revokeObjectURL(cameraPreview.url);
                  setCameraPreview(null);
                  setPreviewTime(0);
                  setPreviewDuration(0);
                  setPreviewPlaying(false);
                }
                setCameraFacingMode((current) => (current === "user" ? "environment" : "user"));
              }}
            >
              <RefreshCcw size={18} />
            </button>
          </div>
          {cameraPreview ? (
            <div className="camera-preview-shell">
              <div className="camera-preview-player">
                {cameraPreview.video ? (
                  <>
                    <video
                      ref={cameraPreviewVideoRef}
                      src={cameraPreview.url}
                      playsInline
                      onClick={toggleCameraPreviewPlayback}
                      onLoadedMetadata={(event) => {
                        const video = event.currentTarget;
                        setPreviewDuration(video.duration);
                        void video.play().catch(() => undefined);
                      }}
                      onTimeUpdate={(event) => setPreviewTime(event.currentTarget.currentTime)}
                      onPlay={() => setPreviewPlaying(true)}
                      onPause={() => setPreviewPlaying(false)}
                      aria-label="Recorded video preview"
                    />
                    <div className="camera-preview-controls">
                      <button
                        type="button"
                        aria-label={previewPlaying ? "Pause video" : "Play video"}
                        onClick={toggleCameraPreviewPlayback}
                      >
                        {previewPlaying ? (
                          <Pause size={17} />
                        ) : (
                          <Play size={17} fill="currentColor" />
                        )}
                      </button>
                      <span>{formatCameraTime(previewTime)}</span>
                      <input
                        type="range"
                        aria-label="Seek video"
                        min={0}
                        max={previewDuration || 0}
                        step={0.01}
                        value={Math.min(previewTime, previewDuration || 0)}
                        onChange={(event) => {
                          const time = Number(event.currentTarget.value);
                          if (cameraPreviewVideoRef.current) {
                            cameraPreviewVideoRef.current.currentTime = time;
                          }
                          setPreviewTime(time);
                        }}
                      />
                      <span>{formatCameraTime(previewDuration)}</span>
                    </div>
                  </>
                ) : (
                  <img src={cameraPreview.url} alt="Captured preview" />
                )}
              </div>
              <div className="camera-preview-actions">
                <button
                  type="button"
                  className="camera-secondary"
                  onClick={() => {
                    URL.revokeObjectURL(cameraPreview.url);
                    setCameraPreview(null);
                  }}
                >
                  Retake
                </button>
                <button
                  type="button"
                  className={`camera-primary ${cameraPublishing ? "is-publishing" : ""}`}
                  disabled={cameraPublishing}
                  aria-busy={cameraPublishing}
                  onClick={publishCameraCapture}
                >
                  <span className="camera-publish-content">
                    {cameraPublishing && <LoaderCircle size={17} className="animate-spin" />}
                    <span>{t("publish")}</span>
                  </span>
                </button>
              </div>
            </div>
          ) : (
            <>
              <video ref={cameraVideoRef} className="camera-video" playsInline muted autoPlay />
              <div className="camera-status-row">
                {isRecording && (
                  <span className="camera-record-indicator">
                    <span className="camera-record-dot" aria-hidden="true" />
                    <span>{formatCameraTime(recordingSecondsLeft)}</span>
                    <span>Recording</span>
                  </span>
                )}
                {!cameraReady && <span className="camera-ready-text">Opening camera…</span>}
              </div>
              <div className="camera-shot-controls">
                <button
                  type="button"
                  className={`camera-trigger ${isRecording ? "is-recording" : ""}`}
                  disabled={!cameraReady}
                  onClick={handleCameraAction}
                  aria-label={
                    isRecording
                      ? "Stop recording"
                      : cameraMode === "video"
                        ? "Record video"
                        : "Capture photo"
                  }
                >
                  {isRecording ? (
                    <Square size={22} fill="currentColor" />
                  ) : cameraMode === "video" ? (
                    <Video size={28} />
                  ) : (
                    <Circle size={24} />
                  )}
                </button>
              </div>
            </>
          )}
        </div>
      )}
      <Composer />
      <Sheet
        open={authPromptOpen}
        onClose={() => setAuthPromptOpen(false)}
        title={t("joinPromptTitle")}
        style={cameraOpen ? { zIndex: 100 } : undefined}
      >
        <p className="guest-gate-copy">{t("joinPromptBody")}</p>
        <div className="guest-gate-actions">
          <Button
            className="guest-gate-login"
            onClick={() => {
              sfx("mode");
              setAuthPromptOpen(false);
              setStage("signup");
            }}
          >
            {t("signup")}
          </Button>
          <Button
            variant="outline"
            className="guest-gate-continue"
            onClick={() => {
              sfx("close");
              setAuthPromptOpen(false);
            }}
          >
            {t("continue")}
          </Button>
        </div>
      </Sheet>
      <Sheet
        open={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
        title={t("notifications")}
      >
        {unreadCount > 0 && (
          <Button
            variant="ghost"
            className="w-full"
            onClick={() => void markAllNotificationsRead()}
          >
            {t("markAllRead")}
          </Button>
        )}
        {newsNotifications.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">{t("noNotifications")}</p>
        ) : (
          <div className="notification-list">
            {newsNotifications.map((item) => {
              const Icon = notificationIcon[item.kind];
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`notification-item ${item.read ? "" : "unread"}`}
                  onClick={() => {
                    void markNotificationRead(item.id);
                    setNotificationsOpen(false);
                    void navigate({
                      to: item.kind === "event" ? "/map" : item.kind === "message" ? "/chat" : "/",
                    });
                  }}
                >
                  <span className="notification-icon">
                    <Icon />
                  </span>
                  <span className="notification-copy">
                    <strong>{item.actorName}</strong> {t(notificationCopy[item.kind])}
                    <small>
                      {new Date(item.createdAt).toLocaleDateString(
                        locale === "ar" ? "ar" : locale === "en" ? "en-GB" : "fr-FR",
                      )}
                    </small>
                  </span>
                  {!item.read && <span className="notification-unread-dot" />}
                </button>
              );
            })}
          </div>
        )}
      </Sheet>
      <Sheet open={search} onClose={() => setSearch(false)} title={t("search")}>
        <input
          className="news-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("search")}
        />
        {people
          .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
          .map((p) => (
            <Link
              key={p.id}
              to="/people/$id"
              params={{ id: p.id }}
              className="flex items-center gap-3 py-2"
              onClick={() => setSearch(false)}
            >
              <Avatar index={p.avatar} src={p.photo ?? null} name={p.name} />
              {p.name}
            </Link>
          ))}
      </Sheet>
      <Onboarding />
    </div>
  );
}
