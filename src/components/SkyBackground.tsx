import { makeStars } from "@/lib/stars";

const STARS = makeStars();

/** Aurora bands at the top of the page + twinkling stars. Purely decorative. */
export function SkyBackground() {
  return (
    <div className="sky-layer" aria-hidden="true">
      <div className="aurora">
        <span className="a1" />
        <span className="a2" />
        <span className="a3" />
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
