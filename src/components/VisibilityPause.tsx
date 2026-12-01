"use client";

import { useEffect } from "react";

/** Flags <html data-tab-hidden> while the tab is hidden so CSS can pause continuous animations. */
export function VisibilityPause() {
  useEffect(() => {
    const root = document.documentElement;
    const sync = () => root.toggleAttribute("data-tab-hidden", document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);
  return null;
}
