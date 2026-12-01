import { getTranslations, setRequestLocale } from "next-intl/server";
import { CopyEmail } from "@/components/contact/CopyEmail";
import { DriftLayer } from "@/components/home/DriftLayer";
import { contact, isPlaceholder } from "@/content/site";
import type { Locale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/metadata";
import "./contact.css";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props) {
  return pageMetadata((await params).locale, "contact");
}

const MARK: Record<string, string> = { linkedin: "in", x: "X", instagram: "IG", threads: "@" };

const Arrow = () => (
  <svg className="arrow" width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M5 11 11 5M6 5h5v5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const hasEmail = !isPlaceholder(contact.email);

  return (
    <>
      <DriftLayer
        items={[
          { kind: "mist", left: "-6%", top: "20%", w: 380, h: 100, dur: 24 },
          { kind: "mist", left: "74%", top: "72%", w: 320, h: 90, dur: 30 },
          { kind: "orb", left: "40%", top: "14%", w: 54, dur: 10 },
          { kind: "orb", left: "8%", top: "70%", w: 30, dur: 8 },
          { kind: "orb", left: "94%", top: "30%", w: 22, dur: 7 },
        ]}
      />
      <section className="container-site contact-main">
        <div>
          <p className="kicker">{t("contact.kicker")}</p>
          <h1 className="page-title rise-in">{t("contact.title")}</h1>
          <p className="contact-sub rise-in" style={{ animationDelay: "0.1s" }}>
            {t("contact.sub")}
          </p>
          <p className="loc">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="12" cy="9.5" r="2.5" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            {t("location")}
          </p>
        </div>

        <div>
          <div className="mail rise-in" style={{ animationDelay: "0.15s" }}>
            <p className="mail-k">{t("contact.mailLabel")}</p>
            {hasEmail ? (
              <a className="mail-a" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            ) : (
              <span className="mail-a">{contact.email}</span>
            )}
            <div className="mail-row">
              {hasEmail ? (
                <a className="btn btn-p" href={`mailto:${contact.email}`}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" strokeWidth="1.6" />
                    <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                  </svg>
                  {t("contact.send")}
                </a>
              ) : (
                <span className="btn btn-p" aria-disabled="true">
                  {t("contact.send")}
                </span>
              )}
              <CopyEmail email={contact.email} copy={t("contact.copy")} copied={t("contact.copied")} disabled={!hasEmail} />
            </div>
          </div>

          <ul className="socials">
            {contact.socials.map((s, i) => {
              const inner = (
                <>
                  <span className="ico" aria-hidden="true">
                    {MARK[s.id]}
                  </span>
                  <span className="soc-t">
                    <span className="soc-n">{s.name}</span>
                    <span className="soc-h">{s.handle}</span>
                  </span>
                  <Arrow />
                </>
              );
              const style = { animationDelay: `${0.2 + i * 0.08}s` };
              return (
                <li key={s.id}>
                  {isPlaceholder(s.url) ? (
                    <span className="soc" style={style}>
                      {inner}
                    </span>
                  ) : (
                    <a className="soc" href={s.url} target="_blank" rel="noopener" style={style}>
                      {inner}
                      <span className="sr-only">{t("biz.newTab")}</span>
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
