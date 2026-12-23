"use client";

import { useEffect, useEffectEvent, type ComponentProps } from "react";

export type LabRoute = "lesson" | "complex" | "reaction" | "cycle" | "experiment" | "ai" | "ai-lab";
const repeatEvent = "orbital:revisit";

// Changing a selector also updates the shareable URL without jumping the page.
export function rememberSelection(kind: LabRoute, id: string) {
  const fragment = "#" + kind + "/" + id;
  if (window.location.hash === fragment) return;
  try {
    window.history.replaceState(window.history.state, "", fragment);
  } catch { /* Some embedded viewers block history updates. Selection still works. */ }
}

// Fragment links work with static exports, GitHub Pages subpaths and a native webview.
// The id is checked against each section's actual data before it changes selection.
export function useLabRoute(routes: string, section: string, onRoute: (route: string, id: string) => boolean) {
  const apply = useEffectEvent(onRoute);
  useEffect(() => {
    let frame = 0;
    const follow = () => {
      cancelAnimationFrame(frame);
      const [route, id] = window.location.hash.slice(1).split("/");
      if (!id || !routes.split(" ").includes(route) || !apply(route, id)) return;
      frame = requestAnimationFrame(() => {
        const target = document.getElementById(section);
        if (!target) return;
        const selector = route === "lesson" ? ".lesson-reader" : route === "ai" ? ".ai-case" : route === "ai-lab" ? ".ai-workshop" : null;
        const destination = selector ? target.querySelector<HTMLElement>(selector) ?? target : target;
        destination.focus({ preventScroll: true });
        destination.scrollIntoView({ block: "start", behavior: "instant" });
        for (const el of target.querySelectorAll<HTMLElement>("[data-reveal=true]")) {
          const list = el.parentElement;
          if (!list) continue;
          const r = el.getBoundingClientRect(), b = list.getBoundingClientRect();
          if (list.scrollWidth > list.clientWidth) list.scrollLeft += r.left - b.left - 8;
          if (list.scrollHeight > list.clientHeight) list.scrollTop += r.top - b.top - 8;
        }
      });
    };
    window.addEventListener("hashchange", follow);
    window.addEventListener(repeatEvent, follow);
    follow();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", follow);
      window.removeEventListener(repeatEvent, follow);
    };
  }, [routes, section]);
}

export function LabLink({ to, ...props }: Omit<ComponentProps<"a">, "href" | "onClick"> & { to: string }) {
  return <a {...props} href={"#" + to} onClick={e => {
    if (e.button === 0 && !e.ctrlKey && !e.shiftKey && !e.metaKey && !e.altKey && window.location.hash === "#" + to) {
      e.preventDefault();
      window.dispatchEvent(new Event(repeatEvent));
    }
  }} />;
}
