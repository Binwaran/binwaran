import { getLocale, getTranslations } from "next-intl/server";
import { businesses, isPlaceholder, type Business } from "@/content/site";
import type { Locale } from "@/i18n/routing";
import { ClampedDesc } from "./ClampedDesc";
import { DriftLayer } from "./DriftLayer";
import { ScrollReveal } from "./ScrollReveal";
import { ShotCard } from "./ShotCard";

// Placeholder mock colours until real screenshots are added
const MOCK: Record<string, [string, string]> = {
  trisilar: ["#2FBF94", "#1F7A8C"],
  sprouting: ["#7FD8A8", "#2E9E6E"],
  unai: ["#6FCFE0", "#2FBF94"],
  studio: ["#A8E3F0", "#4FB3A0"],
  trillions: ["#BFF0E0", "#1F7A8C"],
};

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M5 11 11 5M6 5h5v5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export async function Ventures() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("biz");
  const count = String(businesses.length).padStart(2, "0");

  return (
    <section id="ventures" className="ventures" aria-labelledby="ventures-title">
      <DriftLayer
        items={[
          { kind: "orb", left: "6%", top: "4%", w: 46, dur: 9 },
          { kind: "orb", left: "88%", top: "10%", w: 28, dur: 7 },
          { kind: "orb", left: "48%", top: "22%", w: 18, dur: 6 },
          { kind: "orb", left: "92%", top: "36%", w: 60, dur: 12 },
          { kind: "orb", left: "3%", top: "52%", w: 34, dur: 10 },
          { kind: "orb", left: "52%", top: "64%", w: 22, dur: 8 },
          { kind: "orb", left: "90%", top: "80%", w: 40, dur: 11 },
          { kind: "mist", left: "30%", top: "30%", w: 420, h: 110, dur: 30 },
          { kind: "mist", left: "40%", top: "74%", w: 360, h: 100, dur: 26 },
        ]}
      />
      <ScrollReveal />
      <div className="container-site">
        <div className="sec-head">
          <div>
            <p className="kicker">{t("kicker")}</p>
            <h2 className="sec-title" id="ventures-title">
              {t("title")}
            </h2>
          </div>
          <span className="sec-count">
            {count} — {t("count")}
          </span>
        </div>

        {businesses.map((b, i) => (
          <BusinessRow key={b.id} b={b} index={i} locale={locale} t={t} />
        ))}
      </div>
    </section>
  );
}

function BusinessRow({
  b,
  index,
  locale,
  t,
}: {
  b: Business;
  index: number;
  locale: Locale;
  t: Awaited<ReturnType<typeof getTranslations<"biz">>>;
}) {
  const hasUrl = !isPlaceholder(b.url);
  const [c1, c2] = MOCK[b.id] ?? ["#2FBF94", "#1F7A8C"];

  const overlay = (
    <>
      <p className="over-name">{b.name}</p>
      {hasUrl ? (
        <a className="over-btn" href={b.url} target="_blank" rel="noopener">
          {t("visit")}
          <Arrow />
          <span className="sr-only">{t("newTab")}</span>
        </a>
      ) : (
        <span className="over-btn" aria-disabled="true">
          {t("visit")}
        </span>
      )}
    </>
  );

  return (
    <article className={index % 2 === 1 ? "biz biz--rev" : "biz"} aria-labelledby={`biz-${b.id}`}>
      <ShotCard tapLabel={t("showDetails", { company: b.name })} overlay={overlay}>
        <span className="bar" aria-hidden="true">
          <i />
          <i />
          <i />
          <em className="url">{b.domain}</em>
        </span>
        {b.screenshotProvided ? (
          // eslint-disable-next-line @next/next/no-img-element -- static export
          <img className="shot-img" src={b.screenshot} alt="" width={1600} height={1000} loading="lazy" decoding="async" />
        ) : (
          <span className="mock" aria-hidden="true">
            <span className="mock-hero" style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}>
              <span style={{ width: "56%", height: 16 }} />
              <span style={{ width: "38%" }} />
            </span>
            <span className="mock-row">
              <span />
              <span />
              <span />
            </span>
            <span className="shot-label">{t("shotPending")}</span>
          </span>
        )}
      </ShotCard>

      <div className="info">
        <span className="idx">{String(index + 1).padStart(2, "0")}</span>
        <br />
        <span className="cat">{b.category[locale]}</span>
        <h3 className="biz-name" id={`biz-${b.id}`}>
          {b.name}
        </h3>
        <ClampedDesc text={b.description[locale]} more={t("more")} less={t("less")} />
        <dl className="role">
          <dt>{t("role")}</dt>
          <dd>{b.role[locale]}</dd>
        </dl>
        {hasUrl ? (
          <a className="visit" href={b.url} target="_blank" rel="noopener">
            {b.domain}
            <Arrow />
            <span className="sr-only">{t("newTab")}</span>
          </a>
        ) : (
          <span className="visit visit--pending">{b.domain}</span>
        )}
      </div>
    </article>
  );
}
