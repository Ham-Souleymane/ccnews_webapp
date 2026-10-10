import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowLeft,
  Users,
  Newspaper,
  AtSign,
  Phone,
  Construction,
  LoaderCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import welcomeArt from "@/assets/news-welcome-art.png";
import loginArt from "@/assets/news-login-art.png";
import { useNews, community } from "@/lib/news/store";
import { supabase } from "@/lib/news/supabase";
import { LanguagePicker, Sheet } from "./Primitives";
import { sfx } from "@/lib/sfx";
export function Onboarding() {
  const { stage, setStage, t, authReady, setAuthReady } = useNews();
  const [signup, setSignup] = useState(stage === "signup");
  const [phone, setPhone] = useState(false);
  const [country, setCountry] = useState("🇫🇷 +33");
  const [countries, setCountries] = useState(false);
  const [busy, setBusy] = useState(false);
  const [authError, setAuthError] = useState("");
  useEffect(() => {
    if (stage === "signup") setSignup(true);
    if (stage === "login") setSignup(false);
  }, [stage]);
  if (!authReady) return null;
  const beginOAuth = async (provider: "google" | "apple") => {
    if (!supabase) {
      setAuthError("Authentication is not configured for this project.");
      return;
    }
    setBusy(true);
    setAuthReady(false);
    setAuthError("");
    sfx("open");
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider,
        options: { redirectTo: "https://cc-news.netlify.app/" },
      });
      if (error) throw error;
    } catch (error) {
      setBusy(false);
      setAuthReady(true);
      setAuthError(error instanceof Error ? error.message : String(error));
    }
  };
  const submitCredentials = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!supabase || busy) {
      setAuthError("Authentication is not configured for this project.");
      return;
    }
    const form = new FormData(event.currentTarget);
    const password = String(form.get("password") ?? "");
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const phoneNumber = String(form.get("phone") ?? "").replace(/\D/g, "");
    const countryCode = country.split(" ").at(-1)?.replace(/\D/g, "") ?? "";
    const nationalNumber = phoneNumber.startsWith(countryCode)
      ? phoneNumber.slice(countryCode.length)
      : phoneNumber.replace(/^0/, "");
    const formattedPhone = `+${countryCode}${nationalNumber}`;
    setBusy(true);
    setAuthReady(false);
    setAuthError("");
    sfx("confirm");
    try {
      const result = signup
        ? phone
          ? await supabase.auth.signUp({
              phone: formattedPhone,
              password,
              options: { data: { name } },
            })
          : await supabase.auth.signUp({ email, password, options: { data: { name } } })
        : phone
          ? await supabase.auth.signInWithPassword({
              phone: formattedPhone,
              password,
            })
          : await supabase.auth.signInWithPassword({ email, password });
      setBusy(false);
      if (result.error) {
        setAuthReady(true);
        setAuthError(result.error.message);
        return;
      }
      if (result.data.session) setStage("feed");
      else {
        setAuthReady(true);
        setAuthError("Check your email or phone to confirm your account.");
      }
    } catch (error) {
      setBusy(false);
      setAuthReady(true);
      setAuthError(error instanceof Error ? error.message : String(error));
    }
  };
  return (
    <AnimatePresence>
      {stage !== "feed" && (
        <motion.div
          className="onboarding"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.025, filter: "blur(12px)" }}
          transition={{ duration: 0.65 }}
        >
          <img className="onboarding-backdrop" src={community} alt="Community members" />
          <div className="onboarding-shade" />
          <div className="onboarding-top">
            <span className="wordmark">
              <span>
                C<span className="brand-accent">.</span>C<span className="brand-accent">.</span>NEWS
              </span>
            </span>
            <LanguagePicker />
          </div>
          <div className="onboarding-body">
            <AnimatePresence mode="wait">
              <motion.div
                key={stage}
                className={`onboarding-stage onboarding-stage-${stage}`}
                initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                {stage === "role" ? (
                  <div className="welcome-layout">
                    <section className="welcome-copy">
                      <p className="onboarding-eyebrow">{t("welcome")}</p>
                      <h1>{t("choose")}</h1>
                    </section>
                    <div className="welcome-art">
                      <img src={welcomeArt} alt="A newspaper, globe, and conversation symbol" />
                    </div>
                    <div className="role-choices">
                      <Button
                        className="role-choice"
                        variant="ghost"
                        onClick={() => {
                          sfx("mode");
                          setStage("signup");
                        }}
                      >
                        <span className="role-symbol">
                          <Users />
                        </span>
                        <span className="role-copy">
                          <strong>{t("civilian")}</strong>
                          <span>{t("civilhint")}</span>
                        </span>
                        <span className="role-arrow coral">
                          <ArrowRight />
                        </span>
                      </Button>
                      <Button
                        className="role-choice"
                        variant="ghost"
                        onClick={() => {
                          sfx("open");
                          sfx("open");
                          setStage("journalist");
                        }}
                      >
                        <span className="role-symbol">
                          <Newspaper />
                        </span>
                        <span className="role-copy">
                          <strong>{t("journalist")}</strong>
                          <span>{t("prohint")}</span>
                        </span>
                        <span className="role-arrow">
                          <ArrowRight />
                        </span>
                      </Button>
                    </div>
                  </div>
                ) : stage === "journalist" ? (
                  <div className="journalist-page">
                    <Button variant="ghost" size="sm" onClick={() => setStage("feed")}>
                      <ArrowLeft />
                      {t("back")}
                    </Button>
                    <span className="journalist-mark">
                      <Construction />
                    </span>
                    <p className="onboarding-eyebrow">C.C.NEWS · {t("journalist")}</p>
                    <h1>{t("journalist")}</h1>
                    <p className="journalist-copy">{t("maintenance")}</p>
                  </div>
                ) : (
                  <div className="auth-layout">
                    <div className="auth-art">
                      <img src={loginArt} alt="A sculptural C.C.NEWS newspaper" />
                    </div>
                    <section className="auth-content">
                      <Button
                        className="auth-back"
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          sfx("close");
                          setSignup(false);
                          setStage("feed");
                        }}
                      >
                        <ArrowLeft />
                        {t("back")}
                      </Button>
                      <h1>
                        {signup ? t("signup") : t("login")}
                        <span>.</span>
                      </h1>
                      <p className="auth-subtitle">{t("civilian")} · C.C.NEWS</p>
                      <div className="providers">
                        <Button
                          variant="outline"
                          className="social-login"
                          type="button"
                          disabled={busy}
                          onClick={() => void beginOAuth("google")}
                        >
                          <GoogleMark />
                          {t("google")}
                        </Button>
                        <Button
                          variant="outline"
                          className="social-login"
                          type="button"
                          disabled={busy}
                          onClick={() => void beginOAuth("apple")}
                        >
                          <AppleMark />
                          {t("apple")}
                        </Button>
                      </div>
                      <div className="auth-divider">
                        <span>
                          {t("email")} / {t("phone")}
                        </span>
                      </div>
                      <div className="segmented auth-methods">
                        <Button
                          variant="ghost"
                          className={!phone ? "selected" : ""}
                          type="button"
                          onClick={() => {
                            sfx("select");
                            setPhone(false);
                          }}
                        >
                          <AtSign />
                          {t("email")}
                        </Button>
                        <Button
                          variant="ghost"
                          className={phone ? "selected" : ""}
                          type="button"
                          onClick={() => {
                            sfx("select");
                            setPhone(true);
                          }}
                        >
                          <Phone />
                          {t("phone")}
                        </Button>
                      </div>
                      <form
                        className="auth-form"
                        onSubmit={(event) => void submitCredentials(event)}
                      >
                        {signup && (
                          <input
                            className="news-input"
                            placeholder={t("name")}
                            name="name"
                            required
                            autoComplete="name"
                          />
                        )}
                        {phone ? (
                          <div className="phone-fields">
                            <Button
                              className="country-code"
                              type="button"
                              variant="outline"
                              onClick={() => {
                                sfx("open");
                                setCountries(true);
                              }}
                            >
                              {country}
                            </Button>
                            <input
                              className="news-input min-w-0"
                              placeholder={t("phone")}
                              name="phone"
                              type="tel"
                              autoComplete="tel-national"
                              inputMode="tel"
                              required
                            />
                          </div>
                        ) : (
                          <input
                            className="news-input"
                            placeholder={t("email")}
                            name="email"
                            type="email"
                            required
                            autoComplete="email"
                          />
                        )}
                        <input
                          className="news-input"
                          placeholder={t("password")}
                          name="password"
                          type="password"
                          minLength={8}
                          required
                          autoComplete={signup ? "new-password" : "current-password"}
                        />
                        <Button type="submit" className="rounded-full" disabled={busy}>
                          {busy ? <LoaderCircle className="animate-spin" /> : t("continue")}
                        </Button>
                      </form>
                      {authError && (
                        <p className="auth-error" role="alert">
                          {authError}
                        </p>
                      )}
                      <Button
                        variant="link"
                        className="account-switch"
                        onClick={() => {
                          sfx("mode");
                          setSignup((current) => !current);
                        }}
                      >
                        {signup ? t("login") : t("signup")}
                      </Button>
                    </section>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
          {stage !== "journalist" && <p className="onboarding-footer">Worldwide News</p>}
          <Sheet open={countries} onClose={() => setCountries(false)} title={t("phone")}>
            {[
              "🇵🇱 +48",
              "🇫🇷 +33",
              "🇹🇳 +216",
              "🇲🇦 +212",
              "🇬🇧 +44",
              "🇺🇸 +1",
              "🇩🇪 +49",
              "🇸🇦 +966",
              "🇦🇪 +971",
            ].map((c) => (
              <Button
                variant="ghost"
                key={c}
                onClick={() => {
                  setCountry(c);
                  setCountries(false);
                }}
              >
                {c}
              </Button>
            ))}
          </Sheet>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function AppleMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path
        d="M16.365 1.43c0 1.14-.416 2.263-1.162 3.139-.867 1.018-2.282 1.798-3.67 1.7-.18-1.112.476-2.296 1.233-3.19.835-.994 2.291-1.73 3.599-1.649zM20.914 17.2c-.649 1.504-.96 2.176-1.796 3.502-1.166 1.849-2.809 4.155-4.842 4.174-1.808.016-2.275-1.18-4.73-1.167-2.455.012-2.97 1.187-4.778 1.17-2.033-.018-3.588-2.1-4.754-3.95-3.26-5.167-3.602-11.23-1.59-14.48 1.43-2.27 3.689-3.6 5.812-3.6 2.165 0 3.525 1.186 5.315 1.186 1.736 0 2.794-1.188 5.3-1.188 1.89 0 3.89 1.03 5.316 2.808-4.67 2.56-3.91 9.23.747 11.545z"
        transform="translate(1.5 0) scale(.9)"
      />
    </svg>
  );
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="google-mark">
      <path
        fill="#4285f4"
        d="M47.5 24.5c0-1.6-.1-3.1-.4-4.6H24v8.7h13.2a11.3 11.3 0 0 1-4.8 7.4l7.5 5.8c4.5-4.2 7.6-10.4 7.6-17.3Z"
      />
      <path
        fill="#34a853"
        d="M24 48c6.5 0 11.9-2.2 15.9-6.1l-7.5-5.8c-2.1 1.4-4.8 2.3-8.4 2.3-6.4 0-11.8-4.3-13.8-10.1l-7.8 6C6.3 42.3 14.5 48 24 48Z"
      />
      <path fill="#fbbc05" d="M10.2 28.3a14.4 14.4 0 0 1 0-8.6l-7.8-6a24 24 0 0 0 0 20.6l7.8-6Z" />
      <path
        fill="#ea4335"
        d="M24 9.5c3.6 0 6.8 1.2 9.3 3.6l6.9-6.9C36 2.3 30.5 0 24 0 14.5 0 6.3 5.7 2.4 13.7l7.8 6C12.2 13.8 17.6 9.5 24 9.5Z"
      />
    </svg>
  );
}
