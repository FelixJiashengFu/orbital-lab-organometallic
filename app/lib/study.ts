import { COMPLEXES } from "../data/complexes.ts";
import { CATALYTIC_CYCLES } from "../data/cycles.ts";
import { REACTIONS } from "../data/reactions.ts";
import { LESSONS, TOPICS, type Lesson } from "../data/lessons.ts";

export type Entry = { saved?: boolean; choice?: number; attempts?: number };
export type Progress = Record<string, Entry>;

export function readProgress(raw: string | null): Progress {
  if (!raw) return {};
  let parsed: Progress;
  try { parsed = JSON.parse(raw); } catch { return {}; }
  const clean: Progress = {};
  for (const lesson of LESSONS) {
    const item = parsed?.[lesson.id];
    if (!item || typeof item !== "object") continue;
    const choice = item.choice;
    const attempts = item.attempts;
    clean[lesson.id] = {
      saved: item.saved === true,
      choice: typeof choice === "number" && [0,1,2].includes(choice) ? choice : undefined,
      attempts: typeof attempts === "number" && Number.isSafeInteger(attempts) && attempts >= 0 ? attempts : 0,
    };
  }
  return clean;
}

export function progressFor(lesson: Lesson, data: Progress) {
  const selected = data[lesson.id]?.choice;
  return selected === undefined ? "new" : selected === lesson.answer ? "solved" : "review";
}

/** Accept plain keyboard formulae such as Fe(CN)6, d6 and eta5-Cp. */
export function searchKey(input: string) {
  return input.normalize("NFKC").toLowerCase()
    .replace(/\balpha\b/g, "α").replace(/\bbeta\b/g, "β").replace(/\beta(?=\d|\b)/g, "η")
    .replace(/\bsigma\b/g, "σ").replace(/\bdelta\b/g, "δ").replace(/\bpi\b/g, "π")
    .replaceAll("−","-").replaceAll("–","-").replaceAll("—","-").replaceAll("⇄", "")
    .replace(/[\s()[\]{}·^_]/g, "");
}

function indexedDestination(to: string) {
  const [kind,id] = to.split("/");
  if (kind === "complex") {
    const c = COMPLEXES.find(c=>c.id===id);
    return c && [c.name.en,c.name.zh,c.formula,c.dCount,c.metal + c.oxidation].join("|");
  }
  const m = (kind === "cycle" ? CATALYTIC_CYCLES : REACTIONS).find(item => item.id===id);
  return m ? m.name.en + "|" + m.name.zh : to;
}

const lessonSearch = new Map(LESSONS.map(l => {
  const topic = TOPICS.find(t => t.id === l.topic)!;
  return [l.id, searchKey([l.id, topic.en, topic.zh, l.formula, ...l.destinations, ...l.destinations.map(indexedDestination),
    ...[l.title,l.principle,l.worked,l.pitfall,l.prompt,l.explanation].flatMap(b => [b.en,b.zh])].join("|"))];
}));
export function matches(lesson: Lesson, query: string) {
  return lessonSearch.get(lesson.id)!.includes(searchKey(query.trim()));
}

// Vary answer positions across lessons and on a retry, preserving a stable
// order on a reload and across language changes.
export function answerOrder(id: string, round: number) {
  let seed = round;
  for (const ch of id) seed = (31 * seed + ch.charCodeAt(0)) % 997;
  return [[0,1,2],[1,0,2],[0,2,1],[1,2,0],[2,0,1],[2,1,0]][seed % 6];
}
