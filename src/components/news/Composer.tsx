import { lazy, Suspense, useEffect, useRef, useState } from "react";
import {
  Image,
  Video,
  MapPin,
  Clock,
  Smile,
  LoaderCircle,
  Bold,
  Italic,
  Heading,
  List,
  Quote,
  Tag,
  Plus,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNews } from "@/lib/news/store";
import { Avatar, Sheet, EmojiPicker } from "./Primitives";
import { sfx } from "@/lib/sfx";
import { supabase } from "@/lib/news/supabase";
const LocationPicker = lazy(() => import("@/components/accountant/LocationPicker"));

function serializeInline(node: Node): string {
  if (node.nodeType === Node.TEXT_NODE) return node.textContent ?? "";
  if (!(node instanceof HTMLElement)) return "";
  if (node.tagName === "BR") return "\n";

  const content = Array.from(node.childNodes).map(serializeInline).join("");
  if (node.tagName === "STRONG" || node.tagName === "B") return `**${content}**`;
  if (node.tagName === "EM" || node.tagName === "I") return `*${content}*`;
  return content;
}

function serializeEditor(editor: HTMLElement): string {
  return Array.from(editor.childNodes)
    .map((node) => {
      if (!(node instanceof HTMLElement)) return serializeInline(node);
      if (node.tagName === "UL" || node.tagName === "OL") {
        return Array.from(node.querySelectorAll(":scope > li"))
          .map((item) => `- ${serializeInline(item)}`)
          .join("\n");
      }
      const content = serializeInline(node);
      if (node.tagName === "H1" || node.tagName === "H2" || node.tagName === "H3") {
        return `# ${content}`;
      }
      if (node.tagName === "BLOCKQUOTE") {
        return content
          .split("\n")
          .map((line) => `> ${line}`)
          .join("\n");
      }
      return content;
    })
    .filter(Boolean)
    .join("\n");
}

