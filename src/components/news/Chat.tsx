import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { ArrowLeft, Ban, MoreHorizontal, Search, Send, Smile, Trash2 } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useNews } from "@/lib/news/store";
import { sfx } from "@/lib/sfx";
import { Avatar, EmojiPicker, IconButton, Sheet } from "./Primitives";

function ConversationMenu({
  blocked,
  onBlock,
  onDelete,
  t,
}: {
  blocked: boolean;
  onBlock: () => void;
  onDelete: () => void;
  t: (word: "more" | "block" | "unblock" | "deleteConversation") => string;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" className="conversation-options" aria-label={t("more")}>
          <MoreHorizontal size={18} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onSelect={onBlock}>
          <Ban />
          {t(blocked ? "unblock" : "block")}
        </DropdownMenuItem>
        <DropdownMenuItem className="text-destructive" onSelect={onDelete}>
          <Trash2 />
          {t("deleteConversation")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function Chat() {
  const {
    t,
    messages,
    send,
    people,
    conversationPreferences,
    markConversationRead,
    deleteConversation,
    setConversationBlocked,
    locale,
  } = useNews();
  const { person: requestedPersonId } = useSearch({ from: "/chat" });
  const navigate = useNavigate();
  const [selected, setSelected] = useState("");
  const [mobile, setMobile] = useState(false);
  const [query, setQuery] = useState("");
  const [text, setText] = useState("");
  const [emoji, setEmoji] = useState(false);
  const thread = useRef<HTMLDivElement>(null);
  const preferenceByPerson = useMemo(
    () => new Map(conversationPreferences.map((preference) => [preference.personId, preference])),
    [conversationPreferences],
  );
  const { conversations, latestMessageByPerson } = useMemo(() => {
    const latestMessageByPerson = new Map<string, (typeof messages)[number]>();
    messages.forEach((message) => latestMessageByPerson.set(message.person, message));
    const ids = new Set(latestMessageByPerson.keys());
    if (requestedPersonId && people.some((person) => person.id === requestedPersonId)) {
      ids.add(requestedPersonId);
    }
    const conversations = [...ids]
      .map((id) => people.find((candidate) => candidate.id === id))
      .filter((candidate): candidate is (typeof people)[number] => Boolean(candidate))
      .filter((candidate) => {
        const preference = preferenceByPerson.get(candidate.id);
        const latest = latestMessageByPerson.get(candidate.id);
        return !(
          candidate.id !== requestedPersonId &&
          preference?.hiddenAt &&
          latest &&
          Date.parse(latest.createdAt) <= Date.parse(preference.hiddenAt)
        );
      })
      .sort((first, second) => {
        if (first.id === requestedPersonId) return -1;
        if (second.id === requestedPersonId) return 1;
        return (
          Date.parse(latestMessageByPerson.get(second.id)?.createdAt ?? "") -
          Date.parse(latestMessageByPerson.get(first.id)?.createdAt ?? "")
        );
      });
    return { conversations, latestMessageByPerson };
  }, [messages, people, preferenceByPerson, requestedPersonId]);
  const person = people.find((candidate) => candidate.id === selected);
  const activePreference = preferenceByPerson.get(selected);
  const threadMessages = messages.filter((message) => message.person === selected);

  useEffect(() => {
    if (
      requestedPersonId &&
      conversations.some((candidate) => candidate.id === requestedPersonId)
    ) {
      setSelected(requestedPersonId);
      setMobile(true);
    } else if (selected && !conversations.some((candidate) => candidate.id === selected)) {
      setSelected("");
    }
    thread.current?.scrollTo({ top: thread.current.scrollHeight, behavior: "smooth" });
  }, [conversations, messages, requestedPersonId, selected]);

  useEffect(() => {
    if (selected && mobile) void markConversationRead(selected);
  }, [markConversationRead, messages, mobile, selected]);

  const removeConversation = (personId: string) => {
    void deleteConversation(personId);
    if (selected === personId) {
      setSelected("");
      setMobile(false);
      void navigate({ to: "/chat", search: { person: undefined }, replace: true });
    }
  };

  return (
    <div className={`chat-page ${mobile ? "chat-open" : ""}`} dir={locale === "ar" ? "rtl" : "ltr"}>
      <aside className="conversation-list">
        <div className="conversation-heading">
          <h1>{t("messages")}</h1>
          <span>{conversations.length}</span>
        </div>
        <div className="conversation-search">
          <Search size={17} />
          <input
            className="news-input"
            placeholder={t("search")}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </div>
        {conversations
          .filter((candidate) => candidate.name.toLowerCase().includes(query.toLowerCase()))
          .map((candidate) => {
            const latest = latestMessageByPerson.get(candidate.id);
            const blocked = preferenceByPerson.get(candidate.id)?.blocked ?? false;
            return (
              <div
                className={`conversation-entry ${selected === candidate.id ? "active" : ""}`}
                key={candidate.id}
              >
                <Button
                  variant="ghost"
                  className={`conversation ${selected === candidate.id ? "active" : ""}`}
                  onClick={() => {
                    setSelected(candidate.id);
                    setMobile(true);
                    void navigate({ to: "/chat", search: { person: candidate.id }, replace: true });
                    sfx("select");
                  }}
                >
                  <Avatar
                    index={candidate.avatar}
                    src={candidate.photo ?? null}
                    name={candidate.name}
                  />
                  <span>
                    <strong>{candidate.name}</strong>
                    <small>{blocked ? t("block") : latest?.text || t("message")}</small>
                  </span>
                  {blocked ? (
                    <Ban className="conversation-blocked" size={15} />
                  ) : (
                    <span className="conversation-status" />
                  )}
                </Button>
                <ConversationMenu
                  blocked={blocked}
                  t={t}
                  onBlock={() => void setConversationBlocked(candidate.id, !blocked)}
                  onDelete={() => removeConversation(candidate.id)}
                />
              </div>
            );
          })}
        {!conversations.length && <p className="conversation-empty">{t("empty")}</p>}
      </aside>
      <section className="chat-thread">
        {person ? (
          <>
            <div className="thread-header">
              <IconButton
                label={t("back")}
                onClick={() => {
                  setMobile(false);
                  void navigate({ to: "/chat", search: { person: undefined }, replace: true });
                  sfx("close");
                }}
              >
                <ArrowLeft />
              </IconButton>
              <Link
                to="/people/$id"
                params={{ id: person.id }}
                className="thread-person flex min-w-0 items-center gap-2.5 rounded-xl px-1 py-1 text-inherit transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <Avatar index={person.avatar} src={person.photo ?? null} name={person.name} />
                <span className="min-w-0">
                  <strong className="block truncate">{person.name}</strong>
                  <small className="text-positive">● {t("online")}</small>
                </span>
              </Link>
              <ConversationMenu
                blocked={activePreference?.blocked ?? false}
                t={t}
                onBlock={() =>
                  void setConversationBlocked(person.id, !(activePreference?.blocked ?? false))
                }
                onDelete={() => removeConversation(person.id)}
              />
            </div>
            {activePreference?.blocked && (
              <div className="chat-blocked-notice">{t("blockedNotice")}</div>
            )}
            <div ref={thread} className="thread-messages">
              {threadMessages.map((message) => (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className={`message-row ${message.mine ? "mine" : ""}`}
                  key={message.id}
                >
                  {!message.mine && (
                    <Avatar
                      index={person.avatar}
                      size="sm"
                      src={person.photo ?? null}
                      name={person.name}
                    />
                  )}
                  <div className="message-bubble">
                    {message.text}
                    <small className="message-time message-meta">
                      {new Date(message.createdAt).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                      {message.mine && message.status && (
                        <span className={`message-receipt ${message.status}`}>
                          {message.status === "sending"
                            ? t("sending")
                            : `${message.status === "seen" ? "✓✓" : "✓"} ${t(message.status)}`}
                        </span>
                      )}
                    </small>
                  </div>
                </motion.div>
              ))}
              {!threadMessages.length && <p className="thread-first-message">{t("message")}</p>}
            </div>
            <form
              className="chat-composer"
              onSubmit={(event) => {
                event.preventDefault();
                if (!selected || !text.trim() || activePreference?.blocked) return;
                void send(selected, text.trim());
                setText("");
                sfx("success");
              }}
            >
              <IconButton
                label={t("reactions")}
                disabled={activePreference?.blocked}
                onClick={() => {
                  sfx("open");
                  setEmoji(true);
                }}
              >
                <Smile />
              </IconButton>
              <input
                className="news-input"
                placeholder={t("message")}
                value={text}
                disabled={activePreference?.blocked}
                onChange={(event) => setText(event.target.value)}
              />
              <IconButton
                label={t("send")}
                type="submit"
                disabled={!selected || !text.trim() || activePreference?.blocked}
              >
                <Send />
              </IconButton>
            </form>
          </>
        ) : (
          <div className="thread-empty">
            <span>
              <Smile size={24} />
            </span>
            <strong>{t("messages")}</strong>
            <p>{t("selectConversation")}</p>
          </div>
        )}
      </section>
      <Sheet open={emoji} onClose={() => setEmoji(false)} title={t("reactions")}>
        <EmojiPicker
          onSelect={(value) => {
            setText((current) => current + value);
            setEmoji(false);
          }}
        />
      </Sheet>
    </div>
  );
}
