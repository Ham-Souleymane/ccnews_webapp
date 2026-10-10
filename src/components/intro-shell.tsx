import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { playSound, words, type Language } from "@/lib/intro-flow";

export function useFlowMotion(identity: string | number) {
  const [leaving, setLeaving] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const busy = useRef(false);
  useEffect(() => {
    setLeaving(false);
    busy.current = false;
    return () => {
      clearTimeout(timer.current);
    };
  }, [identity]);
  const transition = (next: () => void, sound: "exit" | "next" = "exit") => {
    if (busy.current) return;
    busy.current = true;
    playSound(sound);
    setLeaving(true);
    timer.current = setTimeout(
      () => {
        next();
        playSound("enter");
      },
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 420,
    );
  };
  return { leaving, transition };
}

export function IntroShell({
  lang,
  leaving,
  children,
  footer,
  back,
  skip,
  index,
  hideHeaderLine = false,
}: {
  lang: Language;
  leaving?: boolean;
  children: ReactNode;
  footer: ReactNode;
  back?: () => void;
  skip?: () => void;
  index: number;
  hideHeaderLine?: boolean;
}) {
  return (
    <div
      className={`edition-page ${leaving ? "is-leaving" : ""}`}
      dir={lang === "AR" ? "rtl" : "ltr"}
      lang={lang === "AR" ? "ar" : lang === "EN" ? "en" : "fr"}
    >
      <nav
        className={
          hideHeaderLine ? "grid grid-cols-[minmax(0,1fr)_auto] items-center" : "edition-nav"
        }
      >
        {back ? (
          <Button
            variant="quiet"
            size="icon"
            aria-label={words(lang, "Précédent", "Previous", "السابق")}
            onClick={back}
          >
            <ArrowLeft />
          </Button>
        ) : (
          <span />
        )}
        {skip ? (
          <Button variant="quiet" onClick={skip}>
            {words(lang, "Passer", "Skip", "تخطي")}
            <ArrowRight />
          </Button>
        ) : (
          <span />
        )}
      </nav>
      <main className="edition-stage" key={index}>
        {children}
      </main>
      <footer className="edition-actions">{footer}</footer>
    </div>
  );
}

export function EditionArt({
  src,
  alt,
  tag,
  secondary,
}: {
  src: string;
  alt: string;
  tag?: string;
  secondary?: string;
}) {
  return (
    <div className="edition-art">
      <div className="art-orbit" aria-hidden="true" />
      <div className="art-arrival">
        <img src={src} alt={alt} fetchPriority="high" />
      </div>
      {tag && <span className="art-caption">{tag}</span>}
      {secondary && <span className="art-stamp">{secondary}</span>}
    </div>
  );
}
