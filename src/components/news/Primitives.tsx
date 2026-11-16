import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Check, ChevronDown, Plus, UserRound } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useNews } from "@/lib/news/store";
import { sfx } from "@/lib/sfx";
export function Avatar({
  index = 0,
  size = "md",
  className = "",
  src,
  name,
  fallback = "user",
}: {
  index?: number;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  src?: string | null;
  name?: string;
  fallback?: "initial" | "user";
}) {
  const { me } = useNews();
  const photo = src ?? undefined;
  const [failedPhoto, setFailedPhoto] = useState<string>();
  const showPhoto = Boolean(photo && failedPhoto !== photo);
  const initial = (name ?? me.name).trim().charAt(0).toLocaleUpperCase() || "N";
  return (
    <span
      className={`news-avatar ${showPhoto ? "avatar-upload" : `avatar-${index}`} avatar-${size} ${fallback === "user" && !showPhoto ? "avatar-fallback-profile" : ""} ${className}`}
    >
      {showPhoto ? (
        <img
          src={photo}
          alt=""
          loading="eager"
          decoding="async"
          onError={() => setFailedPhoto(photo)}
        />
      ) : fallback === "user" ? (
        <UserRound className="avatar-profile-icon" aria-hidden="true" />
      ) : (
        <span className="avatar-initial">{initial}</span>
      )}
    </span>
  );
}
export function IconButton({
  children,
  label,
  className,
  ...props
}: ButtonProps & { label: string }) {
  return (
    <Button
      variant="ghost"
      size="icon"
      title={label}
      aria-label={label}
      className={`news-icon ${className ?? ""}`}
      {...props}
    >
      {children}
    </Button>
  );
}
export function Sheet({
  open,
  onClose,
  title,
  children,
  footer,
  variant = "sheet",
  keyboardAware = false,
  className = "",
  style,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  variant?: "sheet" | "page";
  keyboardAware?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const [keyboardOpen, setKeyboardOpen] = useState(false);

  useEffect(() => {
    if (!open || typeof window === "undefined") return;
    const viewport = window.visualViewport;
    const updateHeight = () => {
      const top = Math.round(viewport?.offsetTop ?? 0);
      const height = Math.round(Math.min(viewport?.height ?? window.innerHeight, window.innerHeight));
      const bottom = Math.max(0, Math.round(window.innerHeight - top - height));
      document.documentElement.style.setProperty(
        "--news-viewport-height",
        `${height}px`,
      );
      document.documentElement.style.setProperty("--news-viewport-top", `${top}px`);
      document.documentElement.style.setProperty("--news-viewport-bottom", `${bottom}px`);
      setKeyboardOpen(window.innerHeight - height > 120);
    };
    updateHeight();
    viewport?.addEventListener("resize", updateHeight);
    viewport?.addEventListener("scroll", updateHeight);
    window.addEventListener("resize", updateHeight);
    return () => {
      viewport?.removeEventListener("resize", updateHeight);
      viewport?.removeEventListener("scroll", updateHeight);
      window.removeEventListener("resize", updateHeight);
    };
  }, [open]);

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        if (!v) {
          sfx("close");
          onClose();
        }
      }}
    >
      <DialogContent
        className={`news-sheet ${variant === "page" ? "news-sheet-page" : ""} ${keyboardOpen && (variant === "page" || keyboardAware) ? "keyboard-open" : ""} ${className}`}
        style={style}
        aria-describedby={undefined}
      >
        <div className="sheet-header">
          <div className="sheet-handle" />
          <DialogTitle className="text-xl font-bold">{title}</DialogTitle>
        </div>
        <div className="sheet-body">{children}</div>
        {footer && <div className="sheet-footer">{footer}</div>}
      </DialogContent>
    </Dialog>
  );
}
export function FollowButton({ id, compact = false }: { id: string; compact?: boolean }) {
  const { following, t, toggleFollow } = useNews();
  const active = following.includes(id);
  return (
    <Button
      aria-label={active ? t("unfollow") : t("follow")}
      variant={active ? "secondary" : "outline"}
      className={`follow-control ${active ? "is-following" : ""} ${compact ? "follow-compact" : ""}`}
      onClick={() => {
        void toggleFollow(id);
        sfx(active ? "tick" : "bloom");
      }}
    >
      <motion.span
        key={String(active)}
        initial={{ scale: 0.5, rotate: -45 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 16 }}
      >
        {active ? <Check size={17} /> : <Plus size={17} />}
      </motion.span>
      {!compact && <span>{active ? t("unfollow") : t("follow")}</span>}
    </Button>
  );
}
export function EmojiPicker({ onSelect }: { onSelect: (emoji: string) => void }) {
  const reduced = useReducedMotion();
  return (
    <div className="reaction-picker">
      {["❤️", "👏", "😂", "😮", "🥹", "🔥", "🙌", "☀️", "🌱", "🎬", "✨", "📍"].map((emoji, i) => (
        <motion.div
          key={emoji}
          initial={reduced ? false : { scale: 0.4, y: 15 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ type: "spring", delay: i * 0.025, stiffness: 300, damping: 17 }}
        >
          <Button
            variant="ghost"
            className="emoji-orbit"
            aria-label={emoji}
            onClick={() => {
              sfx("bloom");
              onSelect(emoji);
            }}
          >
            <span>{emoji}</span>
          </Button>
        </motion.div>
      ))}
    </div>
  );
}
export function Reveal({
  children,
  className = "",
  delay = 0,
  dir,
}: {
  dir?: string;
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      dir={dir}
      initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
export function LanguagePicker() {
  const { locale, setLocale, t } = useNews();
  const options = [
    { code: "fr" as const, label: "Français", flag: "🇫🇷" },
    { code: "ar" as const, label: "العربية", flag: "🌐" },
    { code: "en" as const, label: "English", flag: "🇬🇧" },
  ];
  const selected = options.find((option) => option.code === locale) ?? options[0];
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="sm" className="language-trigger" aria-label={t("language")}>
          <span aria-hidden="true">{selected.flag}</span>
          <span>{selected.code.toUpperCase()}</span>
          <ChevronDown size={13} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="language-dropdown !z-[110]">
        {options.map((option) => (
          <DropdownMenuItem
            key={option.code}
            onSelect={() => {
              sfx("tick");
              setLocale(option.code);
            }}
            className="language-option"
          >
            <span aria-hidden="true">{option.flag}</span>
            <span>{option.label}</span>
            {locale === option.code && <Check size={15} className="ml-auto text-primary" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
