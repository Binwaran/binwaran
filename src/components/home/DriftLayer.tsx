type Item = { kind: "orb" | "mist"; left: string; top: string; w: number; h?: number; dur: number; opacity?: number };

/** Floating glowing orbs + soft mint mist. Decorative. */
export function DriftLayer({ items }: { items: Item[] }) {
  return (
    <div className="drift-layer" aria-hidden="true">
      {items.map((it, i) => (
        <span
          key={i}
          className={it.kind}
          style={{
            left: it.left,
            top: it.top,
            width: it.w,
            height: it.h ?? it.w,
            animationDuration: `${it.dur}s`,
            opacity: it.opacity,
          }}
        />
      ))}
    </div>
  );
}
