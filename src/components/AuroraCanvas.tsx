"use client";

import { useEffect, useRef } from "react";

/**
 * Aurora borealis curtains: long vertical light rays hanging from wavy,
 * slowly swaying ribbons. Drawn at half resolution on a 2D canvas, ~30fps,
 * paused when off-screen or the tab is hidden; one static frame with
 * prefers-reduced-motion.
 */

type Ribbon = {
  y: number; // base line (0–1 of canvas height)
  tilt: number; // slope across the width
  amp: number; // wave amplitude
  k1: number; // wave frequencies
  k2: number;
  w1: number; // wave speeds (rad/ms)
  w2: number;
  ray: number; // ray length (0–1 of height)
  stripe: number; // striation frequency
  ws: number; // striation drift speed
  alpha: number;
  x0: number; // horizontal span (0–1), faded at the ends
  x1: number;
  sprite: 0 | 1;
};

const RIBBONS: Ribbon[] = [
  { y: 0.34, tilt: -0.16, amp: 0.05, k1: 1.1, k2: 2.7, w1: 0.00022, w2: 0.00017, ray: 0.36, stripe: 70, ws: 0.0005, alpha: 0.7, x0: -0.05, x1: 1.05, sprite: 0 },
  { y: 0.46, tilt: 0.12, amp: 0.045, k1: 1.6, k2: 3.3, w1: 0.00018, w2: 0.00025, ray: 0.26, stripe: 88, ws: 0.0007, alpha: 0.42, x0: 0.22, x1: 1.05, sprite: 1 },
  { y: 0.24, tilt: 0.06, amp: 0.035, k1: 2.1, k2: 1.3, w1: 0.00027, w2: 0.00012, ray: 0.22, stripe: 60, ws: 0.0004, alpha: 0.34, x0: -0.05, x1: 0.68, sprite: 0 },
];

const SCALE = 0.5; // render at half resolution, CSS scales it up softly
const STEP = 2; // ray width in canvas px
const FRAME_MS = 1000 / 30;
const TAU = Math.PI * 2;

function makeSprite(stops: Array<[number, string]>) {
  const c = document.createElement("canvas");
  c.width = 1;
  c.height = 256;
  const g = c.getContext("2d")!;
  const grad = g.createLinearGradient(0, 0, 0, 256);
  for (const [o, col] of stops) grad.addColorStop(o, col);
  g.fillStyle = grad;
  g.fillRect(0, 0, 1, 256);
  return c;
}

const smooth = (e0: number, e1: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

export function AuroraCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Ray sprites: faint violet tip → mint body → bright base (like a real aurora curtain)
    const sprites = [
      makeSprite([
        [0, "rgba(130,110,255,0)"],
        [0.18, "rgba(130,110,255,0.10)"],
        [0.55, "rgba(70,235,170,0.35)"],
        [0.9, "rgba(160,255,215,0.95)"],
        [1, "rgba(160,255,215,0)"],
      ]),
      makeSprite([
        [0, "rgba(111,207,224,0)"],
        [0.5, "rgba(111,207,224,0.28)"],
        [0.9, "rgba(168,240,230,0.85)"],
        [1, "rgba(168,240,230,0)"],
      ]),
    ];

    let w = 0;
    let h = 0;
    const resize = () => {
      w = Math.max(1, Math.round(canvas.clientWidth * SCALE));
      h = Math.max(1, Math.round(canvas.clientHeight * SCALE));
      canvas.width = w;
      canvas.height = h;
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (const r of RIBBONS) {
        const sprite = sprites[r.sprite];
        for (let x = 0; x < w; x += STEP) {
          const nx = x / w;
          const env = smooth(r.x0, r.x0 + 0.18, nx) * (1 - smooth(r.x1 - 0.18, r.x1, nx));
          if (env <= 0.01) continue;
          const base =
            h *
            (r.y +
              r.tilt * (nx - 0.5) +
              r.amp * Math.sin(nx * r.k1 * TAU + t * r.w1) +
              r.amp * 0.5 * Math.sin(nx * r.k2 * TAU - t * r.w2));
          // Vertical striations that drift along the curtain
          const s = 0.5 + 0.5 * Math.sin(nx * r.stripe + t * r.ws + 2 * Math.sin(nx * 5 + t * 0.0003));
          const bright = 0.15 + 0.85 * s * s * s;
          const len = h * r.ray * (0.65 + 0.35 * Math.sin(nx * 9 + t * 0.00035));
          ctx.globalAlpha = r.alpha * bright * env;
          ctx.drawImage(sprite, x, base - len, STEP + 0.5, len);
        }
      }
      ctx.globalAlpha = 1;
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw(0);
    });
    ro.observe(canvas);

    let raf = 0;
    let last = 0;
    let visible = true;
    const t0 = performance.now() - 40000; // start mid-motion, not at phase 0

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - last < FRAME_MS) return;
      last = now;
      draw(now - t0);
    };
    const start = () => {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    draw(40000);
    canvas.classList.add("is-ready");
    if (reduce) {
      return () => ro.disconnect();
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVis);
    start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return <canvas ref={ref} className="aurora__canvas" aria-hidden="true" />;
}
