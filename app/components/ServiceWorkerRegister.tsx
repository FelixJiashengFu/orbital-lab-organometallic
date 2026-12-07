"use client";

import { useEffect } from "react";

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Registers the offline service worker on the hosted web build only.
 * Desktop (Tauri) and Android builds already ship every asset locally, and their
 * custom protocols do not support service workers, so we skip them.
 */
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;
    if (!("serviceWorker" in navigator)) return;
    if (!/^https?:$/.test(window.location.protocol)) return;
    if ("__TAURI_INTERNALS__" in window) return;
    const host = window.location.hostname;
    if (host === "tauri.localhost" || host.endsWith(".localhost")) return;
    navigator.serviceWorker.register(`${BASE_PATH}/sw.js`, { scope: `${BASE_PATH}/` }).catch(() => {
      /* offline support is a progressive enhancement */
    });
  }, []);
  return null;
}

/**
 * Inside the Tauri desktop / Android shell, `target="_blank"` links would try to open
 * a new webview. Turn them into same-window navigations instead: the Rust side
 * intercepts any external URL and hands it to the system browser.
 */
export function NativeLinkBridge() {
  useEffect(() => {
    if (!("__TAURI_INTERNALS__" in window)) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.("a[target='_blank']") as HTMLAnchorElement | null;
      if (!a || !a.href) return;
      e.preventDefault();
      window.location.href = a.href;
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
