/** Twinkling four-point star with light rays and a soft glow. Decorative. */
/** `idPrefix` keeps SVG gradient ids unique when several stars share a page. */
export function GlowStar({ size = 40, idPrefix = "gs" }: { size?: number; idPrefix?: string }) {
  const id = (n: string) => `${idPrefix}-${n}`;
  return (
    <span className="glow-star" style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox="0 0 48 48" width={size} height={size}>
        <defs>
          <radialGradient id={id("core")} cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="0.45" stopColor="#CFFFEB" />
            <stop offset="1" stopColor="#5FF0BE" />
          </radialGradient>
          <radialGradient id={id("halo")} cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#9FF5D6" stopOpacity="0.55" />
            <stop offset="1" stopColor="#5FF0BE" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={id("ray-v")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#E8FFF6" stopOpacity="0" />
            <stop offset="0.5" stopColor="#E8FFF6" stopOpacity="0.95" />
            <stop offset="1" stopColor="#E8FFF6" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={id("ray-h")} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#E8FFF6" stopOpacity="0" />
            <stop offset="0.5" stopColor="#E8FFF6" stopOpacity="0.95" />
            <stop offset="1" stopColor="#E8FFF6" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle cx="24" cy="24" r="20" fill={`url(#${id("halo")})`} />
        <g className="glow-star__rays">
          <rect x="23.4" y="0" width="1.2" height="48" fill={`url(#${id("ray-v")})`} />
          <rect x="0" y="23.4" width="48" height="1.2" fill={`url(#${id("ray-h")})`} />
          <rect x="23.6" y="9" width="0.8" height="30" fill={`url(#${id("ray-v")})`} transform="rotate(45 24 24)" opacity="0.6" />
          <rect x="23.6" y="9" width="0.8" height="30" fill={`url(#${id("ray-v")})`} transform="rotate(-45 24 24)" opacity="0.6" />
        </g>
        <path
          className="glow-star__core"
          d="M24 10 C25 20 28 23 38 24 C28 25 25 28 24 38 C23 28 20 25 10 24 C20 23 23 20 24 10 Z"
          fill={`url(#${id("core")})`}
        />
      </svg>
    </span>
  );
}
