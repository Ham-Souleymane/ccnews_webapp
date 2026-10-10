import { lazy, Suspense, useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "@tanstack/react-router";
import type { Marker as MapMarker } from "maplibre-gl";
import mapWorkerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url";
import "maplibre-gl/dist/maplibre-gl.css";
import {
  Plus,
  Minus,
  MapPin,
  Calendar as CalendarIcon,
  Navigation,
  X,
  ArrowLeft,
  Search,
  SlidersHorizontal,
  ChevronDown,
  Trash2,
  ImagePlus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNews, community, type NewsEvent } from "@/lib/news/store";
import { IconButton, Sheet } from "./Primitives";
import { sfx } from "@/lib/sfx";
import { supabase } from "@/lib/news/supabase";
import { MapSkeleton } from "@/components/map/MapSkeleton";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
const LocationPicker = lazy(() => import("@/components/accountant/LocationPicker"));

function localDateTime(value: Date) {
  const part = (number: number) => String(number).padStart(2, "0");
  return `${value.getFullYear()}-${part(value.getMonth() + 1)}-${part(value.getDate())}T${part(value.getHours())}:${part(value.getMinutes())}`;
}

function withDateAndTime(day: Date, current: string) {
  const selected = new Date(day);
  const previous = current ? new Date(current) : new Date();
  selected.setHours(previous.getHours(), previous.getMinutes(), 0, 0);
  return localDateTime(selected);
}

function dayStart(value: Date) {
  return new Date(value.getFullYear(), value.getMonth(), value.getDate());
}

const WORLD_CENTER: [number, number] = [0, 20];
const MAP_STYLE = "https://basemaps.cartocdn.com/gl/voyager-gl-style/style.json";

function eventMarkerContent(event: NewsEvent) {
  const element = document.createElement("button");
  element.type = "button";
  element.className = "event-pin";
  element.setAttribute("aria-label", event.title);
  const anchor = document.createElement("span");
  anchor.className = "event-anchor";
  const image = document.createElement("img");
  image.src = event.image || community;
  image.alt = "";
  anchor.append(image);
  const label = document.createElement("span");
  label.className = "event-anchor-label";
  const title = document.createElement("strong");
  title.textContent = event.title;
  const category = document.createElement("small");
  category.textContent = event.category;
  label.append(title, category);
  element.append(anchor, label);
  return element;
}

export function EventMap() {
  const {
    t,
    locale,
    events,
    refresh,
    me,
    notify,
    authReady,
    coordinates,
    locationStatus,
    setAuthPromptOpen,
  } = useNews();
  const mapEl = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<import("maplibre-gl").Map | null>(null);
  const maplibreRef = useRef<typeof import("maplibre-gl") | null>(null);
  const eventMarkers = useRef<Record<string, MapMarker>>({});
  const markerElements = useRef<Record<string, HTMLButtonElement>>({});
  const userMarker = useRef<MapMarker | null>(null);
  const selectEventRef = useRef<(id: string) => void>(() => {});
  const [selected, setSelected] = useState("");
  const [create, setCreate] = useState(false);
  const [locationPicker, setLocationPicker] = useState(false);
  const [title, setTitle] = useState("");
  const [location, setLocation] = useState("");
  const [locationCoordinates, setLocationCoordinates] = useState({ lng: 0, lat: 0 });
  const [date, setDate] = useState("");
  const [end, setEnd] = useState("");
  const [datePicker, setDatePicker] = useState<"start" | "end" | null>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [coverPreview, setCoverPreview] = useState("");
  const coverInput = useRef<HTMLInputElement>(null);
  const [category, setCategory] = useState("Culture");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("");
  const [filters, setFilters] = useState(false);
  const [realMap, setRealMap] = useState(false);
  const [mapError, setMapError] = useState(false);
  const [points, setPoints] = useState<Record<string, { x: number; y: number }>>({});
  const userLocationRef = useRef<[number, number] | null>(null);
  if (coordinates) userLocationRef.current = [coordinates.longitude, coordinates.latitude];
  const centeredOnUser = useRef(false);
  const fittedEvents = useRef(false);
  const live = events.filter(
    (e) =>
      (!e.end || e.end > Date.now()) &&
      e.title.toLowerCase().includes(query.toLowerCase()) &&
      (!filter || e.category === filter),
  );
  const event = live.find((e) => e.id === selected);
  const eventPoint = event ? points[event.id] : undefined;
  const mapWidth = mapEl.current?.clientWidth ?? 400;
  const mapHeight = mapEl.current?.clientHeight ?? 700;
  const popupAbove = (eventPoint?.y ?? 300) > 190;
  const popupHalfWidth = Math.min(140, Math.max(0, (mapWidth - 24) / 2));
  const eventPopupStyle = event
    ? ({
        "--event-popup-x": `${Math.max(
          popupHalfWidth + 12,
          Math.min(eventPoint?.x ?? mapWidth / 2, mapWidth - popupHalfWidth - 12),
        )}px`,
        "--event-popup-y": `${popupAbove ? (eventPoint?.y ?? 300) - 88 : (eventPoint?.y ?? 300) + 88}px`,
        "--event-popup-transform": popupAbove ? "translate(-50%, -100%)" : "translate(-50%, 0)",
      } as CSSProperties)
    : undefined;
  const coords = (e: NewsEvent): [number, number] | null => {
    const longitude = e.longitude;
    const latitude = e.latitude;
    if (
      typeof longitude !== "number" ||
      typeof latitude !== "number" ||
      !Number.isFinite(longitude) ||
      !Number.isFinite(latitude) ||
      longitude < -180 ||
      longitude > 180 ||
      latitude < -90 ||
      latitude > 90
    ) {
      return null;
    }
    return [longitude, latitude];
  };
  const locatedEvents = live.filter((item) => coords(item) !== null);
  const eventsRef = useRef(locatedEvents);
  eventsRef.current = locatedEvents;
  selectEventRef.current = (id) => {
    const selectedEvent = eventsRef.current.find((item) => item.id === id);
    if (!selectedEvent) return;
    setSelected(id);
    sfx("select");
    const target = coords(selectedEvent);
    const map = mapInstance.current;
    if (!target || !map) return;
    map.easeTo({ center: target, zoom: 13, duration: 700 });
  };
  useEffect(() => {
    let dispose: (() => void) | undefined;
    let cancelled = false;
    import("maplibre-gl")
      .then((maplibre) => {
        if (cancelled || !mapEl.current) return;
        maplibreRef.current = maplibre;
        maplibre.setWorkerUrl(mapWorkerUrl);
        const map = new maplibre.Map({
          container: mapEl.current,
          style: MAP_STYLE,
          center: userLocationRef.current ?? WORLD_CENTER,
          zoom: userLocationRef.current ? 12.8 : 1.8,
          attributionControl: { compact: true },
          dragRotate: false,
          pitchWithRotate: false,
        });
        map.touchZoomRotate.disableRotation();
        mapInstance.current = map;
        const heatFeatures = () =>
          eventsRef.current.flatMap((item) => {
            const position = coords(item);
            return position
              ? [{
                  type: "Feature" as const,
                  geometry: { type: "Point" as const, coordinates: position },
                  properties: {},
                }]
              : [];
          });
        const project = () => {
          const next: Record<string, { x: number; y: number }> = {};
          eventsRef.current.forEach((e) => {
            const position = coords(e);
            if (!position) return;
            const p = map.project(position);
            next[e.id] = { x: p.x, y: p.y };
          });
          setPoints(next);
        };
        const initializeMap = () => {
          if (map.getSource("event-heat")) return;
          map.addSource("event-heat", {
            type: "geojson",
            data: { type: "FeatureCollection", features: heatFeatures() },
          });
          const firstSymbolLayer = map
            .getStyle()
            .layers?.find((layer) => layer.type === "symbol")?.id;
          map.addLayer(
            {
              id: "event-heat",
              type: "heatmap",
              source: "event-heat",
              maxzoom: 20,
              paint: {
                "heatmap-weight": 1,
                "heatmap-intensity": ["interpolate", ["linear"], ["zoom"], 0, 0.8, 15, 2.5],
                "heatmap-radius": [
                  "interpolate",
                  ["linear"],
                  ["zoom"],
                  0,
                  6,
                  6,
                  18,
                  10,
                  38,
                  14,
                  64,
                  17,
                  78,
                ],
                "heatmap-opacity": 0.82,
                "heatmap-color": [
                  "interpolate",
                  ["linear"],
                  ["heatmap-density"],
                  0,
                  "rgba(42, 211, 207, 0)",
                  0.04,
                  "#35d6cd",
                  0.1,
                  "#8ee84d",
                  0.2,
                  "#ffe34d",
                  0.34,
                  "#ff9148",
                  1,
                  "#df55c7",
                ],
              },
            },
            firstSymbolLayer,
          );
          setRealMap(true);
          project();
          const currentLocation = userLocationRef.current;
          if (currentLocation && !centeredOnUser.current) {
            centeredOnUser.current = true;
            map.easeTo({ center: currentLocation, zoom: 14, duration: 900 });
          } else if (!currentLocation && eventsRef.current.length) {
            const firstPosition = coords(eventsRef.current[0]!);
            if (firstPosition) {
              const bounds = eventsRef.current.reduce((result, item) => {
                const position = coords(item);
                return position ? result.extend(position) : result;
              }, new maplibre.LngLatBounds(firstPosition, firstPosition));
              map.fitBounds(bounds, { padding: 70, maxZoom: 13, duration: 700 });
              fittedEvents.current = true;
            }
          }
        };
        map.on("style.load", initializeMap);
        map.on("load", initializeMap);
        map.on("move", project);
        map.on("resize", project);
        map.on("error", () => setMapError(true));
        dispose = () => {
          Object.values(eventMarkers.current).forEach((marker) => marker.remove());
          eventMarkers.current = {};
          markerElements.current = {};
          userMarker.current?.remove();
          userMarker.current = null;
          mapInstance.current = null;
          map.remove();
        };
      })
      .catch(() => setMapError(true));
    return () => {
      cancelled = true;
      dispose?.();
    };
  }, []);
  useEffect(() => {
    if (!coordinates || !realMap) return;
    const next: [number, number] = [coordinates.longitude, coordinates.latitude];
    userLocationRef.current = next;
    const map = mapInstance.current;
    if (map?.loaded()) {
      if (!userMarker.current) {
        const element = document.createElement("span");
        element.className = "map-user-location";
        element.setAttribute("aria-label", t("location"));
        userMarker.current = new maplibre.Marker({ element, anchor: "center" }).setLngLat(next).addTo(map);
      } else {
        userMarker.current.setLngLat(next);
      }
      if (!centeredOnUser.current) {
        centeredOnUser.current = true;
        map.easeTo({ center: next, zoom: 14, duration: 900 });
      }
    }
  }, [coordinates, realMap, t]);
  useEffect(() => {
    if (!mapInstance.current || !realMap) return;
    const maplibre = maplibreRef.current;
    if (!maplibre) return;
    const map = mapInstance.current;
    const heatSource = map.getSource("event-heat") as
      | import("maplibre-gl").GeoJSONSource
      | undefined;
    heatSource?.setData({
      type: "FeatureCollection",
      features: locatedEvents.flatMap((item) => {
        const position = coords(item);
        return position
          ? [{
              type: "Feature" as const,
              geometry: { type: "Point" as const, coordinates: position },
              properties: {},
            }]
          : [];
      }),
    });
    const nextIds = new Set(locatedEvents.map((item) => item.id));
    Object.entries(eventMarkers.current).forEach(([id, marker]) => {
      if (nextIds.has(id)) return;
      marker.remove();
      delete eventMarkers.current[id];
      delete markerElements.current[id];
    });
    locatedEvents.forEach((item) => {
      const position = coords(item);
      if (!position) return;
      const existing = eventMarkers.current[item.id];
      if (existing) {
        existing.setLngLat(position);
        const element = markerElements.current[item.id];
        element?.setAttribute("aria-label", item.title);
        const image = element?.querySelector("img");
        if (image) image.src = item.image || community;
        const title = element?.querySelector("strong");
        if (title) title.textContent = item.title;
        const category = element?.querySelector("small");
        if (category) category.textContent = item.category;
        return;
      }
      const element = eventMarkerContent(item);
      element.addEventListener("click", (event) => {
        event.stopPropagation();
        selectEventRef.current(item.id);
      });
      const marker = new maplibre.Marker({
        element,
        anchor: "bottom",
      }).setLngLat(position).addTo(map);
      eventMarkers.current[item.id] = marker;
      markerElements.current[item.id] = element;
    });
    if (!userLocationRef.current && !fittedEvents.current && locatedEvents.length) {
      const firstPosition = coords(locatedEvents[0]!);
      if (firstPosition) {
        const bounds = locatedEvents.reduce((result, item) => {
          const position = coords(item);
          return position ? result.extend(position) : result;
        }, new maplibre.LngLatBounds(firstPosition, firstPosition));
        map.fitBounds(bounds, { padding: 70, maxZoom: 13, duration: 700 });
        fittedEvents.current = true;
      }
    }
    const next: Record<string, { x: number; y: number }> = {};
    locatedEvents.forEach((item) => {
      const position = coords(item);
      if (!position) return;
      const point = map.project(position);
      next[item.id] = { x: point.x, y: point.y };
    });
    setPoints(next);
  }, [events, filter, query, realMap]);
  useEffect(() => {
    Object.entries(markerElements.current).forEach(([id, element]) =>
      element.classList.toggle("active", id === selected),
    );
  }, [selected, realMap]);
  const locate = () => {
    const centerOn = (position: [number, number]) => {
      userLocationRef.current = position;
      setSelected("");
      const map = mapInstance.current;
      const maplibre = maplibreRef.current;
      if (!map?.loaded() || !maplibre) return;
      centeredOnUser.current = true;
      if (!userMarker.current) {
        const element = document.createElement("span");
        element.className = "map-user-location";
        element.setAttribute("aria-label", t("location"));
        userMarker.current = new maplibre.Marker({ element, anchor: "center" })
          .setLngLat(position)
          .addTo(map);
      } else {
        userMarker.current.setLngLat(position);
      }
      map.easeTo({ center: position, zoom: 14, duration: 900 });
    };
    if (!navigator.geolocation) {
      if (coordinates) centerOn([coordinates.longitude, coordinates.latitude]);
      else notify(locationStatus === "denied" ? t("locationBlocked") : t("prayerUnavailable"));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      ({ coords: position }) => centerOn([position.longitude, position.latitude]),
      () => {
        if (coordinates) centerOn([coordinates.longitude, coordinates.latitude]);
        else notify(locationStatus === "denied" ? t("locationBlocked") : t("prayerUnavailable"));
      },
      { enableHighAccuracy: true, maximumAge: 0, timeout: 15_000 },
    );
  };
  useEffect(() => {
    if (!coordinates || location) return;
    setLocationCoordinates({ lng: coordinates.longitude, lat: coordinates.latitude });
  }, [coordinates, location]);
  return (
    <div className="events-page">
      <div className="event-map">
        <div
          ref={mapEl}
          className="real-map"
          style={{ position: "absolute", inset: 0, height: "100%", width: "100%" }}
        />
        {!realMap && authReady && <MapSkeleton />}
        <div className="map-toolbar">
          <div className="map-search-row">
            <Button asChild variant="ghost" size="icon">
              <Link to="/" aria-label={t("back")} onClick={() => sfx("close")}>
                <ArrowLeft />
              </Link>
            </Button>
            <div className="map-search">
              <Search size={17} />
              <input
                aria-label={t("search")}
                placeholder={t("search")}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <IconButton
              label={t("location")}
              onClick={() => {
                sfx("select");
                locate();
              }}
            >
              <Navigation />
            </IconButton>
          </div>
          <div className="map-tool-row">
            <Button
              variant="secondary"
              onClick={() => {
                setFilters(true);
                sfx("open");
              }}
            >
              <SlidersHorizontal size={15} />
              {filter || t("all")}
              <ChevronDown size={13} />
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                setCreate(true);
                sfx("open");
              }}
            >
              <Plus size={15} />
              {t("event")}
            </Button>
          </div>
          {mapError && !realMap && <p className="map-status">{t("mapPreview")}</p>}
        </div>
        <div className="map-controls">
          <IconButton
            label="Zoom +"
            onClick={() => {
              const around = event ? coords(event) ?? undefined : undefined;
              mapInstance.current?.zoomIn({ around });
            }}
          >
            <Plus />
          </IconButton>
          <IconButton
            label="Zoom −"
            onClick={() => {
              const around = event ? coords(event) ?? undefined : undefined;
              mapInstance.current?.zoomOut({ around });
            }}
          >
            <Minus />
          </IconButton>
        </div>
        {event && (
          <div className="map-event-preview" style={eventPopupStyle}>
            <IconButton label={t("close")} onClick={() => setSelected("")}>
              <X />
            </IconButton>
            <div>
              <small>{event.category}</small>
              <h2>{event.title}</h2>
              <p>
                <MapPin size={14} />
                {event.location}
              </p>
              <p>
                <CalendarIcon size={14} />
                {new Date(event.date).toLocaleString(
                  locale === "ar" ? "ar" : locale === "en" ? "en-GB" : "fr-FR",
                  { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" },
                )}
              </p>
              <Button
                className="w-full mt-3 rounded-full"
                variant={event.joined ? "secondary" : "default"}
                onClick={async () => {
                  if (!me.id) {
                    setAuthPromptOpen(true);
                    return;
                  }
                  if (!supabase) return;
                  const request = event.joined
                    ? supabase
                        .from("news_event_attendees")
                        .delete()
                        .eq("event_id", event.id)
                        .eq("user_id", me.id)
                    : supabase
                        .from("news_event_attendees")
                        .insert({ event_id: event.id, user_id: me.id });
                  const { error } = await request;
                  if (error) notify(error.message);
                  else {
                    sfx("bloom");
                    await refresh();
                  }
                }}
              >
                {event.joined ? "✓ " : ""}
                {event.joined ? t("joined") : t("join")}
              </Button>
              {event.author === me.id && (
                <Button
                  variant="ghost"
                  className="w-full mt-2"
                  onClick={async () => {
                    if (!supabase) return;
                    const { error } = await supabase
                      .from("news_events")
                      .delete()
                      .eq("id", event.id);
                    if (error) notify(error.message);
                    else {
                      await refresh();
                      setSelected("");
                      sfx("close");
                    }
                  }}
                >
                  <Trash2 size={15} />
                  {t("delete")}
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
      <Sheet open={filters} onClose={() => setFilters(false)} title={t("events")}>
        {["", "Culture", "Rencontre", "Communauté"].map((c) => (
          <Button
            variant={filter === c ? "secondary" : "ghost"}
            key={c}
            onClick={() => {
              setFilter(c);
              setFilters(false);
              sfx("tick");
            }}
          >
            {c || t("all")}
          </Button>
        ))}
      </Sheet>
      <Sheet
        open={create}
        onClose={() => setCreate(false)}
        title={t("newEvent")}
        className="event-create-sheet"
      >
        <form
          className="grid gap-4"
          onSubmit={async (e) => {
            e.preventDefault();
            if (!supabase || !me.id) return;
            if (!date) {
              notify(t("chooseDate"));
              return;
            }
            if (!location) {
              setLocationPicker(true);
              return;
            }
            const { lng: longitude, lat: latitude } = locationCoordinates;
            let imageUrl: string | null = null;
            if (coverFile) {
              const path = `${me.id}/events/${crypto.randomUUID()}-${coverFile.name.replace(/[^\w.-]/g, "-")}`;
              const { error: uploadError } = await supabase.storage
                .from("news-media")
                .upload(path, coverFile, { contentType: coverFile.type, upsert: false });
              if (uploadError) {
                notify(uploadError.message);
                return;
              }
              imageUrl = supabase.storage.from("news-media").getPublicUrl(path).data.publicUrl;
            }
            const { error } = await supabase.from("news_events").insert({
              author_id: me.id,
              title: title.trim(),
              location,
              latitude,
              longitude,
              category,
              image_url: imageUrl,
              starts_at: new Date(date).toISOString(),
              ends_at: end ? new Date(end).toISOString() : null,
            });
            if (error) {
              notify(error.message);
              return;
            }
            await refresh();
            setSelected("");
            setCreate(false);
            setTitle("");
            setCoverFile(null);
            setCoverPreview("");
            sfx("success");
          }}
        >
          <input
            required
            className="news-input"
            placeholder={t("title")}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <Button type="button" variant="outline" onClick={() => setLocationPicker(true)}>
            <MapPin />
            {location || t("selectLocation")}
          </Button>
          <input
            ref={coverInput}
            type="file"
            accept="image/*"
            hidden
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (!file) return;
              setCoverFile(file);
              setCoverPreview(URL.createObjectURL(file));
              event.target.value = "";
            }}
          />
          <Button type="button" variant="outline" onClick={() => coverInput.current?.click()}>
            <ImagePlus />
            {coverFile?.name || t("upload")}
          </Button>
          {coverPreview && <img className="composer-media" src={coverPreview} alt="" />}
          <div className="segmented">
            {["Culture", "Rencontre", "Communauté"].map((c) => (
              <Button
                variant="ghost"
                key={c}
                className={category === c ? "selected" : ""}
                type="button"
                onClick={() => setCategory(c)}
              >
                {c}
              </Button>
            ))}
          </div>
          <div className="event-date-field">
            <span>{t("start")}</span>
            <div className="event-date-controls">
              <Popover
                open={datePicker === "start"}
                onOpenChange={(open) => setDatePicker(open ? "start" : null)}
              >
                <PopoverTrigger asChild>
                  <Button type="button" variant="outline" className="event-date-trigger">
                    <CalendarIcon size={17} />
                    {date
                      ? new Date(date).toLocaleDateString(
                          locale === "ar" ? "ar" : locale === "en" ? "en-US" : "fr-FR",
                          { day: "numeric", month: "long", year: "numeric" },
                        )
                      : t("chooseDate")}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="event-date-popover" align="start">
                  <Calendar
                    mode="single"
                    selected={date ? new Date(date) : undefined}
                    disabled={{ before: dayStart(new Date()) }}
                    onSelect={(selected) => {
                      if (!selected) return;
                      const next = withDateAndTime(selected, date);
                      setDate(next);
                      if (end && new Date(end) < new Date(next)) setEnd("");
                      setDatePicker(null);
                    }}
                  />
                </PopoverContent>
              </Popover>
              <input
                aria-label={t("time")}
                className="event-date-time"
                type="time"
                required
                disabled={!date}
                value={date.slice(11, 16)}
                onChange={(e) => {
                  if (date && e.target.value) setDate(`${date.slice(0, 11)}${e.target.value}`);
                }}
              />
            </div>
          </div>
          <div className="event-date-field">
            <span>{t("end")}</span>
            <div className="event-date-controls">
              <Popover
                open={datePicker === "end"}
                onOpenChange={(open) => setDatePicker(open ? "end" : null)}
              >
                <PopoverTrigger asChild>
                  <Button type="button" variant="outline" className="event-date-trigger">
                    <CalendarIcon size={17} />
                    {end
                      ? new Date(end).toLocaleDateString(
                          locale === "ar" ? "ar" : locale === "en" ? "en-US" : "fr-FR",
                          { day: "numeric", month: "long", year: "numeric" },
                        )
                      : t("chooseDate")}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="event-date-popover" align="start">
                  <Calendar
                    mode="single"
                    selected={end ? new Date(end) : undefined}
                    disabled={{ before: dayStart(date ? new Date(date) : new Date()) }}
                    onSelect={(selected) => {
                      if (!selected) return;
                      setEnd(withDateAndTime(selected, end || date));
                      setDatePicker(null);
                    }}
                  />
                </PopoverContent>
              </Popover>
              <input
                aria-label={`${t("time")} (${t("end")})`}
                className="event-date-time"
                type="time"
                disabled={!end}
                min={
                  date && end.slice(0, 10) === date.slice(0, 10) ? date.slice(11, 16) : undefined
                }
                value={end.slice(11, 16)}
                onChange={(e) => {
                  if (end && e.target.value) setEnd(`${end.slice(0, 11)}${e.target.value}`);
                }}
              />
            </div>
          </div>
          <Button type="submit">{t("publish")}</Button>
        </form>
      </Sheet>
      <Sheet
        open={locationPicker}
        onClose={() => setLocationPicker(false)}
        title={t("selectLocation")}
        keyboardAware
        className="event-location-picker-sheet"
      >
        <Suspense fallback={<div className="h-[300px] animate-pulse rounded-2xl bg-secondary" />}>
          <LocationPicker
            lng={locationCoordinates.lng}
            lat={locationCoordinates.lat}
            onChange={setLocationCoordinates}
            onAddressChange={setLocation}
            className="h-[300px] rounded-2xl"
          />
        </Suspense>
        <input
          className="news-input"
          value={location}
          onChange={(event) => setLocation(event.target.value)}
          placeholder={`${t("location")} (optional name)`}
        />
        <Button
          onClick={() => {
            if (!location.trim()) {
              setLocation(
                `${locationCoordinates.lat.toFixed(5)}, ${locationCoordinates.lng.toFixed(5)}`,
              );
            }
            setLocationPicker(false);
          }}
        >
          <MapPin />
          {t("save")}
        </Button>
      </Sheet>
    </div>
  );
}
