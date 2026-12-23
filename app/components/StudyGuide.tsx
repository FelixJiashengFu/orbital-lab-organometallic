"use client";

import { Bookmark, Check, CircleAlert, Search } from "lucide-react";
import { useEffect, useState } from "react";
import { LESSONS, TOPICS, type TopicId } from "../data/lessons";
import { pickText, primaryText, type Lang } from "../lib/i18n";
import { matches, progressFor, readProgress, type Progress } from "../lib/study";
import { LabLink, rememberSelection, useLabRoute } from "./LabLink";
import { LessonReader } from "./LessonReader";

const STORE_KEY = "orbital-lab-study-v1";
type Filter = TopicId | "saved" | "review" | "new" | "all";

export function StudyGuide({ lang }: { lang: Lang }) {
  const zh = lang === "zh";
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("count");
  const [active, setActive] = useState(LESSONS[0]);
  const [recall, setRecall] = useState(false);
  const [progress, setProgress] = useState<Progress>({});
  const [storage, setStorage] = useState<"loading" | "ready" | "memory">("loading");
  useEffect(() => {
    const load = () => {
      try {
        setProgress(readProgress(localStorage.getItem(STORE_KEY)));
        setStorage("ready");
      } catch { setStorage("memory"); }
    };
    load();
    const update = (e: StorageEvent) => { if (e.key === STORE_KEY) load(); };
    window.addEventListener("storage", update);
    return () => window.removeEventListener("storage", update);
  }, []);

  const count = (f: "review" | "solved" | "new") => LESSONS.filter(l => progressFor(l, progress) === f).length;
  const solved = count("solved");
  const saved = LESSONS.filter(l => progress[l.id]?.saved).length;
  const resultsFor = (f: Filter) => LESSONS.filter(l => {
    if (f === "all") return true;
    if (f === "saved") return progress[l.id]?.saved;
    if (f === "review" || f === "new") return progressFor(l, progress) === f;
    return l.topic === f;
  });
  const rows = query.trim() ? LESSONS.filter(l => matches(l, query)) : resultsFor(filter);
  const current = rows.indexOf(active);
  const limited = query.trim() || ["new","review","saved"].includes(filter);
  const next = limited ? (rows.length ? rows[(current+1) % rows.length] : undefined) : LESSONS[(LESSONS.indexOf(active)+1) % LESSONS.length];
  const switchFilter = (f: Filter) => {
    setQuery("");
    setFilter(f);
    const first = resultsFor(f)[0];
    if (first) {
      setActive(first);
      rememberSelection("lesson", first.id);
    }
  };

  useLabRoute("lesson", "learn", (_, id) => {
    const lesson = LESSONS.find(l => l.id === id);
    if (!lesson) return false;
    setActive(lesson);
    if (!rows.includes(lesson)) {
      setFilter(lesson.topic);
      setQuery("");
    }
    return true;
  });

  const reviewFilters = [
    { id: "all", name: zh ? "全部" : "All", n: LESSONS.length },
    { id: "new", name: zh ? "未答" : "Untried", n: count("new") },
    { id: "review", name: zh ? "错题" : "Review", n: count("review") },
    { id: "saved", name: zh ? "收藏" : "Saved", n: saved },
  ] as const;

  return <section id="learn" className="lab study-guide" tabIndex={-1}>
    <div className="section-head">
      <div>
        <p className="kicker">06 — {pickText(lang, { en: "Study guide", zh: "专题课程" }, " / ")}</p>
        <h2>{zh ? "从证据推断结构与机理" : "Reason from the evidence"}
          {lang === "both" && <small>从证据推断结构与机理</small>}
        </h2>
      </div>
      <div className="learning-progress">
        <strong>{solved} / {LESSONS.length} {zh ? "已答对" : "solved"}</strong>
        <progress value={solved} max={LESSONS.length} aria-label={zh ? "课程答对数" : "Lessons solved"} />
        <small>{storage === "memory"
          ? (zh ? "浏览器存储不可用，当前页面内有效" : "Storage unavailable. Progress lasts until reload.")
          : (zh ? "进度和收藏保存在此浏览器" : "Progress and bookmarks stay in this browser")}</small>
      </div>
    </div>
    <div className="topics" role="group" aria-label={zh ? "主题" : "Topics"}>
      {TOPICS.map((topic, i) => <button type="button" key={topic.id} onClick={() => switchFilter(topic.id)}
        aria-pressed={!query.trim() && filter === topic.id}>
        <span>0{i+1}</span>{primaryText(lang, topic)}
      </button>)}
    </div>
    <div className="lesson-panel">
      <div className="reader-tools">
        <label className="guide-search">
          <Search size={16} />
          <input type="search" aria-label={zh ? "检索全部课程" : "Search all lessons"}
            placeholder={zh ? `检索 ${LESSONS.length} 节课，如 β-H、红外…` : "Search all lessons, e.g. d6, IR…"}
            value={query} onChange={e => setQuery(e.target.value)} />
        </label>
        <div className="review-filters">
          {reviewFilters.map(f => <button key={f.id} type="button" aria-pressed={!query.trim() && filter === f.id}
            onClick={() => switchFilter(f.id)}>{f.name} <span>{f.n}</span></button>)}
        </div>
        <label className="recall-mode">
          <input type="checkbox" checked={recall} onChange={e => setRecall(e.target.checked)} />
          {zh ? "先答题再看讲解" : "Quiz first"}
        </label>
      </div>
      <div className="guide-list">
        <div className="guide-list-head" role="status">
          {query.trim() ? (zh ? "检索结果" : "Search results") :
            (TOPICS.find(t => t.id === filter)?.[zh ? "zh" : "en"] ?? reviewFilters.find(f => f.id === filter)?.name)}
          <span>{rows.length}</span>
        </div>
        <div className="guide-scroll">
          {rows.map(row => {
            const state = progressFor(row, progress);
            return <LabLink key={row.id} to={"lesson/" + row.id}
              aria-current={row.id === active.id ? "page" : undefined} data-reveal={row.id === active.id}>
              <span className="lesson-number">{String(LESSONS.indexOf(row)+1).padStart(2,"0")}</span>
              <span>{primaryText(lang,row.title)}{lang === "both" && <small>{row.title.zh}</small>}</span>
              <span className="lesson-icons">
                {progress[row.id]?.saved && <Bookmark size={13} aria-label={zh ? "已收藏" : "Saved"} />}
                {state === "solved" && <Check size={15} aria-label={zh ? "答对" : "Solved"} />}
                {state === "review" && <CircleAlert size={15} aria-label={zh ? "错题" : "Review"} />}
              </span>
            </LabLink>;
          })}
          {!rows.length && <div className="no-lessons">
            {query.trim() ? (zh ? "没有匹配课程。可尝试输入分子式或英文缩写。" : "No matches. Try a formula or a shorter term.") :
              filter === "review" ? (zh ? "暂无错题。答错的题会显示在这里。" : "Missed questions will appear here.") :
              filter === "new" ? (zh ? "已尝试全部题目。" : "You have attempted every lesson.") :
                (zh ? "点击课程右上角的收藏按钮，即可在这里找到它。" : "Use Save on a lesson to find it here.")}
            <button type="button" onClick={() => switchFilter("all")}>{zh ? "显示全部课程" : "Show all lessons"}</button>
          </div>}
        </div>
      </div>
      <LessonReader key={active.id} lang={lang} lesson={active} record={progress[active.id] ?? {}}
        next={next} recall={recall} onChange={patch => {
          const updated = { ...progress, [active.id]: { ...progress[active.id], ...patch } };
          setProgress(updated);
          try { localStorage.setItem(STORE_KEY, JSON.stringify(updated)); }
          catch { setStorage("memory"); }
        }} />
    </div>
  </section>;
}
