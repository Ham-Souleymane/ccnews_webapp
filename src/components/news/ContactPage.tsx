import { useState } from "react";
import { Mail, Phone, Globe2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNews } from "@/lib/news/store";
import { Reveal } from "./Primitives";
import { AppConfig } from "@/lib/app-config";

export function ContactPage() {
  const { t, locale } = useNews();
  const dir = locale === "ar" ? "rtl" : "ltr";

  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSend = () => {
    if (!message.trim()) return;
    const subject = encodeURIComponent(`[C.C.NEWS] Message from ${name || "visitor"}`);
    const body = encodeURIComponent(`From: ${name}\n\n${message}`);
    window.location.href = `mailto:${AppConfig.contactEmail}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <Reveal className="account-page" dir={dir}>
      {/* Header */}
      <div className="settings-section">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            padding: "1rem 0 0.25rem",
          }}
        >
          <span
            className="bg-primary"
            style={{
              borderRadius: "50%",
              width: 44,
              height: 44,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Mail size={22} color="white" aria-hidden="true" />
          </span>
          <div>
            <h1 style={{ margin: 0, fontSize: "1.2rem", fontWeight: 700 }}>
              {t("contactUs")}
            </h1>
            <p style={{ margin: 0, fontSize: "0.82rem", opacity: 0.6 }}>
              {AppConfig.appName}
            </p>
          </div>
        </div>
      </div>

      {/* Direct contact info */}
      <section className="settings-section">
        <h2>{t("contactTitle")}</h2>
        <div className="settings-group">
          {/* Email */}
          <div className="settings-row">
            <Mail size={18} className="text-primary" aria-hidden="true" />
            <span className="settings-row-copy">
              <strong>{t("contactEmailLabel")}</strong>
              <small>
                <a
                  href={`mailto:${AppConfig.contactEmail}`}
                  className="text-primary"
                  style={{ textDecoration: "none" }}
                >
                  {AppConfig.contactEmail}
                </a>
              </small>
            </span>
          </div>

          {/* Phone */}
          <div className="settings-row">
            <Phone size={18} className="text-primary" aria-hidden="true" />
            <span className="settings-row-copy">
              <strong>{t("contactPhoneLabel")}</strong>
              <small>
                <a
                  href={`tel:${AppConfig.contactPhone.replace(/\s/g, "")}`}
                  className="text-primary"
                  style={{ textDecoration: "none" }}
                >
                  {AppConfig.contactPhone}
                </a>
              </small>
            </span>
          </div>

          {/* Website */}
          <div className="settings-row">
            <Globe2 size={18} className="text-primary" aria-hidden="true" />
            <span className="settings-row-copy">
              <strong>{t("website")}</strong>
              <small>
                <a
                  href={AppConfig.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary"
                  style={{ textDecoration: "none" }}
                >
                  {AppConfig.websiteUrl}
                </a>
              </small>
            </span>
          </div>
        </div>
      </section>

      {/* Contact form */}
      <section className="settings-section">
        <h2>{t("contactFormTitle")}</h2>
        <div className="settings-group">
          <div
            style={{
              padding: "1rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.75rem",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
              <label
                htmlFor="contact-name"
                style={{ fontSize: "0.82rem", fontWeight: 600, opacity: 0.7 }}
              >
                {t("contactFormName")}
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t("contactFormName")}
                style={{
                  borderRadius: "0.5rem",
                  border: "1.5px solid var(--border, #e5e7eb)",
                  padding: "0.5rem 0.75rem",
                  fontSize: "0.9rem",
                  background: "transparent",
                  color: "inherit",
                  outline: "none",
                  width: "100%",
                  boxSizing: "border-box",
                }}
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem" }}>
              <label
                htmlFor="contact-message"
                style={{ fontSize: "0.82rem", fontWeight: 600, opacity: 0.7 }}
              >
                {t("contactFormMessage")}
              </label>
              <textarea
                id="contact-message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t("contactFormMessage")}
                rows={4}
                style={{
                  borderRadius: "0.5rem",
                  border: "1.5px solid var(--border, #e5e7eb)",
                  padding: "0.5rem 0.75rem",
                  fontSize: "0.9rem",
                  background: "transparent",
                  color: "inherit",
                  outline: "none",
                  width: "100%",
                  resize: "vertical",
                  boxSizing: "border-box",
                  fontFamily: "inherit",
                }}
              />
            </div>
            <Button
              className="bg-primary text-white"
              onClick={handleSend}
              disabled={!message.trim() || sent}
              style={{ gap: "0.5rem", alignSelf: "flex-end" }}
            >
              <Send size={16} />
              {sent ? t("contactFormSent") : t("contactFormSend")}
            </Button>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
