import { useEffect, useRef, useState } from "react";
import { Map as MLMap, setWorkerUrl } from "maplibre-gl";
import mapWorkerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
import "maplibre-gl/dist/maplibre-gl.css";
import { motion } from "motion/react";
import { LoaderCircle, LocateFixed, MapPin, Search } from "lucide-react";
import { sfx } from "@/lib/sfx";
import { useNews } from "@/lib/news/store";
import { reverseAddress, searchAddresses, type AddressSuggestion } from "@/lib/news/address-search";

setWorkerUrl(mapWorkerUrl);

const STYLE = "https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json";

type Props = {
  lng: number;
  lat: number;
  onChange: (c: { lng: number; lat: number }) => void;
  onAddressChange?: (address: string) => void;
  className?: string;
};

/**
 * Drop-anchor picker: the map moves under a fixed pin. The pin lifts while the
 * map is in motion and lands with a ripple when the gesture settles.
 */
export default function LocationPicker({ lng, lat, onChange, onAddressChange, className }: Props) {
  const { locale, t } = useNews();
  const holder = useRef<HTMLDivElement>(null);
  const map = useRef<MLMap | null>(null);
  const userLocationRef = useRef<{ lng: number; lat: number } | null>(null);
  const centeredOnUser = useRef(false);
  const reverseController = useRef<AbortController | null>(null);
  const [moving, setMoving] = useState(false);
  const [ripple, setRipple] = useState(0);
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<AddressSuggestion[]>([]);
  const [searching, setSearching] = useState(false);
  const [userPoint, setUserPoint] = useState<{ x: number; y: number } | null>(null);
  const [locating, setLocating] = useState(false);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const onAddressChangeRef = useRef(onAddressChange);
  onAddressChangeRef.current = onAddressChange;

  useEffect(() => {
    const normalizedQuery = query.trim();
    if (normalizedQuery.length < 3) {
      setSuggestions([]);
      setSearching(false);
      return;
    }

    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      setSearching(true);
      void searchAddresses(normalizedQuery, locale, controller.signal)
        .then(setSuggestions)
        .catch((error: unknown) => {
          if (!(error instanceof DOMException && error.name === "AbortError")) {
            setSuggestions([]);
          }
        })
        .finally(() => setSearching(false));
    }, 300);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [locale, query]);

  useEffect(() => {
    if (!holder.current || map.current) return;
    const m = new MLMap({
      container: holder.current,
      style: STYLE,
      center: [lng, lat],
      zoom: 13.4,
      attributionControl: { compact: true },
      dragRotate: false,
      pitchWithRotate: false,
    });
    m.touchZoomRotate.disableRotation();
    m.on("movestart", () => setMoving(true));
    m.on("moveend", () => {
      setMoving(false);
      setRipple((r) => r + 1);
      sfx("pop");
      const c = m.getCenter();
      const coordinates = { lng: +c.lng.toFixed(5), lat: +c.lat.toFixed(5) };
      onChangeRef.current(coordinates);
      reverseController.current?.abort();
      const controller = new AbortController();
      reverseController.current = controller;
      void reverseAddress(coordinates.lat, coordinates.lng, locale, controller.signal)
        .then((place) => {
          if (place) {
            setQuery(place.address);
            onAddressChangeRef.current?.(place.address);
          }
        })
        .catch(() => {});
    });
    const updateUserPoint = () => {
      const userLocation = userLocationRef.current;
      if (!userLocation) return;
      const point = m.project([userLocation.lng, userLocation.lat]);
      setUserPoint({ x: point.x, y: point.y });
    };
    m.on("load", () => {
      updateUserPoint();
      const userLocation = userLocationRef.current;
      if (userLocation && centeredOnUser.current) {
        m.easeTo({ center: [userLocation.lng, userLocation.lat], zoom: 14, essential: true });
      }
    });
    m.on("move", updateUserPoint);
    m.on("resize", updateUserPoint);
    map.current = m;

    const ro = new ResizeObserver(() => m.resize());
    ro.observe(holder.current);
    const raf = requestAnimationFrame(() => m.resize());
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      reverseController.current?.abort();
      m.remove();
      map.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!navigator.geolocation) return;
    const watch = navigator.geolocation.watchPosition(
      ({ coords }) => {
        const next = { lng: +coords.longitude.toFixed(5), lat: +coords.latitude.toFixed(5) };
        userLocationRef.current = next;
        setUserPoint(map.current ? (() => {
          const point = map.current!.project([next.lng, next.lat]);
          return { x: point.x, y: point.y };
        })() : null);
        if (!centeredOnUser.current) {
          centeredOnUser.current = true;
          onChangeRef.current(next);
          if (map.current?.loaded()) {
            map.current.flyTo({ center: [next.lng, next.lat], zoom: 14, essential: true });
          }
        }
      },
      () => setLocating(false),
      { enableHighAccuracy: true, maximumAge: 30000, timeout: 12000 },
    );
    return () => navigator.geolocation.clearWatch(watch);
  }, []);

  const locateMe = () => {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setLocating(false);
        const next = { lng: +coords.longitude.toFixed(5), lat: +coords.latitude.toFixed(5) };
        userLocationRef.current = next;
        centeredOnUser.current = true;
        onChangeRef.current(next);
        map.current?.flyTo({ center: [next.lng, next.lat], zoom: 14, essential: true });
      },
      () => setLocating(false),
      { enableHighAccuracy: true, maximumAge: 30000, timeout: 12000 },
    );
  };

  const selectAddress = (place: AddressSuggestion) => {
    const next = { lng: place.lng, lat: place.lat };
    setQuery(place.address);
    setSuggestions([]);
    onChangeRef.current(next);
    onAddressChangeRef.current?.(place.address);
    map.current?.flyTo({ center: [place.lng, place.lat], zoom: 16, essential: true });
    sfx("select");
  };

  return (
    <div className={`location-picker ${className ?? ""}`} style={{ position: "relative", overflow: "hidden" }}>
      <div ref={holder} style={{ position: "absolute", inset: 0 }} />
      <div className="location-picker-search">
        <div className="location-picker-searchbox">
          <Search size={17} />
          <input
            aria-label={t("search")}
            autoComplete="off"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("search")}
          />
          {searching && <LoaderCircle className="animate-spin" size={16} />}
        </div>
        {suggestions.length > 0 && (
          <div className="location-picker-suggestions" role="listbox">
            {suggestions.map((place) => (
              <button
                type="button"
                key={`${place.address}:${place.lat}:${place.lng}`}
                role="option"
                onClick={() => selectAddress(place)}
              >
                <MapPin size={15} />
                <span>{place.address}</span>
              </button>
            ))}
          </div>
        )}
      </div>
      <button
        type="button"
        className="location-picker-locate"
        aria-label={t("location")}
        title={t("location")}
        disabled={locating}
        onClick={locateMe}
      >
        {locating ? <LoaderCircle className="animate-spin" size={19} /> : <LocateFixed size={19} />}
      </button>
      {userPoint && (
        <span
          className="picker-user-location"
          style={{ left: userPoint.x, top: userPoint.y }}
          aria-label={t("location")}
        />
      )}

      {/* fixed anchor */}
      <div className="pointer-events-none absolute inset-0 grid place-items-center">
        <div className="relative -translate-y-3">
          <motion.div
            animate={{ y: moving ? -16 : 0, scale: moving ? 1.06 : 1 }}
            transition={{ type: "spring", stiffness: 420, damping: 26 }}
            className="relative z-10 grid size-11 place-items-center rounded-full bg-primary text-primary-foreground"
            style={{ boxShadow: "var(--shadow-accent)" }}
          >
            <svg viewBox="0 0 24 24" className="size-5 fill-current">
              <path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
            </svg>
          </motion.div>
          <motion.span
            aria-hidden
            className="absolute left-1/2 z-0 h-4 w-px -translate-x-1/2 bg-foreground/45"
            style={{ top: 40 }}
            animate={{ scaleY: moving ? 1.9 : 1, opacity: moving ? 0.9 : 0.5 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
          />
          <motion.span
            key={ripple}
            aria-hidden
            className="absolute left-1/2 size-6 -translate-x-1/2 rounded-full border-2 border-primary/70"
            style={{ top: 52 }}
            initial={{ scale: 0.3, opacity: 0.9 }}
            animate={{ scale: 2.4, opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.span
            aria-hidden
            className="absolute left-1/2 size-2 -translate-x-1/2 rounded-full bg-foreground/60"
            style={{ top: 56 }}
            animate={{ scale: moving ? 0.6 : 1, opacity: moving ? 0.35 : 0.7 }}
          />
        </div>
      </div>

      {/* coordinate readout */}
      <motion.div
        animate={{ y: moving ? 4 : 0, opacity: moving ? 0.75 : 1 }}
        className="glass-ink pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between rounded-full px-4 py-2 text-[11px] font-bold"
      >
        <span>{moving ? "Drop the anchor…" : "Anchor set"}</span>
        <span className="num opacity-70">
          {lat.toFixed(4)}, {lng.toFixed(4)}
        </span>
      </motion.div>
    </div>
  );
}
