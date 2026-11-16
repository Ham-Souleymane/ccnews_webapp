import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  Volume2,
  VolumeX,
  UserRound,
  ChevronRight,
  LogOut,
  Moon,
  Sun,
  Globe2,
  Search,
  Info,
  Mail,
  Users,
  Shield,
  FileText,
  ExternalLink,
} from "lucide-react";
import { AppConfig } from "@/lib/app-config";
import { Button } from "@/components/ui/button";
import { useNews } from "@/lib/news/store";
import { Avatar, LanguagePicker, Reveal } from "./Primitives";
import { sfx, isMuted, setMuted } from "@/lib/sfx";
import { supabase } from "@/lib/news/supabase";

const HANDLE_PATTERN = /^[a-z0-9][a-z0-9._-]{2,23}$/;
const USERNAME_STATUS_WORD = {
  checking: "usernameChecking",
  available: "usernameAvailable",
  taken: "usernameTaken",
  invalid: "usernameInvalid",
  error: "usernameError",
} as const;

export function SettingsPage() {
  const { t, setStage, theme, setTheme, notify } = useNews();
  const [muted, updateMuted] = useState(isMuted);
  const [search, setSearch] = useState("");
  const [transition, setTransition] = useState<ThemeRevealState | null>(null);
  const [transitioning, setTransitioning] = useState(false);
  const transitionTheme = transition?.theme;
  const query = search.trim().toLocaleLowerCase();
  const matches = (...values: string[]) =>
    !query || values.some((value) => value.toLocaleLowerCase().includes(query));
  const accountSection = matches(t("yourAccount"));
  const toolsSection = matches(t("toolsResources"));
  const preferencesSection = matches(t("preferences"));
  const showProfile = accountSection || matches(t("edit"), t("settingsAccountDescription"));
  const showRole = accountSection || matches(t("role"), t("settingsRoleDescription"));
  const showLanguage = toolsSection || matches(t("language"), t("settingsLanguageDescription"));
  const showAppearance =
    preferencesSection || matches(t("appearance"), t("settingsAppearanceDescription"));
  const showSound = preferencesSection || matches(t("sound"), t("settingsSoundDescription"));
  const aboutSection = matches(t("aboutContact"));
  const showAbout = aboutSection || matches(t("aboutUs"), t("contactUs"), t("authorsPublishers"), t("privacyPolicy"), t("terms"), t("website"));

  useEffect(() => {
    if (!transitionTheme) return;
    const applyTimer = window.setTimeout(() => setTheme(transitionTheme), 180);
    const bloomTimer = window.setTimeout(() => sfx("bloom"), 200);
    const finishTimer = window.setTimeout(() => {
      setTransition((current) => (current ? { ...current, phase: "leaving" } : null));
    }, 440);
    return () => {
      window.clearTimeout(applyTimer);
      window.clearTimeout(bloomTimer);
      window.clearTimeout(finishTimer);
    };
  }, [setTheme, transitionTheme]);

  const changeTheme = (nextTheme: "light" | "dark") => {
    if (nextTheme === theme || transitioning) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      sfx("confirm");
      setTheme(nextTheme);
      return;
    }
    sfx("mode");
    setTransitioning(true);
    setTransition({ theme: nextTheme, phase: "covering" });
  };

  return (
    <Reveal className="account-page settings-page">
      <label className="settings-search" htmlFor="settings-search">
        <Search aria-hidden="true" />
        <input
          id="settings-search"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder={t("searchSettings")}
          autoComplete="off"
        />
      </label>

      {showProfile || showRole ? (
        <section className="settings-section">
          <h2>{t("yourAccount")}</h2>
          <div className="settings-group">
            {showProfile && (
              <Button asChild variant="ghost" className="settings-row">
                <Link to="/profile/edit">
                  <UserRound />
                  <span className="settings-row-copy">
                    <strong>{t("edit")}</strong>
                    <small>{t("settingsAccountDescription")}</small>
                  </span>
                  <ChevronRight />
                </Link>
              </Button>
            )}
            {showRole && (
              <Button
                variant="ghost"
                className="settings-row"
                onClick={() => {
                  sfx("close");
                  void supabase?.auth.signOut().then(({ error }) => {
                    if (error) notify(error.message);
                    else setStage("feed");
                  });
                }}
              >
                <LogOut />
                <span className="settings-row-copy">
                  <strong>{t("role")}</strong>
                  <small>{t("settingsRoleDescription")}</small>
                </span>
                <ChevronRight />
              </Button>
            )}
          </div>
        </section>
      ) : null}

      {showLanguage ? (
        <section className="settings-section">
          <h2>{t("toolsResources")}</h2>
          <p>{t("settingsToolsDescription")}</p>
          <div className="settings-group">
            <div className="settings-row settings-language-row">
              <Globe2 />
              <span className="settings-row-copy">
                <strong>{t("language")}</strong>
                <small>{t("settingsLanguageDescription")}</small>
              </span>
              <LanguagePicker />
            </div>
          </div>
        </section>
      ) : null}

      {showAppearance || showSound ? (
        <section className="settings-section">
          <h2>{t("preferences")}</h2>
          <p>{t("settingsPreferencesDescription")}</p>
          <div className="settings-group">
            {showAppearance && (
              <div className="settings-row settings-theme-row">
                <Sun />
                <span className="settings-row-copy">
                  <strong>{t("appearance")}</strong>
                  <small>{t("settingsAppearanceDescription")}</small>
                </span>
                <div className="segmented" role="group" aria-label={t("appearance")}>
                  <Button
                    variant="ghost"
                    className={theme === "light" ? "selected" : ""}
                    disabled={transitioning}
                    onClick={() => changeTheme("light")}
                    aria-pressed={theme === "light"}
                  >
                    <Sun />
                    {t("light")}
                  </Button>
                  <Button
                    variant="ghost"
                    className={theme === "dark" ? "selected" : ""}
                    disabled={transitioning}
                    onClick={() => changeTheme("dark")}
                    aria-pressed={theme === "dark"}
                  >
                    <Moon />
                    {t("dark")}
                  </Button>
                </div>
              </div>
            )}
            {showSound && (
              <Button
                variant="ghost"
                className="settings-row"
                role="switch"
                aria-checked={!muted}
                onClick={() => {
                  setMuted(!muted);
                  updateMuted(!muted);
                  if (muted) sfx("bloom");
                }}
              >
                {muted ? <VolumeX /> : <Volume2 />}
                <span className="settings-row-copy">
                  <strong>{t("sound")}</strong>
                  <small>{t("settingsSoundDescription")}</small>
                </span>
                <span className={`glass-switch ${muted ? "" : "on"}`}>
                  <span />
                </span>
              </Button>
            )}
          </div>
        </section>
      ) : null}

      {showAbout ? (
        <section className="settings-section">
          <h2>{t("aboutContact")}</h2>
          <div className="settings-group">
            <Button asChild variant="ghost" className="settings-row">
              <Link to="/about">
                <Info />
                <span className="settings-row-copy">
                  <strong>{t("aboutUs")}</strong>
                  <small>C.C.NEWS · {t("aboutMission")}</small>
                </span>
                <ChevronRight />
              </Link>
            </Button>
            <Button asChild variant="ghost" className="settings-row">
              <Link to="/contact">
                <Mail />
                <span className="settings-row-copy">
                  <strong>{t("contactUs")}</strong>
                  <small>{AppConfig.contactEmail}</small>
                </span>
                <ChevronRight />
              </Link>
            </Button>
            <Button asChild variant="ghost" className="settings-row">
              <Link to="/authors">
                <Users />
                <span className="settings-row-copy">
                  <strong>{t("authorsPublishers")}</strong>
                </span>
                <ChevronRight />
              </Link>
            </Button>
            <Button asChild variant="ghost" className="settings-row">
              <a href={`${AppConfig.websiteUrl}/privacy`} target="_blank" rel="noopener noreferrer">
                <Shield />
                <span className="settings-row-copy">
                  <strong>{t("privacyPolicy")}</strong>
                </span>
                <ChevronRight />
              </a>
            </Button>
            <Button asChild variant="ghost" className="settings-row">
              <a href={`${AppConfig.websiteUrl}/terms`} target="_blank" rel="noopener noreferrer">
                <FileText />
                <span className="settings-row-copy">
                  <strong>{t("terms")}</strong>
                </span>
                <ChevronRight />
              </a>
            </Button>
            <Button asChild variant="ghost" className="settings-row">
              <a href={AppConfig.websiteUrl} target="_blank" rel="noopener noreferrer">
                <Globe2 />
                <span className="settings-row-copy">
                  <strong>{t("website")}</strong>
                  <small>{AppConfig.websiteUrl}</small>
                </span>
                <ExternalLink size={16} />
              </a>
            </Button>
          </div>
        </section>
      ) : null}

      {query && !showProfile && !showRole && !showLanguage && !showAppearance && !showSound && !showAbout ? (
        <p className="settings-empty">{t("noSettingsResults")}</p>
      ) : null}

      <ThemeReveal
        entry={transition}
        onComplete={() => {
          setTransition(null);
          setTransitioning(false);
          sfx("reveal");
        }}
      />
    </Reveal>
  );
}

