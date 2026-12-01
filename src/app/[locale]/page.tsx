import { getTranslations, setRequestLocale } from "next-intl/server";
import { CrystalMark } from "@/components/CrystalMark";
import { person } from "@/content/site";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  return pageMetadata((await params).locale, "home");
}

// Phase 1 shell: name block only. Hero visuals, businesses and CTA land in Phase 2.
export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const n = person.name[locale];

  return (
    <section className="container-site" style={{ paddingBlock: "120px 160px" }}>
      <p className="kicker rise-in">{t("hero.kicker")}</p>
      <h1 className="rise-in" style={{ margin: 0, fontWeight: 600, lineHeight: 1.05, letterSpacing: "-0.02em" }}>
        <span style={{ display: "block", fontSize: "clamp(40px, 6vw, 90px)" }}>{n.given}</span>
        <span style={{ display: "block", fontSize: "clamp(40px, 6vw, 90px)", fontWeight: 300, color: "var(--text-muted)" }}>
          {n.family}
        </span>
        <span style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 18, fontSize: "clamp(28px, 3.4vw, 48px)", color: "var(--mint)" }}>
          <CrystalMark size={30} detailed={false} />
          {n.nick}
        </span>
      </h1>
      <p className="rise-in" style={{ maxWidth: 480, marginTop: 28, fontSize: 18, color: "var(--text-muted)" }}>
        {t("hero.tagline")}
      </p>
    </section>
  );
}
