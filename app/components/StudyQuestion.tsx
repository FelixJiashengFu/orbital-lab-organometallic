"use client";

import { Check, RotateCcw, X } from "lucide-react";
import type { Lesson } from "../data/lessons";
import type { Lang } from "../lib/i18n";
import { answerOrder, type Entry } from "../lib/study";
import { Duo } from "./StudyLinks";

type Props = {
  lesson:Pick<Lesson, "id" | "prompt" | "choices" | "answer" | "explanation">;
  lang:Lang;
  record:Entry;
  onChange:(patch:Entry)=>void;
  onRetry:(value:boolean)=>void;
  retrying:boolean;
  questionId:string;
};
export function StudyQuestion({ lesson,lang,record,onChange,retrying,onRetry,questionId }:Props) {
  const picked = retrying ? undefined : record.choice;
  const correct = picked === lesson.answer;
  const attempts = record.attempts ?? 0;
  const order = answerOrder(lesson.id, Math.max(0, attempts - (picked === undefined ? 0 : 1)));
  const zh = lang === "zh";
  return (
    <div className="lesson-check" role="group" aria-labelledby={questionId}>
      <span className="eyebrow">{zh ? "随堂自测" : "Check your reasoning"}</span>
      <h4 id={questionId}><Duo text={lesson.prompt} lang={lang} /></h4>
      <div className="check-options">
        {order.map((choice, idx) => {
          const right = picked !== undefined && choice === lesson.answer;
          const wrong = picked === choice && !right;
          return <button type="button" key={choice} disabled={picked !== undefined}
            className={right ? "right" : wrong ? "wrong" : ""}
            onClick={() => {
              onChange({ choice, attempts: attempts + 1 });
              onRetry(false);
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
          <button type="button" onClick={() => { onRetry(true); }}>
            <RotateCcw size={13} /> {zh ? "再试一次" : "Try again"}
          </button>
        </div>}
      </div>
    </div>
  );
}
