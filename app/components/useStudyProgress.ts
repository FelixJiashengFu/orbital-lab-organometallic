"use client";

import { useEffect, useState } from "react";
import { readProgress, type Entry, type Progress } from "../lib/study";

// Chemistry and AI share stable lesson IDs but have independent answers,
// attempts and bookmarks. Never overwrite the other mode or its storage key.
export function useStudyProgress(key: "orbital-lab-study-v1" | "orbital-lab-ai-v1") {
  const [progress,setProgress] = useState<Progress>({});
  const [storage,setStorage] = useState<"loading" | "ready" | "memory">("loading");
  useEffect(() => {
    const load = () => {
      try {
        setProgress(readProgress(localStorage.getItem(key)));
        setStorage("ready");
      } catch { setStorage("memory"); }
    };
    load();
    const update = (e: StorageEvent) => { if (e.key === key || e.key === null) load(); };
    window.addEventListener("storage",update);
    return () => window.removeEventListener("storage",update);
  },[key]);

  function update(id:string, patch:Entry) {
    const next = {...progress, [id]:{...progress[id],...patch}};
    setProgress(next);
    try { localStorage.setItem(key, JSON.stringify(next)); }
    catch { setStorage("memory"); }
  }
  return { progress, storage, update };
}
