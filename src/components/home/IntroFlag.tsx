"use client";

import { useLayoutEffect } from "react";

import { INTRO_KEY } from "@/lib/intro";

/**
 * Intro plays once per session. A tiny inline script in <head> handles full page
 * loads before first paint; this covers client-side navigation back to Home.
 */
export function IntroFlag() {
  useLayoutEffect(() => {
    try {
      if (sessionStorage.getItem(INTRO_KEY)) {
        document.documentElement.setAttribute("data-intro", "done");
      } else {
        sessionStorage.setItem(INTRO_KEY, "1");
      }
    } catch {
      /* storage blocked: intro simply plays */
    }
  }, []);
  return null;
}
