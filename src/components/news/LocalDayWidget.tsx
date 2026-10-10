import { useEffect, useState } from "react";
import {
  CalendarDays,
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSnow,
  CloudSun,
  MapPin,
  Sun,
} from "lucide-react";
import { useNews, type Locale, type Word } from "@/lib/news/store";

type PrayerName = "Fajr" | "Dhuhr" | "Asr" | "Maghrib" | "Isha";
type PrayerSchedule = Partial<Record<PrayerName, string>> & { timezone?: string };
type WeatherReading = { temperature: number; code: number };

const prayerNames: Record<Locale, Record<PrayerName, string>> = {
  fr: { Fajr: "Sobh", Dhuhr: "Dohr", Asr: "Asr", Maghrib: "Maghreb", Isha: "Icha" },
  en: { Fajr: "Fajr", Dhuhr: "Dhuhr", Asr: "Asr", Maghrib: "Maghrib", Isha: "Isha" },
  ar: { Fajr: "الفجر", Dhuhr: "الظهر", Asr: "العصر", Maghrib: "المغرب", Isha: "العشاء" },
};

const prayerOrder: PrayerName[] = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];

function localeTag(locale: Locale) {
  return locale === "fr" ? "fr-FR" : locale === "ar" ? "ar" : "en-GB";
}

function timeZoneCity(timeZone: string) {
  return timeZone.split("/").at(-1)?.replaceAll("_", " ") ?? "";
}

function weatherCopy(code: number, t: (key: Word) => string) {
  if (code === 0) return { label: t("weatherClear"), Icon: Sun };
  if (code <= 3) return { label: t("weatherCloudy"), Icon: CloudSun };
  if (code <= 48) return { label: t("weatherFog"), Icon: CloudFog };
  if (code <= 67 || (code >= 80 && code <= 82)) return { label: t("weatherRain"), Icon: CloudRain };
  if (code <= 77 || (code >= 85 && code <= 86)) return { label: t("weatherSnow"), Icon: CloudSnow };
  if (code >= 95) return { label: t("weatherStorm"), Icon: CloudLightning };
  return { label: t("weatherCloudy"), Icon: Cloud };
}

