import { createFileRoute } from "@tanstack/react-router";
import { Profile } from "@/components/news/Profile";
import { newsHead } from "@/lib/news/store";

export const Route = createFileRoute("/people/$id")({
  head: () =>
    newsHead(
      "Profil citoyen",
      "Découvrez les publications et les histoires de ce citoyen sur C.C.NEWS.",
    ),
  component: PersonPage,
});

function PersonPage() {
  const { id } = Route.useParams();
  return <Profile id={id} />;
}
