"use client";

import { useEffect, useRef } from "react";

const MAX_SPARKS = 14;
const SPAWN_MS = 50;
const SPARK_LIFE_MS = 900;

/**
 * Mouse-follow shimmer for the hero: mint glow + sparkle trail + light streak
 * across the portrait. Pointer devices only; off with reduced motion.
 * Only transform/opacity are animated; work is batched per animation frame.
 */
export function HeroFx() {
  const glowRef = useRef<HTMLDivElement>(null);
  const sparksRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = glowRef.current?.closest<HTMLElement>(".hero");
    const sparkLayer = sparksRef.current;
    if (!hero || !sparkLayer) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    let raf = 0;
    let lastSpawn = 0;
    let px = 0;
    let py = 0;
    let rect = hero.getBoundingClientRect();
    const timers = new Set<number>();

    const frame = () => {
      raf = 0;
      hero.style.setProperty("--mx", `${px}px`);
      hero.style.setProperty("--my", `${py}px`);
      hero.style.setProperty("--gx", `${Math.round((px / rect.width) * 100)}`);
      const now = performance.now();
      if (now - lastSpawn > SPAWN_MS && sparkLayer.childElementCount < MAX_SPARKS) {
        lastSpawn = now;
        const s = document.createElement("span");
        const size = 8 + Math.round(Math.random() * 12);
        s.className = "spark";
        s.style.cssText = `left:${px + Math.random() * 30 - 15}px;top:${py + Math.random() * 30 - 15}px;width:${size}px;height:${size}px`;
        sparkLayer.appendChild(s);
        const id = window.setTimeout(() => {
          s.remove();
          timers.delete(id);
        }, SPARK_LIFE_MS);
        timers.add(id);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") return;
      rect = hero.getBoundingClientRect();
      px = e.clientX - rect.left;
      py = e.clientY - rect.top;
      hero.classList.add("is-shimmering");
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onLeave = () => hero.classList.remove("is-shimmering");

    hero.addEventListener("pointermove", onMove, { passive: true });
    hero.addEventListener("pointerleave", onLeave);
    return () => {
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
      timers.forEach((id) => clearTimeout(id));
    };
  }, []);

  return (
    <>
      <div ref={glowRef} className="hero-glow" aria-hidden="true" />
      <div ref={sparksRef} className="drift-layer" style={{ zIndex: 3 }} aria-hidden="true" />
    </>
  );
}
