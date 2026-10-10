// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { loadEnv } from "vite";

const supabaseUrl = loadEnv("development", process.cwd(), "VITE_").VITE_SUPABASE_URL;

export default defineConfig({
  nitro: { preset: "netlify" },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  vite: {
    // maplibre-gl ships its own web worker; letting Vite pre-bundle it breaks
    // the worker request in dev and the canvas never initialises.
    optimizeDeps: { exclude: ["maplibre-gl"] },
    ...(supabaseUrl
      ? {
          server: {
            proxy: {
              "/__supabase": {
                target: supabaseUrl,
                changeOrigin: true,
                rewrite: (path: string) =>
                  path.startsWith("/__supabase/posts")
                    ? path.replace("/__supabase/posts", "/rest/v1/news_posts")
                    : path.replace(/^\/__supabase/, ""),
              },
            },
          },
        }
      : {}),
  },
});
