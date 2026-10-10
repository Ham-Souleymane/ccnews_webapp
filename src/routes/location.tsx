import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, LocateFixed, LoaderCircle, MapPin, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EditionArt, IntroShell, useFlowMotion } from "@/components/intro-shell";
import LocationPicker from "@/components/accountant/LocationPicker";
import { parseLanguage, words, playSound } from "@/lib/intro-flow";
import { reverseAddress } from "@/lib/news/address-search";
import { useNews } from "@/lib/news/store";
import locationArt from "@/assets/location-art.webp";

export const Route = createFileRoute("/location")({
  validateSearch: (search: Record<string, unknown>) => ({ lang: parseLanguage(search["lang"]) }),
  head: () => ({
    meta: [
      { title: "Votre quartier, votre édition — C.C.NEWS" },
      {
        name: "description",
        content: "Choisissez votre ville ou autorisez votre localisation sur C.C.NEWS.",
      },
      { property: "og:title", content: "Votre quartier, votre édition — C.C.NEWS" },
      {
        property: "og:description",
        content: "Votre position reste votre choix. Découvrez les voix près de vous.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Location,
});
function Location() {
  const { lang } = Route.useSearch();
  const { grantLocation, coordinates } = useNews();
  const navigate = useNavigate();
  const { leaving, transition } = useFlowMotion("location");
  const [completed, setCompleted] = useState(false);
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [manual, setManual] = useState(false);
  const [city, setCity] = useState("");
  const [selectedCoords, setSelectedCoords] = useState({ lat: 0, lng: 0 });
  useEffect(() => {
    if (coordinates) {
      setSelectedCoords({ lat: coordinates.latitude, lng: coordinates.longitude });
    }
  }, [coordinates]);
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);
  useEffect(() => {
    if (!completed) return;
    const timer = window.setTimeout(() => {
      void navigate({ to: "/" });
    }, 700);
    return () => window.clearTimeout(timer);
  }, [completed, navigate]);
  const t = (fr: string, en: string, ar: string) => words(lang, fr, en, ar);
  const resolveAddress = async (latitude: number, longitude: number) => {
    try {
      const place = await reverseAddress(
        latitude,
        longitude,
        lang === "fr" ? "fr" : lang === "ar" ? "ar" : "en",
      );
      if (place?.address) {
        setCity(place.address);
        return place.address;
      }
    } catch {
      /* Keep a simple fallback if reverse lookup fails. */
    }

    const fallback =
      lang === "fr"
        ? "Votre position actuelle"
        : lang === "ar"
          ? "موقعك الحالي"
          : "Your current location";
    setCity(fallback);
    return fallback;
  };
  const locate = async () => {
    playSound("tap");
    setState("loading");
    setMessage("");
    try {
      const nextCoords = await grantLocation();
      if (!mounted.current) return;
      setSelectedCoords({ lat: nextCoords.latitude, lng: nextCoords.longitude });
      await resolveAddress(nextCoords.latitude, nextCoords.longitude);
      setManual(false);
      setState("success");
      playSound("enter");
      setMessage(
        t(
          "Position détectée. Vous êtes au bon endroit.",
          "Location found. You’re in the right place.",
          "تم تحديد موقعك. أنت في المكان الصحيح.",
        ),
      );
    } catch (error) {
      if (!mounted.current) return;
      setState("error");
      const code = typeof error === "object" && error !== null && "code" in error ? error.code : 2;
      setMessage(
        code === 1
          ? t(
              "Accès refusé. Autorisez la localisation dans votre navigateur ou entrez votre ville.",
              "Permission denied. Allow location in your browser or enter your city.",
              "تم رفض الإذن. اسمح بالموقع من المتصفح أو أدخل مدينتك.",
            )
          : code === 3
            ? t(
                "Recherche trop longue. Réessayez ou entrez votre ville.",
                "Location timed out. Try again or enter your city.",
                "انتهت مهلة البحث. حاول مجدداً أو أدخل مدينتك.",
              )
            : t(
                "Position indisponible. Vous pouvez entrer votre ville.",
                "Location unavailable. You can enter your city.",
                "الموقع غير متاح. يمكنك إدخال مدينتك.",
              ),
      );
    }
  };
  // Confirming the place — found or typed — is the only moment that gets the success cue.
  const finish = (sound: "success" | "exit") => {
    playSound(sound);
    setManual(false);
    setCompleted(true);
    try {
      window.localStorage.setItem("ccnews.intro-complete", "true");
    } catch {
      /* The flow still completes for this session. */
    }
  };
  const saveCity = (event: FormEvent) => {
    event.preventDefault();
    const finalCity = city.trim();
    if (!finalCity) return;
    playSound("enter");
    setManual(false);
    setState("success");
    setMessage(t("Ville choisie : ", "Selected city: ", "المدينة المختارة: ") + finalCity);
    try {
      window.localStorage.setItem("ccnews.location", JSON.stringify({ ...selectedCoords, address: finalCity }));
    } catch {
      /* keep the flow lightweight */
    }
  };
  return (
    <IntroShell
      lang={lang}
      leaving={leaving}
      index={5}
      back={() =>
        transition(() => {
          void navigate({ to: "/onboarding", search: { step: 3, lang } });
        })
      }
      footer={
        completed ? (
          <p className="location-complete" role="status">
            <Check />
            {t("Vous êtes prêt.", "You’re all set.", "أنت جاهز.")}
          </p>
        ) : (
          <>
            <Button
              variant="editorial"
              disabled={state === "loading" || leaving}
              onClick={state === "success" ? () => finish("success") : locate}
            >
              {state === "loading"
                ? t("Localisation…", "Finding you…", "جارٍ تحديد الموقع…")
                : state === "success"
                  ? t("Continuer", "Continue", "متابعة")
                  : t("Activer ma localisation", "Enable my location", "تفعيل موقعي")}
              {state === "loading" ? (
                <LoaderCircle className="location-spinner" />
              ) : state === "success" ? (
                <ArrowRight />
              ) : (
                <LocateFixed />
              )}
            </Button>
            <Button
              variant="quiet"
              className="manual-location-button"
              disabled={state === "loading"}
              onClick={() => {
                playSound("tap");
                if (coordinates) {
                  setSelectedCoords({ lat: coordinates.latitude, lng: coordinates.longitude });
                }
                setManual(true);
              }}
            >
              <MapPin />
              {t("Choisir ma ville", "Enter my city", "أدخل مدينتي")}
            </Button>
            <Button
              variant="quiet"
              className="location-skip"
              disabled={state === "loading"}
              onClick={() => finish("exit")}
            >
              {t("Pas maintenant", "Not now", "ليس الآن")}
            </Button>
          </>
        )
      }
    >
      <EditionArt
        src={locationArt}
        alt={t(
          "Une carte sur une main bleue",
          "A neighborhood map held by a blue hand",
          "خريطة حيّ على يد زرقاء",
        )}
        tag={t("ICI, C’EST CHEZ VOUS.", "THIS IS YOUR PLACE.", "هنا مكانك.")}
        secondary="↗ LOCAL"
      />
      <section className="edition-copy">
        <p className="edition-kicker">
          {t("LE MONDE À VOTRE PORTE.", "THE WORLD AT YOUR DOOR.", "العالم عند بابك.")}
        </p>
        <h1>
          {t("Votre quartier.\nVotre édition.", "Your place.\nYour edition.", "حيّك.\nإصدارك.")}
          <span>.</span>
        </h1>
        <p className="edition-description">
          {t(
            "Les nouvelles et les événements, au plus près.",
            "News and events, closer to you.",
            "الأخبار والأحداث، أقرب إليك.",
          )}
        </p>
        <p className="edition-privacy">
          {t(
            "Avec votre accord. Jamais publiée.",
            "Your choice. Never made public.",
            "بإذنك فقط. لا يُنشر موقعك.",
          )}
        </p>
        {message && (
          <p className="edition-status" role={state === "error" ? "alert" : "status"}>
            {state === "success" && <Check size={14} />}
            {message}
          </p>
        )}
      </section>
      {manual && (
        <div
          className="manual-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) setManual(false);
          }}
        >
          <section
            className="manual-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="manual-title"
            onKeyDown={(event) => {
              if (event.key === "Escape") setManual(false);
            }}
          >
            <Button
              variant="quiet"
              size="icon"
              className="manual-close"
              aria-label={t("Fermer", "Close", "إغلاق")}
              onClick={() => setManual(false)}
            >
              <X />
            </Button>
            <div className="mb-2 flex flex-col gap-3">
              <div className="-mx-2 overflow-hidden rounded-[18px] border border-[color:var(--edition-hairline)] bg-[var(--card)] p-0 shadow-[var(--edition-shadow)]">
                <LocationPicker
                  lng={selectedCoords.lng}
                  lat={selectedCoords.lat}
                  onChange={(coordinates) => setSelectedCoords(coordinates)}
                  onAddressChange={(address) => {
                    setCity(address);
                    setManual(false);
                    setState("success");
                    setMessage(t("Adresse sélectionnée : ", "Address selected: ", "العنوان المختار: ") + address);
                  }}
                  className="h-[230px] w-full rounded-[18px]"
                />
              </div>
            </div>
            <h2 id="manual-title">
              {t("Où est votre monde ?", "Where’s your world?", "أين عالمك؟")}
            </h2>
            <form onSubmit={saveCity}>
              <label htmlFor="city">
                {t("Ville ou quartier", "City or neighborhood", "المدينة أو الحيّ")}
              </label>
              <input
                autoFocus
                id="city"
                autoComplete="address-level2"
                required
                value={city}
                onChange={(event) => setCity(event.target.value)}
                placeholder={t("Paris, Belleville…", "London, Shoreditch…", "مدينتك أو حيّك…")}
              />
              <Button variant="editorial" type="submit" disabled={!city.trim()} className="mt-4 w-full">
                {t("Choisir cette ville", "Use this city", "اختيار هذه المدينة")}
                <ArrowRight />
              </Button>
            </form>
          </section>
        </div>
      )}
    </IntroShell>
  );
}
