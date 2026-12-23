"use client";

import { ArrowRight, Bookmark, Check, RotateCcw, X } from "lucide-react";
import { useState } from "react";
import { LESSONS, TOPICS, type Lesson } from "../data/lessons";
import { primaryText, type Lang } from "../lib/i18n";
import { answerOrder, type Entry } from "../lib/study";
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
  const correct = picked === lesson.answer;
  const attempts = record.attempts ?? 0;
  const order = answerOrder(lesson.id, Math.max(0, attempts - (picked === undefined ? 0 : 1)));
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
    {!recall && reading}
    <div className="lesson-check" role="group" aria-labelledby="lesson-question">
      <span className="eyebrow">{zh ? "随堂自测" : "Check your reasoning"}</span>
      <h4 id="lesson-question"><Duo text={lesson.prompt} lang={lang} /></h4>
      <div className="check-options">
        {order.map((choice, idx) => {
          const right = picked !== undefined && choice === lesson.answer;
          const wrong = picked === choice && !right;
          return <button type="button" key={choice} disabled={picked !== undefined}
            className={right ? "right" : wrong ? "wrong" : ""}
            onClick={() => {
              onChange({ choice, attempts: attempts + 1 });
              setRetrying(false);
            }}>
            <span>{right ? <Check size={16} /> : wrong ? <X size={16} /> : "ABC"[idx]}</span>
            <span><Duo text={lesson.choices[choice]} lang={lang} /></span>
          </button>;
        })}
      </div>
      <div role="status" aria-live="polite">
        {picked !== undefined && <div className="check-response">
          <strong>{correct ? (zh ? "答对了" : "Correct") : (zh ? "已加入错题，正确答案为 " : "Added to review. Answer ")}
            {!correct && "ABC"[order.indexOf(lesson.answer)]}</strong>
          <p><Duo text={lesson.explanation} lang={lang} /></p>
          <button type="button" onClick={() => { setRetrying(true); setReveal(false); }}>
            <RotateCcw size={13} /> {zh ? "再试一次" : "Try again"}
          </button>
        </div>}
      </div>
    </div>
    {recall && (showText ? reading :
      <button className="show-reading" type="button" onClick={() => setReveal(true)}>{zh ? "查看讲解" : "Read the lesson"}</button>)}
    {next && next.id !== lesson.id && <LabLink className="lesson-next" to={"lesson/" + next.id}>
      <span>{zh ? "下一节" : "Next"}</span> {primaryText(lang, next.title)} <ArrowRight size={16} />
    </LabLink>}
  </article>;
}
