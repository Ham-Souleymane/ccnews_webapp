import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { playSound } from "@/lib/intro-flow";
import loginArt from "@/assets/login-art.webp";
import { preloadFlowArt } from "@/lib/art-preload";

export const Route = createFileRoute("/intro")({
  head: () => ({
    meta: [
      { title: "Bienvenue — C.C.NEWS" },
      { name: "description", content: "Le monde prend vie avec C.C.NEWS." },
      { property: "og:title", content: "Bienvenue — C.C.NEWS" },
      { property: "og:description", content: "Le monde prend vie avec C.C.NEWS." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Intro,
});

function Intro() {
  const navigate = useNavigate();
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    let cancelled = false;
    let timer = 0;
    const minimum = new Promise<void>((resolve) => {
      window.setTimeout(resolve, 2400);
    });
    const cap = new Promise<void>((resolve) => {
      window.setTimeout(resolve, 8000);
    });
    void Promise.race([Promise.all([minimum, preloadFlowArt()]), cap]).then(() => {
      if (cancelled) return;
      setLeaving(true);
      timer = window.setTimeout(() => {
        void navigate({ to: "/language", search: { lang: "FR" }, replace: true });
      }, 450);
    });
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [navigate]);
  return (
    <main className={`intro-page cinematic-intro ${leaving ? "is-leaving" : ""}`}>
      <div className="intro-content">
        <p className="intro-edition">LE MONDE. VOTRE REGARD.</p>
        <h1 className="intro-wordmark">
          C<span>.</span>C<span>.</span>NEWS
        </h1>
        <img src={loginArt} alt="Le journal C.C.NEWS prend son envol" />
        <p>L’actualité commence avec vous.</p>
      </div>
      <div className="intro-loader" role="status" aria-label="Ouverture de C.C.NEWS">
        <span />
      </div>
      <Button
        variant="quiet"
        className="intro-footer"
        onClick={() => {
          playSound("enter");
          setLeaving(true);
          window.setTimeout(() => {
            void navigate({ to: "/language", search: { lang: "FR" }, replace: true });
          }, 420);
        }}
      >
        WORLDWIDE NEWS · LOCAL VOICES →
      </Button>
    </main>
  );
}
