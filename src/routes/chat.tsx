import { createFileRoute } from "@tanstack/react-router";
import { Chat } from "@/components/news/Chat";
import { newsHead } from "@/lib/news/store";
export const Route = createFileRoute("/chat")({
  validateSearch: (search: Record<string, unknown>) => ({
    person: typeof search.person === "string" ? search.person : undefined,
  }),
  head: () => newsHead("Messages", "Conversations privées entre citoyens sur C.C.NEWS."),
  component: Chat,
});
