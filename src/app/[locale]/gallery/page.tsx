import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  return pageMetadata((await params).locale, "gallery");
}

// Phase 1 shell: page header only. Filters, masonry and lightbox land in Phase 3.
export default async function GalleryPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("gallery");

  return (
    <section className="container-site" style={{ paddingBlock: "88px 160px" }}>
      <p className="kicker">{t("kicker")}</p>
      <h1 className="rise-in" style={{ margin: 0, fontSize: "clamp(40px, 5.4vw, 76px)", fontWeight: 600, letterSpacing: "-0.02em" }}>
        {t("title")}
      </h1>
      <p className="rise-in" style={{ maxWidth: 520, marginTop: 16, fontSize: 17, lineHeight: 1.6, color: "var(--text-muted)" }}>
        {t("sub")}
      </p>
    </section>
  );
}