export function LocalDayWidget({ loading = false }: { loading?: boolean }) {
  const { locale, t, coordinates, locationStatus, requestLocation } = useNews();
  const [now, setNow] = useState(() => new Date());
  const [timeZone, setTimeZone] = useState(
    () => Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
  );
  const [place, setPlace] = useState("");
  const [weather, setWeather] = useState<WeatherReading | null>(null);
  const [prayers, setPrayers] = useState<PrayerSchedule | null>(null);
  const [dailyDataLoading, setDailyDataLoading] = useState(true);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!coordinates) return;
    let activeController: AbortController | null = null;
    let countryCode = "";
    const { latitude, longitude } = coordinates;
    const refreshData = async (resolvePlace = false) => {
      setDailyDataLoading(true);
      activeController?.abort();
      const controller = new AbortController();
      activeController = controller;

      if (resolvePlace) {
        const reverseUrl = new URL("https://api.bigdatacloud.net/data/reverse-geocode-client");
        reverseUrl.searchParams.set("latitude", String(latitude));
        reverseUrl.searchParams.set("longitude", String(longitude));
        reverseUrl.searchParams.set("localityLanguage", locale);
        try {
          const response = await fetch(reverseUrl, { signal: controller.signal });
          if (response.ok) {
            const result = (await response.json()) as {
              city?: string;
              locality?: string;
              principalSubdivision?: string;
              countryCode?: string;
            };
            setPlace(result.city || result.locality || result.principalSubdivision || "");
            countryCode = result.countryCode ?? "";
          }
        } catch {
          if (controller.signal.aborted) return;
        }
      }

      if (controller.signal.aborted) return;
      const method = countryCode === "FR" ? 12 : ["CA", "US"].includes(countryCode) ? 2 : 3;
      const weatherUrl = new URL("https://api.open-meteo.com/v1/forecast");
      weatherUrl.searchParams.set("latitude", String(latitude));
      weatherUrl.searchParams.set("longitude", String(longitude));
      weatherUrl.searchParams.set("current", "temperature_2m,weather_code");
      weatherUrl.searchParams.set("timezone", "auto");
      const prayerUrl = new URL("https://api.aladhan.com/v1/timings");
      prayerUrl.searchParams.set("latitude", String(latitude));
      prayerUrl.searchParams.set("longitude", String(longitude));
      prayerUrl.searchParams.set("method", String(method));

      const [weatherResult, prayerResult] = await Promise.allSettled([
        fetch(weatherUrl, { signal: controller.signal }).then(async (result) => {
          if (!result.ok) throw new Error("Weather unavailable");
          return (await result.json()) as {
            timezone?: string;
            current?: { temperature_2m?: number; weather_code?: number };
          };
        }),
        fetch(prayerUrl, { signal: controller.signal }).then(async (result) => {
          if (!result.ok) throw new Error("Prayer times unavailable");
          return (await result.json()) as {
            data?: { timings?: PrayerSchedule; meta?: { timezone?: string } };
          };
        }),
      ]);

      if (controller.signal.aborted) return;
      if (weatherResult.status === "fulfilled" && weatherResult.value.current) {
        const current = weatherResult.value.current;
        if (
          typeof current.temperature_2m === "number" &&
          typeof current.weather_code === "number"
        ) {
          setWeather({ temperature: current.temperature_2m, code: current.weather_code });
        }
        if (weatherResult.value.timezone) setTimeZone(weatherResult.value.timezone);
      }
      if (prayerResult.status === "fulfilled" && prayerResult.value.data?.timings) {
        const data = prayerResult.value.data;
        setPrayers({
          ...data.timings,
          ...(data.meta?.timezone ? { timezone: data.meta.timezone } : {}),
        });
        if (data.meta?.timezone) setTimeZone(data.meta.timezone);
      }
      setDailyDataLoading(false);
    };

    void refreshData(true);
    const refreshTimer = window.setInterval(() => void refreshData(), 15 * 60_000);
    const refreshWhenVisible = () => {
      if (document.visibilityState === "visible") void refreshData();
    };
    window.addEventListener("focus", refreshWhenVisible);
    document.addEventListener("visibilitychange", refreshWhenVisible);

    return () => {
      activeController?.abort();
      window.clearInterval(refreshTimer);
      window.removeEventListener("focus", refreshWhenVisible);
      document.removeEventListener("visibilitychange", refreshWhenVisible);
    };
  }, [coordinates, locale]);

  const format = (options: Intl.DateTimeFormatOptions, tag = localeTag(locale)) =>
    new Intl.DateTimeFormat(tag, { ...options, timeZone });
  const localTime = format({ hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(now);
  const localDate = format({
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(now);
  const hijriDate = format(
    { day: "numeric", month: "long" },
    `${localeTag(locale)}-u-ca-islamic-umalqura`,
  ).format(now);
  const locationName = place || timeZoneCity(timeZone) || t("localTime");
  const scheduleTimeZone = prayers?.timezone || timeZone;
  const clockParts = new Intl.DateTimeFormat("en-GB", {
    timeZone: scheduleTimeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const currentSeconds =
    (Number(clockParts.find((part) => part.type === "hour")?.value ?? 0) * 60 +
      Number(clockParts.find((part) => part.type === "minute")?.value ?? 0)) *
      60 +
    Number(clockParts.find((part) => part.type === "second")?.value ?? 0);
  const prayerEntries = prayerOrder.flatMap((name) => {
    const value = prayers?.[name];
    const match = value?.match(/(\d{1,2}):(\d{2})/);
    return match
      ? [
          {
            name,
            value: `${(match[1] ?? "0").padStart(2, "0")}:${match[2] ?? "00"}`,
            seconds: (Number(match[1] ?? 0) * 60 + Number(match[2] ?? 0)) * 60,
          },
        ]
      : [];
  });
  const nextPrayer =
    prayerEntries.find((prayer) => prayer.seconds > currentSeconds) ?? prayerEntries[0];
  const secondsToPrayer = nextPrayer
    ? (nextPrayer.seconds > currentSeconds ? nextPrayer.seconds : nextPrayer.seconds + 86_400) -
      currentSeconds
    : 0;
  const countdownHours = Math.floor(secondsToPrayer / 3600);
  const countdownMinutes = Math.floor((secondsToPrayer % 3600) / 60);
  const weatherDetails = weather ? weatherCopy(weather.code, t) : null;
  const WeatherIcon = weatherDetails?.Icon;
  const dailyDataPending =
    locationStatus === "pending" || (locationStatus === "granted" && dailyDataLoading);

  if (loading) {
    return (
      <section
        className="local-day-widget local-day-widget--loading"
        aria-label={t("dailyInfo")}
        aria-busy="true"
      >
        <div className="local-day-top" aria-hidden="true">
          <div className="local-day-clock">
            <span className="local-day-skeleton local-day-skeleton--label" />
            <span className="local-day-skeleton local-day-skeleton--time" />
            <span className="local-day-skeleton local-day-skeleton--date" />
          </div>
          <div className="local-day-place">
            <span className="local-day-skeleton local-day-skeleton--place" />
            <span className="local-day-skeleton local-day-skeleton--hijri" />
          </div>
        </div>
        <div className="local-day-bottom" aria-hidden="true">
          <div className="local-day-prayer">
            <span className="local-day-skeleton local-day-skeleton--prayer-label" />
            <span className="local-day-skeleton local-day-skeleton--prayer" />
          </div>
          <div className="local-day-weather">
            <span className="local-day-skeleton local-day-skeleton--weather-icon" />
            <span className="local-day-skeleton local-day-skeleton--weather" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="local-day-widget" aria-label={t("dailyInfo")} aria-busy={dailyDataPending}>
      <div className="local-day-top">
        <div className="local-day-clock">
          <span className="local-day-eyebrow">
            <span className="local-day-live-dot" />
            {t("localTime")}
          </span>
          <time className="local-day-time">{localTime}</time>
          <span className="local-day-date">{localDate}</span>
        </div>
        <div className="local-day-place">
          <MapPin aria-hidden="true" />
          <strong>{locationName}</strong>
          <span>
            <CalendarDays aria-hidden="true" />
            {hijriDate}
          </span>
        </div>
      </div>

      <div className="local-day-bottom">
        <div className="local-day-prayer">
          <span className="local-day-eyebrow">{t("nextPrayer")}</span>
          {nextPrayer ? (
            <div className="local-day-prayer-value">
              <strong>{prayerNames[locale][nextPrayer.name]}</strong>
              <span>{nextPrayer.value}</span>
              <small>
                {countdownHours} {t("hoursShort")} {countdownMinutes} {t("minutesShort")}
              </small>
            </div>
          ) : dailyDataPending ? (
            <span className="local-day-skeleton local-day-skeleton-prayer" aria-hidden="true" />
          ) : (
            <span className="local-day-unavailable">{t("prayerUnavailable")}</span>
          )}
        </div>
        <div className="local-day-weather">
          {weather && weatherDetails && WeatherIcon ? (
            <>
              <WeatherIcon aria-hidden="true" />
              <span>
                <strong>{Math.round(weather.temperature)}°</strong>
                <small>{weatherDetails.label}</small>
              </span>
            </>
          ) : dailyDataPending ? (
            <span className="local-day-skeleton local-day-skeleton-weather" aria-hidden="true" />
          ) : (
            <span className="local-day-unavailable" role="status">
              {locationStatus === "pending" ? t("loading") : t("weatherUnavailable")}
            </span>
          )}
        </div>
      </div>

      {locationStatus === "denied" && (
        <div className="local-day-hint" role="status">
          <span>{t("locationBlocked")}</span>
          <button type="button" onClick={requestLocation}>
            {t("retryLocation")}
          </button>
        </div>
      )}

      {prayerEntries.length > 0 && (
        <>
          <button
            type="button"
            className="local-day-toggle"
            aria-expanded={expanded}
            onClick={() => setExpanded((value) => !value)}
          >
            {t("prayerTimes")}
            <span aria-hidden="true">{expanded ? "−" : "+"}</span>
          </button>
          {expanded && (
            <div className="local-day-schedule">
              {prayerEntries.map((prayer) => (
                <div key={prayer.name}>
                  <span>{prayerNames[locale][prayer.name]}</span>
                  <strong>{prayer.value}</strong>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
