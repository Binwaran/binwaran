"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { localeLabel, htmlLang, routing } from "@/i18n/routing";
import { GlowStar } from "./home/GlowStar";

const NAV = [
  { href: "/", key: "home" },
  { href: "/gallery", key: "gallery" },
  { href: "/contact", key: "contact" },
] as const;

const normalize = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p) || "/";

export function SiteHeader() {
  const t = useTranslations();
  const locale = useLocale();
  const pathname = normalize(usePathname());

  return (
    <header className="site-header">
      <div className="container-site site-header__inner">
        <Link href="/" className="brand" aria-label={t("a11y.homeLink")}>
          <GlowStar size={30} idPrefix="logo-star" />
          Nofffie
        </Link>

        <nav className="site-header__nav" aria-label={t("a11y.mainNav")}>
          <ul className="nav-links">
            {NAV.map((item) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  className="nav-link"
                  aria-current={pathname === item.href ? "page" : undefined}
                >
                  {t(`nav.${item.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Switching language keeps the current page */}
        <nav aria-label={t("a11y.language")}>
          <ul className="lang-switch">
          {routing.locales.map((l) => (
            <li key={l}>
              <Link
                href={pathname}
                locale={l}
                lang={htmlLang[l]}
                hrefLang={htmlLang[l]}
                aria-current={l === locale ? "true" : undefined}
              >
                {localeLabel[l]}
              </Link>
            </li>
          ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