type ThemeRevealState = {
  theme: "light" | "dark";
  phase: "covering" | "leaving";
};

function ThemeReveal({
  entry,
  onComplete,
}: {
  entry: ThemeRevealState | null;
  onComplete: () => void;
}) {
  const [mounted, setMounted] = useState(false);
  const { t } = useNews();
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;

  return createPortal(
    entry && (
      <div
        key={entry.theme}
        aria-hidden="true"
        className={`theme-transition-curtain ${entry.phase === "leaving" ? "theme-transition-curtain--out" : ""}`}
        onAnimationEnd={(event) => {
          if (entry.phase === "leaving" && event.currentTarget === event.target) onComplete();
        }}
      >
        <span
          className="theme-transition-backdrop"
          style={{ backgroundColor: entry.theme === "dark" ? "#18191a" : "#f2f2f2" }}
        />
        <div
          className="theme-transition-copy"
          style={{ color: entry.theme === "dark" ? "#e4e6eb" : "#252525" }}
        >
          <div>
            <span className="theme-transition-icon">
              {entry.theme === "dark" ? <Moon /> : <Sun />}
            </span>
            <span className="theme-transition-eyebrow">C.C.NEWS · {t("appearance")}</span>
            <span className="theme-transition-title">{t(entry.theme)}</span>
          </div>
        </div>
      </div>
    ),
    document.body,
  );
}

