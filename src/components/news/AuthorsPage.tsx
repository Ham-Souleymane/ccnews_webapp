import { Link } from "@tanstack/react-router";
import { ChevronRight, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNews } from "@/lib/news/store";
import { Avatar, Reveal } from "./Primitives";

export function AuthorsPage() {
  const { t, locale, people, me } = useNews();
  const dir = locale === "ar" ? "rtl" : "ltr";

  // Include the current user at the front, then all other people
  const allPeople = [me, ...people.filter((p) => p.id !== me.id)];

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
            <Users size={22} color="white" aria-hidden="true" />
          </span>
          <div>
            <h1 style={{ margin: 0, fontSize: "1.2rem", fontWeight: 700 }}>
              {t("authorsPublishers")}
            </h1>
            <p style={{ margin: 0, fontSize: "0.82rem", opacity: 0.6 }}>
              {t("authorsSubtitle")}
            </p>
          </div>
        </div>
      </div>

      {/* Authors list */}
      <section className="settings-section">
        <h2>{t("authorsTitle")}</h2>
        <div className="settings-group">
          {allPeople.length === 0 ? (
            <div className="settings-row" style={{ opacity: 0.5, justifyContent: "center" }}>
              <span>{t("empty")}</span>
            </div>
          ) : (
            allPeople.map((person, index) => {
              const displayName =
                person.name?.trim() || person.handle || "?";
              const bio = person.bio?.trim() || "";
              const city = person.city?.trim() || "";

              return (
                <Button
                  key={person.id}
                  asChild
                  variant="ghost"
                  className="settings-row"
                  style={{ height: "auto", padding: "0.75rem 1rem" }}
                >
                  <Link to="/people/$id" params={{ id: person.id }}>
                    <Avatar
                      index={index}
                      src={person.photo ?? null}
                      name={displayName}
                      fallback="initial"
                      size="md"
                    />
                    <span className="settings-row-copy" style={{ flex: 1 }}>
                      <strong>{displayName}</strong>
                      {(bio || city) && (
                        <small style={{ opacity: 0.65 }}>
                          {bio || city}
                        </small>
                      )}
                    </span>
                    <ChevronRight size={16} style={{ opacity: 0.4, flexShrink: 0 }} />
                  </Link>
                </Button>
              );
            })
          )}
        </div>
      </section>
    </Reveal>
  );
}
