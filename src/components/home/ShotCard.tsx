"use client";

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";

type Props = {
  tapLabel: string;
  overlay: ReactNode;
  children: ReactNode;
};

/**
 * Website screenshot: hover (desktop) or tap/Enter/Space → 0.65s light ripple
 * from the tap point + overlay (company name + Visit website). The overlay
 * appears immediately; it does not wait for the ripple.
 */
export function ShotCard({ tapLabel, overlay, children }: Props) {
  const [open, setOpen] = useState(false);
  const [ripple, setRipple] = useState<{ id: number; x: number; y: number } | null>(null);
  const idRef = useRef(0);
  const rootRef = useRef<HTMLDivElement>(null);

  // Touch: tapping anywhere outside the card closes its overlay
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const onClick = (e: MouseEvent<HTMLButtonElement>) => {
    setOpen(true);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    // Keyboard activation reports 0,0 → ripple from the centre
    const fromKeyboard = e.detail === 0;
    const x = fromKeyboard ? r.width / 2 : e.clientX - r.left;
    const y = fromKeyboard ? r.height / 2 : e.clientY - r.top;
    idRef.current += 1;
    setRipple({ id: idRef.current, x, y });
  };

  return (
    <div ref={rootRef} className="shot" onMouseLeave={() => setOpen(false)}>
      <button type="button" className="shot-hit" onClick={onClick} aria-label={tapLabel} aria-expanded={open}>
        {children}
      </button>
      {ripple && (
        <span
          key={ripple.id}
          className="ripple"
          aria-hidden="true"
          style={{ left: ripple.x, top: ripple.y }}
          onAnimationEnd={() => setRipple(null)}
        />
      )}
      <div className={open ? "shot-over is-on" : "shot-over"}>{overlay}</div>
    </div>
  );
}
