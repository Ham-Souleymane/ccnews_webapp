import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

export const supabaseConfigured = Boolean(url && key);
const browserStorage = () => {
  try {
    return typeof window === "undefined" ? undefined : window.localStorage;
  } catch {
    return undefined;
  }
};
const clientFetch: typeof fetch = (input, init) => {
  if (import.meta.env.DEV && typeof window !== "undefined" && url) {
    const upstream = new URL(url);
    const requestUrl = new URL(input instanceof Request ? input.url : input.toString());
    if (requestUrl.origin === upstream.origin) {
      const proxyUrl = new URL(window.location.origin);
      proxyUrl.pathname =
        requestUrl.pathname === "/rest/v1/news_posts"
          ? "/__supabase/posts"
          : `/__supabase${requestUrl.pathname}`;
      proxyUrl.search = requestUrl.search;
      const request = input instanceof Request ? new Request(proxyUrl, input) : proxyUrl;
      return fetch(request, init);
    }
  }
  return fetch(input, init);
};

const storage = browserStorage();

export const supabase = supabaseConfigured
  ? createClient(url, key, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        ...(storage ? { storage } : {}),
      },
      global: { fetch: clientFetch },
    })
  : null;