export function Composer() {
  const { composer, setComposer, setAuthPromptOpen, t, me, refresh, notify, setPosts } = useNews();
  const [text, setText] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [tagDraft, setTagDraft] = useState("");
  const [tagInputOpen, setTagInputOpen] = useState(false);
  const [attachments, setAttachments] = useState<{ file: File; url: string; video: boolean }[]>([]);
  const [location, setLocation] = useState("");
  const [picker, setPicker] = useState<"location" | "expires" | "emoji" | null>(null);
  const [expiry, setExpiry] = useState(0);
  const [file, setFile] = useState<File | null>(null);
  const [publishing, setPublishing] = useState(false);
  const imageInput = useRef<HTMLInputElement>(null);
  const videoInput = useRef<HTMLInputElement>(null);
  const textInput = useRef<HTMLDivElement>(null);
  const tagInput = useRef<HTMLInputElement>(null);
  const [place, setPlace] = useState("");
  const [coordinates, setCoordinates] = useState({ lng: 3.0586, lat: 36.7538 });
  const addTag = (value: string) => {
    const tag = value.replace(/^#/, "").trim().replace(/\s+/g, " ");
    if (!tag || tag.length > 30 || !/^[\p{L}\p{N}_ -]+$/u.test(tag) || tags.length >= 8) return;
    setTags((current) =>
      current.some((existing) => existing.toLocaleLowerCase() === tag.toLocaleLowerCase())
        ? current
        : [...current, tag],
    );
    setTagDraft("");
  };
  const publish = async (mediaToPublish = attachments): Promise<boolean> => {
    if (!supabase) {
      notify("Publishing is unavailable right now. Please try again later.");
      return false;
    }
    if (!me.id) {
      setAuthPromptOpen(true);
      return false;
    }
    if (publishing) return false;
    const isDraft = mediaToPublish === attachments;
    const storage = supabase.storage.from("news-media");
    setPublishing(true);
    try {
      const uploads = await Promise.all(
        mediaToPublish.map(async (attachment) => {
          const path = `${me.id}/posts/${crypto.randomUUID()}-${attachment.file.name.replace(/[^\w.-]/g, "-")}`;
          const contentType = attachment.video
            ? attachment.file.type.split(";")[0]?.trim().toLowerCase() ?? ""
            : attachment.file.type;
          if (
            attachment.video &&
            !["video/mp4", "video/webm", "video/quicktime"].includes(contentType)
          ) {
            return {
              path,
              url: "",
              error: new Error("Video uploads must be MP4, WebM, or QuickTime files."),
            };
          }
          try {
            const { error } = await storage.upload(path, attachment.file, {
              contentType,
              upsert: false,
            });
            return {
              path,
              url: storage.getPublicUrl(path).data.publicUrl,
              error,
            };
          } catch (error) {
            return {
              path,
              url: "",
              error: error instanceof Error ? error : new Error(String(error)),
            };
          }
        }),
      );
      const uploadError = uploads.find((upload) => upload.error)?.error;
      const mediaPaths = uploads.filter((upload) => !upload.error).map((upload) => upload.path);
      if (uploadError) {
        if (mediaPaths.length) await storage.remove(mediaPaths);
        notify(uploadError.message);
        return false;
      }
      const mediaUrls = uploads.map((upload) => upload.url);
      const mediaType = mediaToPublish[0]?.video ? "video" : mediaToPublish.length ? "image" : null;
      const postId = crypto.randomUUID();
      const { error } = await supabase.from("news_posts").insert({
        id: postId,
        author_id: me.id,
        body: isDraft ? text.trim() : "",
        tags: isDraft ? tags : [],
        media_url: mediaUrls[0] ?? null,
        media_urls: mediaType === "image" ? mediaUrls : [],
        media_type: mediaType,
        location: isDraft ? location || null : null,
        latitude: isDraft && location ? coordinates.lat : null,
        longitude: isDraft && location ? coordinates.lng : null,
        expires_at: isDraft && expiry ? new Date(Date.now() + expiry).toISOString() : null,
      });
      if (error) {
        if (mediaPaths.length) await storage.remove(mediaPaths);
        notify(error.message);
        return false;
      }
      setPosts((current) => [
        {
          id: postId,
          person: me.id,
          text: isDraft ? text.trim() : "",
          ...(isDraft && tags.length ? { tags } : {}),
          ...(mediaType === "image" && mediaUrls.length
            ? { image: mediaUrls[0], images: mediaUrls }
            : {}),
          ...(mediaType === "video" && mediaUrls[0] ? { video: mediaUrls[0] } : {}),
          ...(isDraft && location ? { location } : {}),
          likes: 0,
          views: 0,
          comments: [],
          saved: false,
          ...(isDraft && expiry ? { expires: Date.now() + expiry } : {}),
          created: 0,
        },
        ...current.filter((post) => post.id !== postId),
      ]);
      void refresh();
      const app = document.querySelector<HTMLElement>(".news-app");
      if (app) app.scrollTop = 0;
      if (isDraft) {
        setText("");
        setTags([]);
        setTagDraft("");
        setTagInputOpen(false);
        if (textInput.current) textInput.current.innerHTML = "";
        attachments.forEach((attachment) => URL.revokeObjectURL(attachment.url));
        setAttachments([]);
        setLocation("");
        setComposer(false);
      }
      sfx("success");
      return true;
    } catch (error) {
      notify(error instanceof Error ? error.message : String(error));
      return false;
    } finally {
      setPublishing(false);
    }
  };
  const publishRef = useRef(publish);
  publishRef.current = publish;
  useEffect(() => {
    const onCameraPublish = (event: Event) => {
      const detail = (
        event as CustomEvent<{
          file: File;
          url: string;
          video: boolean;
          onComplete: (published: boolean) => void;
        }>
      ).detail;
      if (!detail?.file) return;
      void publishRef
        .current([{ file: detail.file, url: detail.url, video: detail.video }])
        .then(detail.onComplete, () => detail.onComplete(false));
    };

    window.addEventListener("ccnews:publish-camera-media", onCameraPublish);
    return () => window.removeEventListener("ccnews:publish-camera-media", onCameraPublish);
  }, []);
  return (
    <>
      <Sheet
        open={composer}
        onClose={() => setComposer(false)}
        title={t("create")}
        variant="page"
        footer={
          <Button
            disabled={publishing || (!text.trim() && !attachments.length)}
            className="w-full rounded-full publish-button"
            onClick={() => void publish()}
          >
            {publishing && <LoaderCircle className="animate-spin" size={17} />}
            {t("publish")}
          </Button>
        }
      >
        <div className="flex items-center gap-3">
          <Avatar index={me.avatar} src={me.photo ?? null} />
          <strong>{me.name}</strong>
        </div>
        <div
          ref={textInput}
          className="composer-text"
          contentEditable
          suppressContentEditableWarning
          role="textbox"
          aria-multiline="true"
          data-placeholder={t("postplaceholder")}
          onInput={(event) => setText(serializeEditor(event.currentTarget))}
        />
        <div className="composer-format-tools" role="toolbar" aria-label="Text formatting">
          <Button
            type="button"
            variant="ghost"
            className="composer-format-button"
            aria-label={t("bold")}
            title={t("bold")}
            onPointerDown={(event) => event.preventDefault()}
            onClick={() => {
              textInput.current?.focus();
              document.execCommand("bold");
              if (textInput.current) setText(serializeEditor(textInput.current));
            }}
          >
            <Bold size={16} strokeWidth={2.5} />
            <span>{t("bold")}</span>
          </Button>
          <Button
            type="button"
            variant="ghost"
            className="composer-format-button"
            aria-label={t("italic")}
            title={t("italic")}
            onPointerDown={(event) => event.preventDefault()}
            onClick={() => {
              textInput.current?.focus();
              document.execCommand("italic");
              if (textInput.current) setText(serializeEditor(textInput.current));
            }}
          >
            <Italic size={16} strokeWidth={2.2} />
            <span>{t("italic")}</span>
          </Button>
          <Button
            type="button"
            variant="ghost"
            className="composer-format-button"
            aria-label={t("title")}
            title={t("title")}
            onPointerDown={(event) => event.preventDefault()}
            onClick={() => {
              textInput.current?.focus();
              document.execCommand("formatBlock", false, "H2");
              if (textInput.current) setText(serializeEditor(textInput.current));
            }}
          >
            <Heading size={17} strokeWidth={2.2} />
            <span>{t("title")}</span>
          </Button>
          <Button
            type="button"
            variant="ghost"
            className="composer-format-button"
            aria-label={t("list")}
            title={t("list")}
            onPointerDown={(event) => event.preventDefault()}
            onClick={() => {
              textInput.current?.focus();
              document.execCommand("insertUnorderedList");
              if (textInput.current) setText(serializeEditor(textInput.current));
            }}
          >
            <List size={17} strokeWidth={2.2} />
            <span>{t("list")}</span>
          </Button>
          <Button
            type="button"
            variant="ghost"
            className="composer-format-button"
            aria-label={t("quote")}
            title={t("quote")}
            onPointerDown={(event) => event.preventDefault()}
            onClick={() => {
              textInput.current?.focus();
              document.execCommand("formatBlock", false, "BLOCKQUOTE");
              if (textInput.current) setText(serializeEditor(textInput.current));
            }}
          >
            <Quote size={16} strokeWidth={2.2} />
            <span>{t("quote")}</span>
          </Button>
        </div>
        <div className="composer-tag-tools">
          <Button
            type="button"
            variant="ghost"
            className="composer-tag-add"
            onClick={() => {
              setTagInputOpen(true);
              requestAnimationFrame(() => tagInput.current?.focus());
            }}
          >
            <Tag size={16} />
            {t("addTag")}
          </Button>
          {tags.map((tag) => (
            <span className="composer-tag-chip" key={tag}>
              #{tag}
              <button
                type="button"
                aria-label={`${t("removeTag")} ${tag}`}
                onClick={() => setTags((current) => current.filter((item) => item !== tag))}
              >
                <X size={13} />
              </button>
            </span>
          ))}
          {tagInputOpen && tags.length < 8 && (
            <form
              className="composer-tag-form"
              onSubmit={(event) => {
                event.preventDefault();
                addTag(tagDraft);
              }}
            >
              <input
                ref={tagInput}
                value={tagDraft}
                maxLength={30}
                aria-label={t("tagPlaceholder")}
                placeholder={t("tagPlaceholder")}
                onChange={(event) => setTagDraft(event.target.value)}
              />
              <Button type="submit" variant="ghost" aria-label={t("addTag")}>
                <Plus size={16} />
              </Button>
            </form>
          )}
        </div>
        {attachments.length > 0 && (
          <div
            className={`composer-attachments ${attachments[0]?.video ? "has-video" : `photo-count-${Math.min(attachments.length, 5)}`}`}
          >
            {attachments.map((attachment, index) => (
              <div className="composer-attachment" key={attachment.url}>
                {attachment.video ? (
                  <video src={attachment.url} playsInline muted />
                ) : (
                  <img src={attachment.url} alt="" />
                )}
                <button
                  type="button"
                  aria-label="Remove media"
                  onClick={() => {
                    URL.revokeObjectURL(attachment.url);
                    setAttachments((items) => items.filter((_, itemIndex) => itemIndex !== index));
                  }}
                >
                  <X size={14} />
                </button>
                {index === 4 && attachments.length > 5 && (
                  <span className="composer-more-count">+{attachments.length - 5}</span>
                )}
              </div>
            ))}
          </div>
        )}
        {location && (
          <p className="text-sm text-primary flex gap-2">
            <MapPin size={16} />
            {location}
          </p>
        )}
        <input
          ref={imageInput}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(e) => {
            const files = Array.from(e.target.files ?? []);
            if (files.length)
              setAttachments((items) => {
                items.filter((item) => item.video).forEach((item) => URL.revokeObjectURL(item.url));
                return [
                  ...items.filter((item) => !item.video),
                  ...files.map((file) => ({ file, url: URL.createObjectURL(file), video: false })),
                ];
              });
            e.target.value = "";
          }}
        />
        <input
          ref={videoInput}
          type="file"
          accept="video/*"
          hidden
          onChange={(e) => {
            const selectedFile = e.target.files?.[0];
            if (selectedFile) {
              attachments.forEach((attachment) => URL.revokeObjectURL(attachment.url));
              setAttachments([
                { file: selectedFile, url: URL.createObjectURL(selectedFile), video: true },
              ]);
              e.target.value = "";
            }
          }}
        />
        <div className="composer-tools">
          <Button
            variant="ghost"
            className="media-action"
            onClick={() => imageInput.current?.click()}
          >
            <Image size={18} strokeWidth={1.9} />
            {t("photo")}
          </Button>
          <Button
            variant="ghost"
            className="media-action"
            onClick={() => videoInput.current?.click()}
          >
            <Video size={18} strokeWidth={1.9} />
            {t("video")}
          </Button>
          <Button variant="ghost" className="media-action" onClick={() => setPicker("location")}>
            <MapPin size={18} strokeWidth={1.9} />
            {t("location")}
          </Button>
          <Button variant="ghost" className="media-action" onClick={() => setPicker("expires")}>
            <Clock size={18} strokeWidth={1.9} />
            {t("duration")}
          </Button>
          <Button variant="ghost" className="media-action" onClick={() => setPicker("emoji")}>
            <Smile size={18} strokeWidth={1.9} />
            {t("emoji")}
          </Button>
        </div>
      </Sheet>
      <Sheet
        open={picker === "location"}
        onClose={() => setPicker(null)}
        title={t("selectLocation")}
      >
        <Suspense fallback={<div className="h-[300px] animate-pulse rounded-2xl bg-secondary" />}>
          <LocationPicker
            lng={coordinates.lng}
            lat={coordinates.lat}
            onChange={setCoordinates}
            onAddressChange={setPlace}
            className="h-[300px] rounded-2xl"
          />
        </Suspense>
        <input
          className="news-input"
          placeholder={`${t("location")} (optional name)`}
          value={place}
          onChange={(e) => setPlace(e.target.value)}
        />
        <Button
          onClick={() => {
            setLocation(
              place.trim() || `${coordinates.lat.toFixed(5)}, ${coordinates.lng.toFixed(5)}`,
            );
            setPicker(null);
          }}
        >
          <MapPin />
          {t("save")}
        </Button>
      </Sheet>
      <Sheet open={picker === "expires"} onClose={() => setPicker(null)} title={t("expires")}>
        {[
          { n: 0, w: "forever" },
          { n: 86400000, w: "day" },
          { n: 604800000, w: "week" },
        ].map((o) => (
          <Button
            variant={expiry === o.n ? "secondary" : "ghost"}
            key={o.n}
            onClick={() => {
              setExpiry(o.n);
              setPicker(null);
            }}
          >
            {t(o.w as "forever" | "day" | "week")}
          </Button>
        ))}
      </Sheet>
      <Sheet open={picker === "emoji"} onClose={() => setPicker(null)} title={t("reactions")}>
        <EmojiPicker
          onSelect={(e) => {
            textInput.current?.focus();
            document.execCommand("insertText", false, e);
            if (textInput.current) setText(serializeEditor(textInput.current));
            setPicker(null);
          }}
        />
      </Sheet>
    </>
  );
}
