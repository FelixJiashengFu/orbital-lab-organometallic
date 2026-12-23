"use client";

import { ArrowRight, Bookmark, Network } from "lucide-react";
import { useState } from "react";
import { LESSONS, TOPICS, type Lesson } from "../data/lessons";
import { primaryText, type Lang } from "../lib/i18n";
import type { Entry } from "../lib/study";
import { StudyQuestion } from "./StudyQuestion";
import { AI_BY_ID } from "../data/ai/cases";
import { LabLink } from "./LabLink";
import { Destinations, Duo, References } from "./StudyLinks";

type ReaderProps = {
  lesson: Lesson;
  lang: Lang;
  record: Entry;
  onChange: (entry: Entry) => void;
  recall: boolean;
  next?: Lesson;
};

export function LessonReader({ lesson, lang, record, onChange, recall, next }: ReaderProps) {
  const [retrying, setRetrying] = useState(false);
  const [reveal, setReveal] = useState(false);
  const picked = retrying ? undefined : record.choice;
  const zh = lang === "zh";
  const showText = !recall || reveal || picked !== undefined;
  const topic = TOPICS.find(t => t.id === lesson.topic)!;
  const serial = String(LESSONS.indexOf(lesson) + 1).padStart(2, "0");

  const reading = <div className="reading-notes">
    <p className="lesson-expression">{lesson.formula}</p>
    <p><Duo text={lesson.principle} lang={lang} /></p>
    <h4>{zh ? "推导与例题" : "Worked example"}</h4>
    <p><Duo text={lesson.worked} lang={lang} /></p>
    <div className="watch-for">
      <h4>{zh ? "容易混淆的地方" : "Watch for"}</h4>
      <p><Duo text={lesson.pitfall} lang={lang} /></p>
    </div>
    <Destinations targets={lesson.destinations} lang={lang} />
    <References ids={lesson.sources} lang={lang} />
  </div>;

  return <article className="lesson-reader" tabIndex={-1} aria-labelledby="open-lesson">
    <header>
      <a href="#learn" className="eyebrow lesson-toc">{zh?"↑ 目录":"↑ Index"} · {serial} / {LESSONS.length} · {primaryText(lang, topic)}</a>
      <button type="button" className="save-lesson" aria-pressed={!!record.saved}
        onClick={() => onChange({ saved: !record.saved })}>
        <Bookmark size={15} fill={record.saved ? "currentColor" : "none"} aria-hidden />
        {record.saved ? (zh ? "已收藏" : "Saved") : (zh ? "收藏" : "Save")}
      </button>
    </header>
    <h3 id="open-lesson"><Duo text={lesson.title} lang={lang} /></h3>
    <LabLink to={"ai/" + lesson.id} className="paired-ai-link">
      <Network size={16} aria-hidden /><b>{zh ? "配套 AI 专题" : "AI case"}</b>
      <span>{primaryText(lang, AI_BY_ID.get(lesson.id)!.title)}</span><ArrowRight size={15} aria-hidden />
    </LabLink>
    {!recall && reading}
    <StudyQuestion lesson={lesson} lang={lang} record={record} questionId="lesson-question"
      onChange={onChange} retrying={retrying} onRetry={value => { setRetrying(value); setReveal(false); }} />
    {recall && (showText ? reading :
      <button className="show-reading" type="button" onClick={() => setReveal(true)}>{zh ? "查看讲解" : "Read the lesson"}</button>)}
    {next && next.id !== lesson.id && <LabLink className="lesson-next" to={"lesson/" + next.id}>
      <span>{zh ? "下一节" : "Next"}</span> {primaryText(lang, next.title)} <ArrowRight size={16} />
    </LabLink>}
  </article>;
}
