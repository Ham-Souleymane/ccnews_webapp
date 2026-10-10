import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useNavigate,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { NewsProvider } from "@/lib/news/store";
import { NewsShell } from "@/components/news/Shell";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}
function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error instanceof Error ? error : new Error(String(error)), {
      boundary: "tanstack_root_error_component",
    });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            onClick={(event) => {
              event.preventDefault();
              void router.navigate({ to: "/", replace: true });
            }}
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "C.C.NEWS — L’actualité, ensemble" },
      {
        name: "description",
        content:
          "Actualités citoyennes, histoires locales et rencontres. Français, العربية, English.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Instrument+Serif&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Noto+Sans+Arabic:wght@400;500;600;700&family=Noto+Color+Emoji&display=swap",
      },
      { rel: "preconnect", href: "https://basemaps.cartocdn.com", crossOrigin: "anonymous" },
      { rel: "dns-prefetch", href: "https://basemaps.cartocdn.com" },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const navigate = useNavigate();
  const path = useRouterState({ select: (state) => state.location.pathname });
  const isIntroRoute = ["/intro", "/language", "/onboarding", "/location"].includes(path);
  useEffect(() => {
    const root = document.documentElement;
    const viewport = window.visualViewport;
    let visibilityTimer = 0;
    const keepFocusedFieldVisible = () => {
      const active = document.activeElement;
      if (!(active instanceof HTMLElement) || !active.matches("input, textarea, [contenteditable='true']")) {
        return;
      }
      const visibleTop = viewport?.offsetTop ?? 0;
      const visibleBottom = visibleTop + (viewport?.height ?? window.innerHeight);
      const bounds = active.getBoundingClientRect();
      const delta = bounds.bottom > visibleBottom - 16
        ? bounds.bottom - visibleBottom + 24
        : bounds.top < visibleTop + 8
          ? bounds.top - visibleTop - 8
          : 0;
      if (!delta) return;
      let container = active.parentElement;
      while (container && container !== document.body) {
        const overflowY = getComputedStyle(container).overflowY;
        if (/(auto|scroll)/.test(overflowY) && container.scrollHeight > container.clientHeight) {
          container.scrollBy({ top: delta, behavior: "auto" });
          return;
        }
        container = container.parentElement;
      }
      window.scrollBy({ top: delta, behavior: "auto" });
    };
    const scheduleVisibilityCheck = (delay = 80) => {
      window.clearTimeout(visibilityTimer);
      visibilityTimer = window.setTimeout(keepFocusedFieldVisible, delay);
    };
    const handleFocusIn = () => scheduleVisibilityCheck(220);
    const updateViewport = () => {
      const height = Math.round(viewport?.height ?? window.innerHeight);
      const top = Math.round(viewport?.offsetTop ?? 0);
      root.style.setProperty("--app-viewport-height", `${height}px`);
      root.style.setProperty("--app-viewport-top", `${top}px`);
      scheduleVisibilityCheck();
    };

    updateViewport();
    viewport?.addEventListener("resize", updateViewport);
    viewport?.addEventListener("scroll", updateViewport);
    window.addEventListener("resize", updateViewport);
    document.addEventListener("focusin", handleFocusIn);
    return () => {
      window.clearTimeout(visibilityTimer);
      viewport?.removeEventListener("resize", updateViewport);
      viewport?.removeEventListener("scroll", updateViewport);
      window.removeEventListener("resize", updateViewport);
      document.removeEventListener("focusin", handleFocusIn);
      root.style.removeProperty("--app-viewport-height");
      root.style.removeProperty("--app-viewport-top");
    };
  }, []);
  useEffect(() => {
    if (isIntroRoute) {
      return;
    }
    let completed = false;
    try {
      completed = window.localStorage.getItem("ccnews.intro-complete") === "true";
    } catch {
      completed = false;
    }
    if (!completed) {
      void navigate({ to: "/intro", replace: true });
    }
  }, [isIntroRoute, navigate, path]);

  return (
    <QueryClientProvider client={queryClient}>
      <NewsProvider>
        {isIntroRoute ? (
          <Outlet />
        ) : (
          <NewsShell>
            <Outlet />
          </NewsShell>
        )}
      </NewsProvider>
    </QueryClientProvider>
  );
}
