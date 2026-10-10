import { useEffect, useState } from "react";
import {
  Check,
  Leaf,
  LoaderCircle,
  ListChecks,
  MessageSquareText,
  Send,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import "./survey-card.css";

const copy = {
  fr: {
    direction: "ltr",
    badge: "VOTRE QUARTIER",
    yesNo: "Plus d’initiatives locales ?",
    yes: "Oui",
    no: "Pas vraiment",
    voted: "Merci, votre vote est enregistré.",
    topicsTitle: "À découvrir",
    topics: ["Quartier", "Bons plans", "Histoires", "Associations"],
    saveTopics: "Valider",
    savedTopics: "Choix enregistrés.",
    opinionTitle: "Votre avis",
    opinionHint: "Une idée ?",
    placeholder: "Écrivez ici…",
    send: "Envoyer",
    sent: "Merci, votre voix compte.",
    chooseTopic: "Choisissez au moins un sujet.",
    writeOpinion: "Écrivez quelques mots avant l’envoi.",
    completionLoading: "Enregistrement de vos réponses…",
    completionSuccess: "Merci, vos réponses ont bien été envoyées.",
  },
  en: {
    direction: "ltr",
    surveyLabel: "Community survey",
    badge: "YOUR NEIGHBORHOOD, YOUR VOICE",
    intro: "Help us tell the stories that matter where you live.",
    steps: ["Quick vote", "More of", "Your idea"],
    yesNo: "More local initiatives?",
    yes: "Yes",
    no: "Not really",
    voted: "Thanks, your vote is recorded.",
    topicsTitle: "Discover",
    topics: ["Neighborhood", "Local tips", "Good news", "Community"],
    saveTopics: "Save",
    savedTopics: "Choices saved.",
    opinionTitle: "Your voice",
    opinionHint: "An idea?",
    placeholder: "Write here…",
    send: "Send",
    sent: "Thanks, your voice matters.",
    chooseTopic: "Choose at least one topic.",
    writeOpinion: "Add a few words before sending.",
    completionLoading: "Saving your answers…",
    completionSuccess: "Thank you, your answers have been submitted.",
  },
  ar: {
    direction: "rtl",
    surveyLabel: "استطلاع مجتمعي",
    badge: "حيّك، صوتك",
    intro: "ساعدنا على رواية ما يهمّك بالقرب منك.",
    steps: ["تصويت سريع", "المزيد من", "رأيك"],
    yesNo: "مبادرات محلية أكثر؟",
    yes: "نعم",
    no: "ليس كثيرًا",
    voted: "شكرًا، تم تسجيل صوتك.",
    topicsTitle: "اكتشف",
    topics: ["الحي", "نصائح", "أخبار جيدة", "مبادرات"],
    saveTopics: "حفظ",
    savedTopics: "تم الحفظ.",
    opinionTitle: "رأيك",
    opinionHint: "فكرة؟",
    placeholder: "اكتب هنا…",
    send: "إرسال",
    sent: "شكرًا، صوتك مهم.",
    chooseTopic: "اختر موضوعًا واحدًا على الأقل.",
    writeOpinion: "اكتب بضع كلمات قبل الإرسال.",
    completionLoading: "جارٍ حفظ إجاباتك…",
    completionSuccess: "شكرًا، تم إرسال إجاباتك بنجاح.",
  },
} as const;

const topicIcons = [Leaf, Sparkles, ThumbsUp, MessageSquareText];

export function SurveyCard({ locale }: { locale: "fr" | "ar" | "en" }) {
  const [vote, setVote] = useState<"yes" | "no" | null>(null);
  const [topics, setTopics] = useState<string[]>([]);
  const [topicsSaved, setTopicsSaved] = useState(false);
  const [opinion, setOpinion] = useState("");
  const [opinionSent, setOpinionSent] = useState(false);
  const [voteNotice, setVoteNotice] = useState("");
  const [topicsNotice, setTopicsNotice] = useState("");
  const [opinionNotice, setOpinionNotice] = useState("");
  const [completion, setCompletion] = useState<"idle" | "loading" | "success" | "done">("idle");
  const text = copy[locale];
  const isComplete = Boolean(vote && topicsSaved && opinionSent);

  useEffect(() => {
    if (!isComplete) return;

    setCompletion("loading");
    const successTimer = window.setTimeout(() => setCompletion("success"), 850);
    const removeTimer = window.setTimeout(() => setCompletion("done"), 2200);

    return () => {
      window.clearTimeout(successTimer);
      window.clearTimeout(removeTimer);
    };
  }, [isComplete]);

  if (completion === "done") return null;

  const toggleTopic = (topic: string) => {
    setTopics((selected) =>
      selected.includes(topic) ? selected.filter((item) => item !== topic) : [...selected, topic],
    );
    setTopicsSaved(false);
    setTopicsNotice("");
  };

  const saveTopics = () => {
    if (!topics.length) {
      setTopicsNotice(text.chooseTopic);
      return;
    }
    setTopicsSaved(true);
    setTopicsNotice(text.savedTopics);
  };

  const sendOpinion = () => {
    if (!opinion.trim()) {
      setOpinionNotice(text.writeOpinion);
      return;
    }
    setOpinionSent(true);
    setOpinionNotice(text.sent);
  };

  return (
    <article
      aria-busy={completion === "loading"}
      className={`community-survey${completion === "success" ? " community-survey--success" : ""}`}
      dir={text.direction}
    >
      <section className="community-survey__tile community-survey__tile--vote" aria-live="polite">
        <span className="community-survey__badge">{text.badge}</span>
        <h2>{text.yesNo}</h2>
        <div className="community-survey__vote">
          <button
            aria-pressed={vote === "yes"}
            className={vote === "yes" ? "is-selected" : ""}
            onClick={() => {
              setVote("yes");
              setVoteNotice(text.voted);
            }}
            type="button"
          >
            <ThumbsUp />
            {text.yes}
          </button>
          <button
            aria-pressed={vote === "no"}
            className={vote === "no" ? "is-selected" : ""}
            onClick={() => {
              setVote("no");
              setVoteNotice(text.voted);
            }}
            type="button"
          >
            <ThumbsDown />
            {text.no}
          </button>
        </div>
        <p className="community-survey__notice" role="status">
          {voteNotice}
        </p>
        <span className="community-survey__illustration" aria-hidden="true">
          <ThumbsUp />
        </span>
      </section>

      <section
        className="community-survey__tile community-survey__tile--topics"
        aria-label={text.topicsTitle}
      >
        <div className="community-survey__tile-copy">
          <h2>{text.topicsTitle}</h2>
          <button className="community-survey__submit" onClick={saveTopics} type="button">
            {topicsSaved ? <Check /> : <ListChecks />}
            {text.saveTopics}
          </button>
        </div>
        <div className="community-survey__topics">
          {text.topics.map((topic, index) => {
            const TopicIcon = topicIcons[index];
            const selected = topics.includes(topic);
            return (
              <button
                aria-pressed={selected}
                className={selected ? "is-selected" : ""}
                key={topic}
                onClick={() => toggleTopic(topic)}
                type="button"
              >
                <TopicIcon />
                <span>{topic}</span>
                {selected && <Check className="community-survey__topic-check" />}
              </button>
            );
          })}
        </div>
        <p className="community-survey__notice" role="status">
          {topicsNotice}
        </p>
      </section>

      <section
        className="community-survey__tile community-survey__tile--opinion"
        aria-label={text.opinionTitle}
      >
        <div className="community-survey__tile-copy">
          <h2>{text.opinionTitle}</h2>
          <label className="community-survey__hint" htmlFor="community-survey-opinion">
            {text.opinionHint}
          </label>
          <textarea
            id="community-survey-opinion"
            maxLength={160}
            onChange={(event) => {
              setOpinion(event.target.value.split("\n").slice(0, 2).join("\n"));
              setOpinionSent(false);
              setOpinionNotice("");
            }}
            placeholder={text.placeholder}
            rows={1}
            value={opinion}
          />
          <button className="community-survey__submit" onClick={sendOpinion} type="button">
            {opinionSent ? <Check /> : <Send />}
            {text.send}
          </button>
        </div>
        <span className="community-survey__illustration" aria-hidden="true">
          <MessageSquareText />
        </span>
        <p className="community-survey__notice" role="status">
          {opinionNotice}
        </p>
      </section>
      {completion !== "idle" && (
        <div className="community-survey__completion" role="status" aria-live="polite">
          {completion === "loading" ? <LoaderCircle aria-hidden="true" /> : <Check aria-hidden="true" />}
          <p>{completion === "loading" ? text.completionLoading : text.completionSuccess}</p>
        </div>
      )}
    </article>
  );
}
