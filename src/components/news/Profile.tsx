import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { MessageCircle, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNews } from "@/lib/news/store";
import { Avatar, Sheet, Reveal, FollowButton } from "./Primitives";
import { Post } from "./Post";
export function Profile({ id }: { id?: string }) {
  const { t, me, posts, following, follows, people, loadPerson, setAuthPromptOpen } = useNews();
  const person = !id || id === me.id ? me : people.find((p) => p.id === id);
  const mine = !id || id === me.id;
  const [tab, setTab] = useState("posts");
  const [list, setList] = useState(false);
  const [listType, setListType] = useState<"followers" | "following">("followers");
  const [personLookupFailed, setPersonLookupFailed] = useState(false);
  useEffect(() => {
    if (!id || id === me.id || person?.id === id) {
      setPersonLookupFailed(false);
      return;
    }
    let active = true;
    setPersonLookupFailed(false);
    void loadPerson(id).then((found) => {
      if (active) setPersonLookupFailed(!found);
    });
    return () => {
      active = false;
    };
  }, [id, me.id, person?.id, loadPerson]);
  useEffect(() => {
    if (!id) return;
    const scroller = document.querySelector<HTMLElement>(".news-app");
    if (scroller) scroller.scrollTop = 0;
  }, [id]);
  if (!person) {
    return (
      <Reveal className="profile-page">
        <div className="profile-cover profile-cover-empty" />
        <div className="profile-info">
          <h1>{t("publicProfile")}</h1>
          <p>{personLookupFailed ? t("empty") : t("loading")}</p>
        </div>
      </Reveal>
    );
  }
  const savedName = person.name.trim();
  const handleName = person.handle.split("-")[0]?.toLowerCase();
  const displayName =
    mine && (!savedName || savedName.toLowerCase() === handleName)
      ? "Seif El Islam"
      : savedName || person.handle.trim() || t("profile");
  const profileFollowing = follows.filter((follow) => follow.followerId === person.id).length;
  const profileFollowIds = follows
    .filter((follow) =>
      listType === "followers" ? follow.followedId === person.id : follow.followerId === person.id,
    )
    .map((follow) => (listType === "followers" ? follow.followerId : follow.followedId));
  const profilePeople = profileFollowIds
    .map((profileId) =>
      profileId === me.id ? me : people.find((candidate) => candidate.id === profileId),
    )
    .filter((candidate): candidate is typeof me => Boolean(candidate));
  return (
    <Reveal className="profile-page">
      <div className={`profile-cover ${person.banner ? "" : "profile-cover-empty"}`}>
        {person.banner && <img src={person.banner} alt="" />}
      </div>
      <div className="profile-info">
        <Avatar index={person.avatar} size="xl" src={person.photo ?? null} name={displayName} />
        {mine && (
          <div className="profile-buttons">
            <Button variant="outline" asChild>
              <Link to="/profile/edit">
                <Settings />
                {t("edit")}
              </Link>
            </Button>
          </div>
        )}
        <h1>{displayName}</h1>
        {!mine && (
          <div className="profile-buttons profile-buttons--public">
            <Button variant="outline" asChild>
              <Link
                to="/chat"
                search={{ person: person.id }}
                onClick={(event) => {
                  if (!me.id) {
                    event.preventDefault();
                    setAuthPromptOpen(true);
                  }
                }}
              >
                <MessageCircle />
                {t("message")}
              </Link>
            </Button>
            <FollowButton id={person.id} />
          </div>
        )}
        {person.bio.trim() ? (
          <p className="profile-bio">{person.bio}</p>
        ) : (
          <div className="profile-bio-empty">
            <p>{mine ? t("bioEmpty") : t("bioEmptyOther")}</p>
            {mine && (
              <Button variant="ghost" size="sm" asChild>
                <Link to="/profile/edit">{t("addBio")}</Link>
              </Button>
            )}
          </div>
        )}
        <p className="text-muted-foreground text-sm">
          @{person.handle || displayName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
        </p>
        <div className="profile-numbers">
          <Button
            variant="ghost"
            onClick={() => {
              setListType("followers");
              setList(true);
            }}
          >
            <strong>{person.followers.toLocaleString()}</strong>
            {t("followers")}
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              setListType("following");
              setList(true);
            }}
          >
            <strong>
              {(person.id === me.id ? following.length : profileFollowing).toLocaleString()}
            </strong>
            {t("following")}
          </Button>
        </div>
      </div>
      <div className="feed-tabs">
        {(["posts", "saved"] as const)
          .filter((w) => mine || w === "posts")
          .map((w) => (
            <Button
              variant="ghost"
              key={w}
              className={tab === w ? "active" : ""}
              onClick={() => setTab(w)}
            >
              {t(w)}
            </Button>
          ))}
      </div>
      <div className="profile-posts">
        {posts
          .filter((p) => (tab === "saved" ? p.saved : p.person === person.id || (mine && p.shared)))
          .map((p) => (
            <Post post={p} key={p.id} />
          ))}
        {!posts.some((p) =>
          tab === "saved" ? p.saved : p.person === person.id || (mine && p.shared),
        ) && <p className="py-16 text-center text-muted-foreground">{t("empty")}</p>}
      </div>
      <Sheet open={list} onClose={() => setList(false)} title={t(listType)}>
        {profilePeople.map((p) => (
          <Link
            key={p.id}
            to="/people/$id"
            params={{ id: p.id }}
            className="flex items-center gap-3 py-2"
            onClick={() => setList(false)}
          >
            <Avatar index={p.avatar} src={p.photo ?? null} name={p.name} />
            {p.name}
          </Link>
        ))}
        {!profilePeople.length && (
          <p className="py-8 text-center text-muted-foreground">{t("empty")}</p>
        )}
      </Sheet>
    </Reveal>
  );
}
