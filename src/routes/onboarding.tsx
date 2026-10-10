import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EditionArt, IntroShell, useFlowMotion } from "@/components/intro-shell";
import { parseLanguage, parseStep, words } from "@/lib/intro-flow";
import storiesArt from "@/assets/stories-art.webp";
import communityArt from "@/assets/community-art.webp";
import locationArt from "@/assets/location-art.webp";

export const Route = createFileRoute("/onboarding")({
  validateSearch: (search: Record<string, unknown>) => ({
    step: parseStep(search["step"]),
    lang: parseLanguage(search["lang"]),
  }),
  head: () => ({
    meta: [
      { title: "Votre première édition — C.C.NEWS" },
      {
        name: "description",
        content: "Des histoires, des rencontres et l’actualité près de vous.",
      },
      { property: "og:title", content: "Votre première édition — C.C.NEWS" },
      { property: "og:description", content: "Découvrez un monde d’histoires et de voix locales." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Onboarding,
});
const guides = [
  {
    art: storiesArt,
    alt: ["Un journal et un téléphone", "A newspaper and a phone", "صحيفة وهاتف"],
    label: ["L’ACTUALITÉ, AUTREMENT.", "NEWS, WITH A NEW PERSPECTIVE.", "الأخبار، بنظرة جديدة."],
    title: [
      "Ça se passe.\nÇa se partage.",
      "It happens.\nYou share it.",
      "يحدث الآن.\nشاركه بطريقتك.",
    ],
    copy: [
      "Photos, posts, vidéos, reels. Votre regard fait l’actualité.",
      "Photos, posts, videos, reels. Your perspective makes the news.",
      "صور، منشورات، فيديوهات وريلز. نظرتك تصنع الخبر.",
    ],
    tag: ["À LA UNE", "ON THE RECORD", "آخر الأخبار"],
    stamp: "▶ LIVE",
  },
  {
    art: locationArt,
    alt: ["Une carte et un repère corail", "A map and a coral pin", "خريطة ودبوس موقع"],
    label: [
      "LES GRANDES HISTOIRES SONT AUSSI LOCALES.",
      "BIG STORIES HAPPEN CLOSE TO HOME.",
      "الحكايات الكبيرة تبدأ بقربك.",
    ],
    title: ["Tout près.\nTout se passe.", "Right here.\nRight now.", "هنا بقربك.\nكل شيء يحدث."],
    copy: [
      "Les événements de votre quartier. Sur une seule carte.",
      "Your neighborhood’s events. All on one map.",
      "أحداث حيّك. على خريطة واحدة.",
    ],
    tag: ["DANS VOTRE QUARTIER", "IN YOUR NEIGHBORHOOD", "في حيّك"],
    stamp: "↗ LOCAL",
  },
  {
    art: communityArt,
    alt: [
      "Des mains et des bulles de conversation",
      "Hands and conversation bubbles",
      "أيادٍ وفقاعات محادثة",
    ],
    label: [
      "DES VOIX, PAS DES ÉCHOS.",
      "REAL VOICES. REAL CONNECTIONS.",
      "أصوات حقيقية. تواصل حقيقي.",
    ],
    title: [
      "On en parle.\nEntre voisins.",
      "More voices.\nCloser together.",
      "لنتحدث.\nبين الجيران.",
    ],
    copy: [
      "Échangez entre citoyens. Une conversation change tout.",
      "Chat with fellow citizens. A conversation changes everything.",
      "تواصل مع أهل حيّك. محادثة واحدة تغيّر الكثير.",
    ],
    tag: ["LA CONVERSATION EST OUVERTE", "THE CONVERSATION IS OPEN", "الحوار مفتوح"],
    stamp: "↔ TOGETHER",
  },
];
function Onboarding() {
  const { step, lang } = Route.useSearch();
  const navigate = useNavigate();
  const { leaving, transition } = useFlowMotion(step);
  const touchX = useRef<number | null>(null);
  const guide = guides[step - 1] ?? guides[0];
  if (!guide) return null;
  const i = lang === "AR" ? 2 : lang === "EN" ? 1 : 0;
  const go = (next: number) =>
    transition(
      () => {
        if (next < 1) {
          void navigate({ to: "/language", search: { lang } });
          return;
        }
        if (next > 3) {
          void navigate({ to: "/location", search: { lang } });
          return;
        }
        void navigate({ to: "/onboarding", search: { step: next, lang }, replace: true });
      },
      next > step ? "next" : "exit",
    );
  return (
    <IntroShell
      lang={lang}
      index={step + 1}
      leaving={leaving}
      back={() => go(step - 1)}
      skip={() => go(4)}
      footer={
        <>
          <Button variant="editorial" disabled={leaving} onClick={() => go(step + 1)}>
            {step === 3
              ? words(lang, "C’est parti", "Let’s go", "هيا بنا")
              : words(lang, "Suivant", "Next", "التالي")}
            <ArrowRight />
          </Button>
        </>
      }
    >
      <div
        className="guide-touch-area"
        onTouchStart={(event) => {
          touchX.current = event.touches[0]?.clientX ?? null;
        }}
        onTouchEnd={(event) => {
          const end = event.changedTouches[0]?.clientX;
          if (touchX.current !== null && end !== undefined && Math.abs(touchX.current - end) > 50)
            go(step + (touchX.current > end !== (lang === "AR") ? 1 : -1));
          touchX.current = null;
        }}
      >
        <EditionArt
          src={guide.art}
          alt={guide.alt[i] ?? ""}
          tag={guide.tag[i] ?? ""}
          secondary={guide.stamp}
        />
        <section className="edition-copy">
          <p className="edition-kicker">{guide.label[i]}</p>
          <h1>
            {guide.title[i]}
            <span>.</span>
          </h1>
          <p className="edition-description">{guide.copy[i]}</p>
        </section>
      </div>
    </IntroShell>
  );
}
