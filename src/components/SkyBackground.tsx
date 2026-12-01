import type { CSSProperties } from "react";
import { makeStarDust, makeStars } from "@/lib/stars";
import { AuroraCanvas } from "./AuroraCanvas";

const STARS = makeStars();
const DUST = {
  "--dust-a": makeStarDust(420, 60, 11),
  "--dust-b": makeStarDust(690, 90, 23),
} as CSSProperties;

/** Black galaxy sky: nebula + milky way + star dust + aurora curtains + twinkling stars. Decorative only. */
export function SkyBackground() {
  return (
    <div className="sky-layer" aria-hidden="true">
      <div className="nebula" />
      <div className="milky-way" />
      <div className="star-dust" style={DUST} />
      <div className="aurora">
        <AuroraCanvas />
        <div className="aurora__fallback" />
      </div>
      {STARS.map((st, i) => (
        <span
          key={i}
          className={st.big ? "star star--big" : "star"}
          style={{
            left: `${st.x}%`,
            top: `${st.y}%`,
            animationDuration: `${st.duration}s`,
            animationDelay: `${st.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
