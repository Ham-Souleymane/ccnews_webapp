import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { EditionArt, IntroShell, useFlowMotion } from "@/components/intro-shell";
import { parseLanguage, words, type Language } from "@/lib/intro-flow";
import { useNews } from "@/lib/news/store";
import loginArt from "@/assets/login-art.webp";

export const Route = createFileRoute("/language")({
  validateSearch: (search: Record<string, unknown>) => ({ lang: parseLanguage(search["lang"]) }),
  head: () => ({
    meta: [
      { title: "Votre langue, votre regard — C.C.NEWS" },
      { name: "description", content: "Découvrez C.C.NEWS en français, en anglais ou en arabe." },
      { property: "og:title", content: "Votre langue, votre regard — C.C.NEWS" },
      { property: "og:description", content: "Choisissez la langue de votre première édition." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LanguagePage,
});

function LanguagePage() {
  const search = Route.useSearch();
  const [lang, setLang] = useState<Language>(search.lang);
  const { setLocale } = useNews();
  const navigate = useNavigate();
  const { leaving, transition } = useFlowMotion("language");
  useEffect(() => {
    setLocale(lang === "AR" ? "ar" : lang === "EN" ? "en" : "fr");
  }, [lang, setLocale]);
  return (
    <IntroShell lang={lang} leaving={leaving} index={1} footer={null} hideHeaderLine>
      <EditionArt
        src={loginArt}
        alt={words(
          lang,
          "Le journal C.C.NEWS en mouvement",
          "The C.C.NEWS newspaper in motion",
          "صحيفة سي سي نيوز",
        )}
        tag="BONJOUR. HELLO. مرحباً."
      />
      <section className="edition-copy">
        <p className="edition-kicker">
          {words(lang, "UN MONDE. VOS MOTS.", "ONE WORLD. YOUR WORDS.", "عالم واحد. كلماتك.")}
        </p>
        <h1>
          {words(
            lang,
            "Votre langue.\nVotre regard.",
            "Your language.\nYour perspective.",
            "لغتك.\nوجهة نظرك.",
          )}
          <span>✳</span>
        </h1>
      </section>
      <div className="language-options" role="group" aria-label="Language">
        {(
          [
            { code: "FR", name: "Français", detail: "Bonjour" },
            { code: "EN", name: "English", detail: "Hello" },
            { code: "AR", name: "العربية", detail: "مرحباً" },
          ] as const
        ).map((option) => (
          <Button
            variant="quiet"
            disabled={leaving}
            className={`language-option ${lang === option.code ? "selected" : ""}`}
            key={option.code}
            aria-pressed={lang === option.code}
            onClick={() => {
              setLang(option.code);
              transition(() => {
                void navigate({ to: "/onboarding", search: { step: 1, lang: option.code } });
              }, "next");
            }}
          >
            <LanguageFlag code={option.code} />
            <span className="language-name">
              {option.name}
              <small>{option.detail}</small>
            </span>
            {lang === option.code ? <Check /> : <span className="language-radio" />}
          </Button>
        ))}
      </div>
    </IntroShell>
  );
}

function LanguageFlag({ code }: { code: Language }) {
  if (code === "AR")
    return (
      <span className="language-flag" aria-label="Saudi Arabia">
        🇸🇦
      </span>
    );
  return (
    <svg className="language-flag-art" viewBox="0 0 30 20" aria-hidden="true">
      {code === "FR" ? (
        <>
          <path className="flag-paper" d="M0 0h30v20H0z" />
          <path className="flag-blue" d="M0 0h10v20H0z" />
          <path className="flag-red" d="M20 0h10v20H20z" />
        </>
      ) : code === "EN" ? (
        <>
          <path className="flag-blue" d="M0 0h30v20H0z" />
          <path className="flag-white-stroke" d="m0 0 30 20M30 0 0 20" />
          <path className="flag-red-stroke" d="m0 0 30 20M30 0 0 20" />
          <path className="flag-paper" d="M12 0h6v20h-6zM0 7h30v6H0z" />
          <path className="flag-red" d="M13.5 0h3v20h-3zM0 8.5h30v3H0z" />
        </>
      ) : (
        <>
          <path className="flag-paper" d="M0 0h30v20H0z" />
          <path className="flag-green" d="M0 0h15v20H0z" />
          <path className="flag-red" d="M19 4a6 6 0 1 0 0 12 5 5 0 1 1 0-12Z" />
          <path className="flag-red" d="m19 7 1 2 2 .3-1.5 1.4.3 2-1.8-1-1.8 1 .3-2L16 9.3l2-.3Z" />
        </>
      )}
    </svg>
  );
}
