export type AddressSuggestion = {
  address: string;
  lat: number;
  lng: number;
  city: string;
};

type PhotonProperties = {
  name?: string;
  housenumber?: string;
  street?: string;
  postcode?: string;
  city?: string;
  locality?: string;
  town?: string;
  village?: string;
  municipality?: string;
  country?: string;
};

type PhotonFeature = {
  properties?: PhotonProperties;
  geometry?: { coordinates?: unknown };
};

type PhotonResponse = { features?: PhotonFeature[] };

function toAddressSuggestion(feature: PhotonFeature): AddressSuggestion | null {
  const properties = feature.properties;
  const coordinates = feature.geometry?.coordinates;
  if (!properties || !Array.isArray(coordinates) || coordinates.length < 2) return null;

  const lng = Number(coordinates[0]);
  const lat = Number(coordinates[1]);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;

  const city =
    properties.city ??
    properties.locality ??
    properties.town ??
    properties.village ??
    properties.municipality ??
    "";
  const street = [properties.housenumber, properties.street].filter(Boolean).join(" ");
  const name = properties.name?.trim();
  const primary = street || (name && name !== city && name !== properties.country ? name : "");
  const address = [
    primary,
    [properties.postcode, city].filter(Boolean).join(" "),
    properties.country,
  ]
    .filter((part, index, parts) => part && parts.indexOf(part) === index)
    .join(", ");

  return address ? { address, lat, lng, city } : null;
}

async function readFeatures(url: URL, signal?: AbortSignal) {
  const response = await fetch(url, { headers: { Accept: "application/json" }, signal });
  if (!response.ok) throw new Error("Address search is unavailable.");
  const data = (await response.json()) as PhotonResponse;
  const seenAddresses = new Set<string>();
  return (data.features ?? [])
    .map(toAddressSuggestion)
    .filter((place): place is AddressSuggestion => {
      if (!place) return false;
      const key = place.address.toLowerCase();
      if (seenAddresses.has(key)) return false;
      seenAddresses.add(key);
      return true;
    });
}

export function searchAddresses(query: string, lang = "en", signal?: AbortSignal) {
  const url = new URL("https://photon.komoot.io/api/");
  url.searchParams.set("q", query);
  url.searchParams.set("limit", "7");
  url.searchParams.set("lang", lang);
  return readFeatures(url, signal);
}

export async function reverseAddress(lat: number, lng: number, lang = "en", signal?: AbortSignal) {
  const url = new URL("https://photon.komoot.io/reverse");
  url.searchParams.set("lat", String(lat));
  url.searchParams.set("lon", String(lng));
  url.searchParams.set("lang", lang);
  const [place] = await readFeatures(url, signal);
  return place ?? null;
}
