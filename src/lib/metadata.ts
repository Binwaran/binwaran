import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { site, siteOrigin } from "@/content/site";
import { htmlLang, routing, type Locale } from "@/i18n/routing";

type PageKey = "home" | "gallery" | "contact";

const PATHS: Record<PageKey, string> = { home: "/", gallery: "/gallery/", contact: "/contact/" };

const localized = (locale: Locale, page: PageKey) =>
  `/${locale}${PATHS[page] === "/" ? "/" : PATHS[page]}`;

/** Per-page, per-locale title/description + canonical + hreflang alternates + OG. */
export async function pageMetadata(locale: Locale, page: PageKey): Promise<Metadata> {
  const t = await getTranslations({ locale });
  const title =
    page === "home" ? t("meta.homeTitle") : `${t(`meta.${page}Title`)} — ${t("meta.siteName")}`;
  const description =
    page === "home" ? t("hero.tagline") : page === "gallery" ? t("gallery.sub") : t("contact.sub");

  const languages: Record<string, string> = Object.fromEntries(
    routing.locales.map((l) => [htmlLang[l], localized(l, page)]),
  );
  languages["x-default"] = localized(routing.defaultLocale, page);

  return {
    metadataBase: new URL(siteOrigin),
    title,
    description,
    alternates: { canonical: localized(locale, page), languages },
    openGraph: {
      type: "website",
      siteName: t("meta.siteName"),
      title,
      description,
      url: localized(locale, page),
      locale: htmlLang[locale],
      images: [{ url: site.ogImage, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", title, description, images: [site.ogImage] },
  };
}
