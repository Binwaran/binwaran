"use client";

import { useEffect } from "react";

/** Fallback for browsers without CSS scroll-driven animations: reveal `.biz` rows with IntersectionObserver. */
export function ScrollReveal() {
  useEffect(() => {
    if (CSS.supports("animation-timeline: view()")) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rows = Array.from(document.querySelectorAll<HTMLElement>(".biz"));
    const root = document.documentElement;
    // Rows already on screen stay visible; only rows below the fold animate in.
    rows.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-in");
    });
    root.classList.add("reveal-fallback");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-in");
            io.unobserve(en.target);
          }
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    rows.forEach((el) => io.observe(el));
    return () => {
      io.disconnect();
      root.classList.remove("reveal-fallback");
    };
  }, []);
  return null;
}
