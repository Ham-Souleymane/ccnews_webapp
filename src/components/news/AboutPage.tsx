import { Info, Globe2, Mail, MapPin, Building2 } from "lucide-react";
import { useNews } from "@/lib/news/store";
import { Reveal } from "./Primitives";
import { AppConfig } from "@/lib/app-config";

export function AboutPage() {
  const { t, locale } = useNews();
  const dir = locale === "ar" ? "rtl" : "ltr";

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
            <Info size={22} color="white" aria-hidden="true" />
          </span>
          <div>
            <h1 style={{ margin: 0, fontSize: "1.2rem", fontWeight: 700 }}>
              {t("aboutUs")}
            </h1>
            <p style={{ margin: 0, fontSize: "0.82rem", opacity: 0.6 }}>
              {AppConfig.appName}
            </p>
          </div>
        </div>
      </div>

      {/* Publisher / Ownership */}
      <section className="settings-section">
        <h2>{t("aboutOwner")}</h2>
        <div className="settings-group">
          <div className="settings-row" style={{ alignItems: "flex-start", flexDirection: "column", gap: "0.5rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <Building2 size={16} className="text-primary" aria-hidden="true" />
              <strong>{AppConfig.publisherName}</strong>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <MapPin size={16} className="text-primary" aria-hidden="true" />
              <span style={{ fontSize: "0.85rem", opacity: 0.7 }}>{AppConfig.companyAddress}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <Globe2 size={16} className="text-primary" aria-hidden="true" />
              <a
                href={AppConfig.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary"
                style={{ fontSize: "0.85rem" }}
              >
                {AppConfig.websiteUrl}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Mission */}
      <section className="settings-section">
        <h2>{t("aboutMission")}</h2>
        <div className="settings-group">
          <div className="settings-row" style={{ flexDirection: "column", alignItems: "flex-start" }}>
            <p style={{ margin: 0, lineHeight: 1.6, fontSize: "0.9rem" }}>
              {t("aboutContent")}
            </p>
          </div>
        </div>
      </section>

      {/* Content Sourcing */}
      <section className="settings-section">
        <h2>{t("aboutSourcing")}</h2>
        <div className="settings-group">
          <div className="settings-row" style={{ flexDirection: "column", alignItems: "flex-start" }}>
            <p style={{ margin: 0, lineHeight: 1.6, fontSize: "0.9rem" }}>
              {t("aboutSourcing")}
            </p>
          </div>
        </div>
      </section>

      {/* Corrections Policy */}
      <section className="settings-section">
        <h2>{t("aboutCorrections")}</h2>
        <div className="settings-group">
          <div className="settings-row" style={{ flexDirection: "column", alignItems: "flex-start" }}>
            <p style={{ margin: 0, lineHeight: 1.6, fontSize: "0.9rem" }}>
              {t("aboutCorrections")}{" "}
              <a
                href={`mailto:${AppConfig.contactEmail}`}
                className="text-primary"
              >
                {AppConfig.contactEmail}
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* Contact link */}
      <section className="settings-section">
        <div className="settings-group">
          <div className="settings-row" style={{ gap: "0.5rem" }}>
            <Mail size={16} className="text-primary" aria-hidden="true" />
            <a href={`mailto:${AppConfig.contactEmail}`} className="text-primary" style={{ fontSize: "0.9rem" }}>
              {AppConfig.contactEmail}
            </a>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
