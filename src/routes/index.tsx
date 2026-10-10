import { createFileRoute } from "@tanstack/react-router";
import { Feed } from "@/components/news/Feed";
import { newsHead } from "@/lib/news/store";

export const Route = createFileRoute("/")({
  head: () => newsHead("Accueil", "Les histoires locales et les voix citoyennes."),
  component: Feed,
});
