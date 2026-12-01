import { getTranslations, setRequestLocale } from "next-intl/server";
import { DriftLayer } from "@/components/home/DriftLayer";
import { GalleryView, type GalleryTile } from "@/components/gallery/GalleryView";
import { gallery, galleryCategories, isPlaceholder } from "@/content/site";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import "./gallery.css";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  return pageMetadata((await params).locale, "gallery");
}

const DATE_PLACEHOLDER: Record<Locale, string> = { en: "[Date]", th: "[วันที่]", zh: "[日期]" };

export default async function GalleryPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("gallery");

  const fmt = new Intl.DateTimeFormat(locale === "zh" ? "zh-Hans" : locale, { year: "numeric", month: "short" });
  const tiles: GalleryTile[] = gallery.map((g, i) => {
    const categoryLabel = t(`filters.${g.category}`);
    return {
      id: g.id,
      category: g.category,
      categoryLabel,
      src: isPlaceholder(g.src) ? null : g.src,
      width: g.width,
      height: g.height,
      caption: g.caption[locale],
      date: isPlaceholder(g.date) ? DATE_PLACEHOLDER[locale] : fmt.format(new Date(g.date)),
      aria: t("photoLabel", { n: i + 1, category: categoryLabel }),
    };
  });

  return (
    <>
      <section className="page-head">
        <DriftLayer
          items={[
            { kind: "orb", left: "70%", top: "18%", w: 64, dur: 11 },
            { kind: "orb", left: "84%", top: "52%", w: 28, dur: 8 },
            { kind: "orb", left: "58%", top: "62%", w: 18, dur: 6 },
          ]}
        />
        <div className="container-site" style={{ position: "relative", zIndex: 2 }}>
          <p className="kicker">{t("kicker")}</p>
          <h1 className="page-title rise-in">{t("title")}</h1>
          <p className="page-sub rise-in" style={{ animationDelay: "0.1s" }}>
            {t("sub")}
          </p>
        </div>
      </section>
      <div className="container-site">
        <GalleryView
          tiles={tiles}
          labels={{
            filtersLabel: t("title"),
            filters: [{ id: "all", label: t("filters.all") }, ...galleryCategories.map((c) => ({ id: c, label: t(`filters.${c}`) }))],
            prev: t("prev"),
            next: t("next"),
            close: t("close"),
          }}
        />
      </div>
    </>
  );
}
