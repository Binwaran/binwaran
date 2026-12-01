import { getLocale, getTranslations } from "next-intl/server";
import { person } from "@/content/site";
import type { Locale } from "@/i18n/routing";

export async function SiteFooter() {
  const locale = (await getLocale()) as Locale;
  const t = await getTranslations();
  const n = person.name[locale];
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container-site site-footer__inner">
        <span>
          © {year} {n.given} {n.family} ({n.nick})
        </span>
        <span>{t("location")}</span>
      </div>
    </footer>
  );
}
