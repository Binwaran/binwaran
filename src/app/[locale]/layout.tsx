import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Noto_Sans_SC, Noto_Sans_Thai, Sora } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { AuroraSky, SkyBackground } from "@/components/SkyBackground";
import { VisibilityPause } from "@/components/VisibilityPause";
import { INTRO_KEY } from "@/lib/intro";
import { htmlLang, routing } from "@/i18n/routing";
import "../globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-sora",
  display: "swap",
});
const notoThai = Noto_Sans_Thai({
  subsets: ["thai"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-thai",
  display: "swap",
});
// CJK font is split by unicode-range; the browser only fetches the chunks a page uses.
const notoSC = Noto_Sans_SC({
  weight: ["300", "400", "600", "700"],
  variable: "--font-sc",
  display: "swap",
  preload: false,
});

type Props = { children: ReactNode; params: Promise<{ locale: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = { themeColor: "#04120F", colorScheme: "dark" };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  return { applicationName: t("meta.siteName") };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale });

  return (
    <html
      lang={htmlLang[locale]}
      className={`${sora.variable} ${notoThai.variable} ${notoSC.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Home intro plays once per session: mark it done before first paint */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("${INTRO_KEY}"))document.documentElement.setAttribute("data-intro","done")}catch(e){}`,
          }}
        />
      </head>
      <body>
        <NextIntlClientProvider>
          <a href="#main" className="skip-link">
            {t("a11y.skip")}
          </a>
          <AuroraSky />
          <div className="site">
            <SkyBackground />
            <SiteHeader />
            <main id="main">{children}</main>
            <SiteFooter />
          </div>
          <VisibilityPause />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
