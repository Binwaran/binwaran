"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";

export type GalleryTile = {
  id: string;
  category: string;
  categoryLabel: string;
  src: string | null; // null = placeholder
  width: number;
  height: number;
  caption: string;
  date: string;
  aria: string;
};

type Labels = {
  filtersLabel: string;
  filters: Array<{ id: string; label: string }>;
  prev: string;
  next: string;
  close: string;
};

const PALETTE: Array<[string, string]> = [
  ["#0E3B33", "#16564B"],
  ["#0D3540", "#155F6B"],
  ["#123F35", "#1C6A57"],
  ["#0F3A3C", "#1A5E5A"],
];

const PhotoIcon = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.5" />
    <circle cx="9" cy="10" r="1.8" stroke="currentColor" strokeWidth="1.5" />
    <path d="m4 17 5-4 4 3 3-2 4 3" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

function Media({ tile, index, large }: { tile: GalleryTile; index: number; large?: boolean }) {
  const [c1, c2] = PALETTE[index % PALETTE.length];
  if (tile.src) {
    // eslint-disable-next-line @next/next/no-img-element -- static export
    return <img src={tile.src} width={tile.width} height={tile.height} alt="" loading={large ? "eager" : "lazy"} decoding="async" />;
  }
  return (
    <span
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: large ? "100%" : tile.height,
        background: `linear-gradient(160deg, ${c1}, ${c2})`,
      }}
    >
      <PhotoIcon size={large ? 56 : 34} />
    </span>
  );
}

export function GalleryView({ tiles, labels }: { tiles: GalleryTile[]; labels: Labels }) {
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState<number | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const list = tiles.filter((t) => filter === "all" || t.category === filter);
  const current = open != null ? list[open] : null;

  const close = useCallback(() => {
    setOpen(null);
    openerRef.current?.focus();
  }, []);
  const step = (d: number) => setOpen((i) => (i == null ? i : (i + d + list.length) % list.length));

  // Focus the dialog on open; lock page scroll while open
  useEffect(() => {
    if (open == null) return;
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    } else if (e.key === "Tab") {
      // Focus trap
      const nodes = dialogRef.current?.querySelectorAll<HTMLElement>("button");
      if (!nodes || nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  return (
    <>
      <div className="filters" role="group" aria-label={labels.filtersLabel}>
        {labels.filters.map((f) => (
          <button
            key={f.id}
            type="button"
            className="chip"
            aria-pressed={filter === f.id}
            onClick={() => {
              setFilter(f.id);
              setOpen(null);
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      <ul className="masonry" key={filter}>
        {list.map((tile, i) => (
          <li key={tile.id}>
            <button
              type="button"
              className="tile"
              aria-label={tile.aria}
              aria-haspopup="dialog"
              style={{ animationDelay: `${i * 0.05}s` }}
              onClick={(e) => {
                openerRef.current = e.currentTarget;
                setOpen(i);
              }}
            >
              <span className="tile-media">
                <Media tile={tile} index={tiles.indexOf(tile)} />
                <span className="tile-tag">{tile.categoryLabel}</span>
              </span>
              <span className="tile-cap">
                <span>{tile.caption}</span>
                <small>{tile.date}</small>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {current && (
        <div className="lb" onClick={close} onKeyDown={onKeyDown}>
          <div
            ref={dialogRef}
            className="lb-card"
            role="dialog"
            aria-modal="true"
            aria-label={current.aria}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lb-media">
              <Media tile={current} index={tiles.indexOf(current)} large />
            </div>
            <div className="lb-cap">
              <div>
                <strong>{current.caption}</strong>
                <small>
                  {current.categoryLabel} · {current.date}
                </small>
              </div>
              <div className="lb-actions">
                <button type="button" className="lb-btn" onClick={() => step(-1)} aria-label={labels.prev}>
                  <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M10 3 5 8l5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
                <button type="button" className="lb-btn" onClick={() => step(1)} aria-label={labels.next}>
                  <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m6 3 5 5-5 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
                <button ref={closeRef} type="button" className="lb-btn" onClick={close} aria-label={labels.close}>
                  <svg width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m4 4 8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
