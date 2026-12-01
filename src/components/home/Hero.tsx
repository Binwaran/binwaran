import type { CSSProperties } from "react";
import { getLocale, getTranslations } from "next-intl/server";
import { CrystalMark } from "@/components/CrystalMark";
import { person, portrait } from "@/content/site";
import type { Locale } from "@/i18n/routing";
import { DriftLayer } from "./DriftLayer";
import { HeroFx } from "./HeroFx";
import { IntroFlag } from "./IntroFlag";

const FACETS: Array<{ points: string; fill: string; opacity?: number; delay: number; line?: boolean }> = [
  { points: "150,10 230,110 150,140", fill: "#BFF0E0", delay: 0.2 },
  { points: "150,10 70,110 150,140", fill: "#E6FAF3", delay: 0.35 },
  { points: "230,110 250,300 150,140", fill: "#8FDCC4", delay: 0.5 },
  { points: "70,110 50,300 150,140", fill: "#CFF3EA", delay: 0.65 },
  { points: "150,140 250,300 150,410", fill: "#6FCDB1", delay: 0.8 },
  { points: "150,140 50,300 150,410", fill: "#A8E3F0", delay: 0.95 },
  { points: "150,140 200,250 150,330 100,250", fill: "#FFFFFF", opacity: 0.55, delay: 1.2 },
  { points: "150,10 150,410", fill: "none", delay: 1.4, line: true },
];

export async function Hero() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations("hero");
  const n = person.name[locale];

  return (
    <section className="hero" aria-labelledby="hero-name">
      <IntroFlag />
      <HeroFx />
      <DriftLayer
        items={[
          { kind: "mist", left: "-4%", top: "14%", w: 340, h: 90, dur: 22 },
          { kind: "mist", left: "78%", top: "70%", w: 280, h: 80, dur: 28 },
        ]}
      />
      <div className="container-site hero-grid">
        <div className="stage">
          <div className="orbits" aria-hidden="true">
            <div className="orbit o1"><div className="ring"><span className="dot" /></div></div>
            <div className="orbit o2"><div className="ring"><span className="dot" /></div></div>
            <div className="orbit o3"><div className="ring"><span className="dot" /></div></div>
          </div>
          <svg className="crystal" viewBox="0 0 300 420" aria-hidden="true">
            {FACETS.map((f, i) =>
              f.line ? (
                <polyline key={i} className="facet" points={f.points} stroke="#FFFFFF" strokeOpacity={0.7} fill="none" style={{ animationDelay: `${f.delay}s` }} />
              ) : (
                <polygon key={i} className="facet" points={f.points} fill={f.fill} fillOpacity={f.opacity} style={{ animationDelay: `${f.delay}s` }} />
              ),
            )}
          </svg>
          <div className="portrait-aura" aria-hidden="true" />
          <div className="portrait" style={{ "--portrait-mask": `url(${portrait.src})` } as CSSProperties}>
            {/* eslint-disable-next-line @next/next/no-img-element -- static export, pre-optimised WebP */}
            <img
              className="portrait__img"
              src={portrait.src}
              width={portrait.width}
              height={portrait.height}
              alt={t("portraitAlt")}
              fetchPriority="high"
              decoding="async"
            />
            <div className="portrait__glare" aria-hidden="true" />
          </div>
        </div>

        <div className="hero-copy">
          <p className="kicker intro-up">{t("kicker")}</p>
          <h1 className="names" id="hero-name">
            <span className="n1 intro-up">{n.given}</span>
            <span className="n2 intro-up">{n.family}</span>
            <span className="n3 intro-up">
              <CrystalMark size={30} detailed={false} />
              {n.nick}
            </span>
          </h1>
          <p className="tagline intro-up">{t("tagline")}</p>
          <a className="scroll-cue intro-up" href="#ventures">
            <span className="line" aria-hidden="true" />
            {t("scroll")}
          </a>
        </div>
      </div>
    </section>
  );
}
