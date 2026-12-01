"use client";

import { useEffect, useId, useRef, useState } from "react";

/**
 * Description clamped to 3 lines on mobile with a Read more / Show less toggle.
 * The toggle only appears when the text actually overflows 3 lines.
 */
export function ClampedDesc({ text, more, less }: { text: string; more: string; less: string }) {
  const [open, setOpen] = useState(false);
  const [overflows, setOverflows] = useState(true);
  const ref = useRef<HTMLParagraphElement>(null);
  const id = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el || open) return;
    const check = () => setOverflows(el.scrollHeight - el.clientHeight > 1);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, [open]);

  return (
    <>
      <p ref={ref} id={id} className={open ? "desc" : "desc is-clamped"}>
        {text}
      </p>
      {(overflows || open) && (
        <button type="button" className="more" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)}>
          {open ? less : more}
        </button>
      )}
    </>
  );
}
