import { ArrowUpRight, BookOpen, ExternalLink } from "lucide-react";
import { COMPLEXES } from "../data/complexes";
import { CATALYTIC_CYCLES } from "../data/cycles";
import { REACTIONS } from "../data/reactions";
import { SOURCES, type SourceId } from "../data/sources";
import { EXPERIMENTS } from "../data/experiments";
import { LESSONS } from "../data/lessons";
import { primaryText, type BiText, type Lang } from "../lib/i18n";
import { LabLink } from "./LabLink";

export function Duo({ lang, text }: { lang: Lang; text: BiText }) {
  if (lang !== "both" || text.en === text.zh) return <>{primaryText(lang, text)}</>;
  return <><span lang="en">{text.en}</span><span className="dual-zh" lang="zh-CN">{text.zh}</span></>;
}

export function References({ lang, ids }: { lang: Lang; ids: readonly SourceId[] }) {
  return <details className="references">
    <summary>{lang === "zh" ? "查阅来源" : "Further reading"} · {ids.length}</summary>
    <ul>{ids.map(id => <li key={id}>
      <a href={SOURCES[id].url} target="_blank" rel="noreferrer">
        {primaryText(lang, SOURCES[id])} <ExternalLink size={13} aria-hidden />
      </a>
    </li>)}</ul>
  </details>;
}

export function destinationLabel(to: string, lang: Lang) {
  const [kind, id] = to.split("/");
  if (kind === "complex") return "3D · " + COMPLEXES.find(c => c.id === id)?.formula;
  if (kind === "counting") return lang === "zh" ? "计数沙盒" : "Counting sandbox";
  if (kind === "orbitals") return lang === "zh" ? "轨道与红外" : "Orbitals & IR";
  const items = kind === "cycle" ? CATALYTIC_CYCLES : kind === "experiment" ? EXPERIMENTS : REACTIONS;
  const item = items.find(v => v.id === id);
  return item ? primaryText(lang, item.name) : to;
}

export function Destinations({ lang, targets }: { lang: Lang; targets: string[] }) {
  return <div className="study-jumps">{targets.map(to =>
    <LabLink key={to} to={to}>{destinationLabel(to, lang)} <ArrowUpRight size={14} aria-hidden /></LabLink>
  )}</div>;
}

export function RelatedLesson({ lang, target }: { lang: Lang; target: string }) {
  const direct: Record<string,string> = {
    "experiment/angular": "aom", "experiment/field": "spin", "experiment/kinetics": "selectivity",
    "experiment/isotope": "mass", "cycle/hydroformylation": "aldehyde", "cycle/amination": "last-bond",
    "reaction/alkene-insertion": "aldehyde", "reaction/oxidative-addition": "oa", "reaction/reductive-elimination": "re"
  };
  const entry = LESSONS.find(l => l.id === direct[target]) ?? LESSONS.find(l => l.destinations.includes(target));
  if (!entry) return null;
  return <LabLink className="related-lesson" to={"lesson/" + entry.id}>
    <BookOpen size={15} aria-hidden /> {primaryText(lang, entry.title)} <ArrowUpRight size={14} aria-hidden />
  </LabLink>;
}