export function EditProfilePage() {
  const { me, setMe, t, notify, refresh } = useNews();
  const navigate = useNavigate();
  const existingNameParts = me.name.trim().split(/\s+/).filter(Boolean);
  const [firstName, setFirstName] = useState(me.firstName || existingNameParts[0] || "");
  const [middleName, setMiddleName] = useState(
    me.middleName || (existingNameParts.length > 2 ? existingNameParts.slice(1, -1).join(" ") : ""),
  );
  const [lastName, setLastName] = useState(
    me.lastName || (existingNameParts.length > 1 ? existingNameParts.at(-1) || "" : ""),
  );
  const [username, setUsername] = useState(me.handle);
  const [usernameStatus, setUsernameStatus] = useState<
    "checking" | "available" | "taken" | "invalid" | "error"
  >("available");
  const [bio, setBio] = useState(me.bio);
  const [photo, setPhoto] = useState(me.photo);
  const [banner, setBanner] = useState(me.banner);
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const normalizedUsername = username.trim().toLowerCase();
  const name = [firstName, middleName, lastName].map((part) => part.trim()).filter(Boolean).join(" ");
  useEffect(() => {
    const nameParts = me.name.trim().split(/\s+/).filter(Boolean);
    setFirstName(me.firstName || nameParts[0] || "");
    setMiddleName(
      me.middleName || (nameParts.length > 2 ? nameParts.slice(1, -1).join(" ") : ""),
    );
    setLastName(me.lastName || (nameParts.length > 1 ? nameParts.at(-1) || "" : ""));
  }, [me.id]);
  useEffect(() => {
    if (normalizedUsername === me.handle.toLowerCase()) {
      setUsernameStatus("available");
      return;
    }
    if (!HANDLE_PATTERN.test(normalizedUsername)) {
      setUsernameStatus("invalid");
      return;
    }
    if (!supabase || !me.id) {
      setUsernameStatus("error");
      return;
    }

    let active = true;
    setUsernameStatus("checking");
    const timeout = window.setTimeout(() => {
      void supabase
        .from("news_profiles")
        .select("id")
        .eq("handle", normalizedUsername)
        .neq("id", me.id)
        .maybeSingle()
        .then(({ data, error }) => {
          if (active) setUsernameStatus(error ? "error" : data ? "taken" : "available");
        });
    }, 350);

    return () => {
      active = false;
      window.clearTimeout(timeout);
    };
  }, [me.handle, me.id, normalizedUsername]);
  const file = useRef<HTMLInputElement>(null);
  const target = useRef<"photo" | "banner">("photo");
  const pick = (type: "photo" | "banner") => {
    target.current = type;
    file.current?.click();
    sfx("open");
  };
  return (
    <Reveal className="account-page edit-profile-page">
      <form
        className="grid gap-6"
        onSubmit={async (e) => {
          e.preventDefault();
          if (
            !supabase ||
            !me.id ||
            saving ||
            !HANDLE_PATTERN.test(normalizedUsername) ||
            usernameStatus !== "available"
          )
            return;
          setSaving(true);
          const upload = async (selected: File | null, kind: string) => {
            if (!selected) return null;
            const path = `${me.id}/profile/${kind}-${crypto.randomUUID()}-${selected.name.replace(/[^\w.-]/g, "-")}`;
            const { error } = await supabase.storage
              .from("news-media")
              .upload(path, selected, { contentType: selected.type, upsert: false });
            if (error) throw error;
            return supabase.storage.from("news-media").getPublicUrl(path).data.publicUrl;
          };
          try {
            const [avatarUrl, bannerUrl] = await Promise.all([
              upload(photoFile, "avatar"),
              upload(bannerFile, "banner"),
            ]);
            const { error } = await supabase
              .from("news_profiles")
              .update({
                name,
                first_name: firstName.trim(),
                middle_name: middleName.trim(),
                last_name: lastName.trim(),
                handle: normalizedUsername,
                bio,
                avatar_url: avatarUrl ?? me.photo ?? null,
                banner_url: bannerUrl ?? me.banner ?? null,
                updated_at: new Date().toISOString(),
              })
              .eq("id", me.id);
            if (error) throw error;
            setMe((current) => ({
              ...current,
              name,
              firstName: firstName.trim(),
              middleName: middleName.trim(),
              lastName: lastName.trim(),
              handle: normalizedUsername,
              bio,
              photo: avatarUrl ?? photo,
              banner: bannerUrl ?? banner,
            }));
            await refresh();
          } catch (error) {
            notify(error instanceof Error ? error.message : String(error));
            setSaving(false);
            return;
          }
          setSaving(false);
          sfx("success");
          notify(t("save") + " ✓");
          void navigate({ to: "/profile" });
        }}
      >
        <div className="edit-media">
          {banner ? (
            <img className="edit-banner" src={banner} alt="" />
          ) : (
            <div className="edit-banner edit-banner-empty" aria-label={t("profile")} />
          )}
          <Button
            type="button"
            variant="secondary"
            className="edit-banner-button"
            aria-label={t("photo") + " — banner"}
            onClick={() => pick("banner")}
          >
            <span className="sr-only">{t("photo")}</span>
          </Button>
          <Button
            type="button"
            variant="ghost"
            className="edit-avatar-button"
            aria-label={t("photo") + " — avatar"}
            onClick={() => pick("photo")}
          >
            <Avatar
              src={photo}
              index={me.avatar}
              size="xl"
              name={me.name}
            />
          </Button>
        </div>
        <input
          ref={file}
          type="file"
          accept="image/*"
          hidden
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (!f) return;
            const reader = new FileReader();
            reader.onload = () => {
              if (typeof reader.result !== "string") return;
              if (target.current === "photo") setPhoto(reader.result);
              else setBanner(reader.result);
            };
            if (target.current === "photo") setPhotoFile(f);
            else setBannerFile(f);
            reader.readAsDataURL(f);
            e.target.value = "";
          }}
        />
        <label className="account-label">
          {t("firstName")}
          <input
            required
            maxLength={40}
            className="news-input"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
        </label>
        <label className="account-label">
          {t("middleName")}
          <input
            maxLength={40}
            className="news-input"
            value={middleName}
            onChange={(e) => setMiddleName(e.target.value)}
          />
        </label>
        <label className="account-label">
          {t("lastName")}
          <input
            maxLength={40}
            className="news-input"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </label>
        <label className="account-label">
          {t("username")}
          <span className="username-field">
            <span aria-hidden="true">@</span>
            <input
              aria-label={t("username")}
              autoComplete="username"
              maxLength={24}
              value={username}
              onChange={(e) => setUsername(e.target.value.replace(/^@/, "").toLowerCase())}
            />
          </span>
          <span
            className={`username-status username-status-${usernameStatus}`}
            role="status"
            aria-live="polite"
          >
            {t(USERNAME_STATUS_WORD[usernameStatus])}
          </span>
        </label>
        <label className="account-label">
          {t("bio")}
          <textarea
            rows={3}
            maxLength={220}
            className="news-input"
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />
        </label>
        <Button
          type="submit"
          className="account-save"
          disabled={
            !firstName.trim() ||
            !HANDLE_PATTERN.test(normalizedUsername) ||
            usernameStatus !== "available" ||
            saving
          }
        >
          {saving ? "…" : t("save")}
        </Button>
      </form>
    </Reveal>
  );
}
