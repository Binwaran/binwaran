import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  return pageMetadata((await params).locale, "contact");
}

// Phase 1 shell: page header only. Email card and social cards land in Phase 3.
export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();

  return (
    <section className="container-site" style={{ paddingBlock: "96px 160px" }}>
      <p className="kicker">{t("contact.kicker")}</p>
      <h1 className="rise-in" style={{ margin: 0, fontSize: "clamp(40px, 5.4vw, 76px)", fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.05 }}>
        {t("contact.title")}
      </h1>
      <p className="rise-in" style={{ maxWidth: 440, marginTop: 20, fontSize: 17, lineHeight: 1.65, color: "var(--text-muted)" }}>
        {t("contact.sub")}
      </p>
      <p style={{ marginTop: 32, fontSize: 14, color: "var(--text-muted)" }}>{t("location")}</p>
    </section>
  );
}
