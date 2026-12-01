/**
 * Single source of truth for site content.
 * Edit this file (and /messages/*.json for UI copy) to update the site —
 * no component changes needed.
 *
 * Anything wrapped in [BRACKETS] is a placeholder waiting for real content.
 * Use `isPlaceholder()` to detect them; components render placeholders safely
 * (e.g. links become non-clickable until a real URL is provided).
 */
import type { Locale } from "@/i18n/routing";

export type Localized<T = string> = Record<Locale, T>;

export const isPlaceholder = (value: string | null | undefined): boolean =>
  !value || /^\[.*\]$/.test(value.trim());

/* ------------------------------------------------------------------ */
/* Site                                                                */
/* ------------------------------------------------------------------ */

export const site = {
  /** Production origin, used for canonical/hreflang/sitemap/OG. No trailing slash. */
  url: "https://[SITE_DOMAIN]",
  ogImage: "/images/og.png", // 1200×630 — [OG_IMAGE] not yet provided
} as const;

/** Valid absolute origin for metadata even while `site.url` is a placeholder. */
export const siteOrigin = isPlaceholder(site.url.replace("https://", ""))
  ? "https://example.com"
  : site.url;

/* ------------------------------------------------------------------ */
/* Person                                                              */
/* ------------------------------------------------------------------ */

export type PersonName = { given: string; family: string; nick: string };

const CHINESE_GIVEN_NAME = "[CHINESE_GIVEN_NAME]";
const CHINESE_SURNAME = "[CHINESE_SURNAME]";

const enName: PersonName = { given: "Binwaran", family: "Milinthajinda", nick: "Nofffie" };

export const person: { name: Localized<PersonName> } = {
  name: {
    en: enName,
    th: { given: "พิณทร์วรันญ์", family: "มิลินทจินดา", nick: "น๊อฟฟี่" },
    // Falls back to English until the Chinese name is provided.
    zh: {
      given: isPlaceholder(CHINESE_GIVEN_NAME) ? enName.given : CHINESE_GIVEN_NAME,
      family: isPlaceholder(CHINESE_SURNAME) ? enName.family : CHINESE_SURNAME,
      nick: "Nofffie",
    },
  },
};

export const portrait = {
  /** Full-body cut-out PNG with transparent background (desktop). */
  full: "/images/portrait/portrait-full.png", // [PORTRAIT_FULL] not yet provided
  /** Half-body crop (mobile). */
  half: "/images/portrait/portrait-half.png", // [PORTRAIT_HALF] not yet provided
  provided: false,
};

/* ------------------------------------------------------------------ */
/* Businesses (rendered in this order)                                 */
/* ------------------------------------------------------------------ */

export type Business = {
  id: string;
  name: string;
  /** Display domain, e.g. "trisilar.com". Placeholder allowed. */
  domain: string;
  /** Full URL opened by "Visit website". Placeholder allowed. */
  url: string;
  role: Localized;
  category: Localized;
  description: Localized;
  /** 16:10 website screenshot. */
  screenshot: string;
  screenshotProvided: boolean;
};

export const businesses: Business[] = [
  {
    id: "trisilar",
    name: "Trisilar Pte. Ltd.",
    domain: "trisilar.com",
    url: "https://trisilar.com",
    role: { en: "Founder", th: "ผู้ก่อตั้ง", zh: "创始人" },
    category: {
      en: "Global SaaS · Singapore",
      th: "SaaS ระดับโลก · สิงคโปร์",
      zh: "全球SaaS · 新加坡",
    },
    description: {
      en: "A Singapore-based SaaS company building AI products for businesses worldwide — including Wiivy, an AI content creation and auto-posting platform.",
      th: "บริษัทซอฟต์แวร์ SaaS จากสิงคโปร์ พัฒนาผลิตภัณฑ์ AI สำหรับธุรกิจทั่วโลก รวมถึง Wiivy แพลตฟอร์มสร้างคอนเทนต์ด้วย AI และโพสต์อัตโนมัติ",
      zh: "总部位于新加坡的SaaS公司，为全球企业打造AI产品，包括AI内容创作与自动发布平台Wiivy。",
    },
    screenshot: "/images/business/shot-trisilar.webp",
    screenshotProvided: false,
  },
  {
    id: "sprouting",
    name: "Sprouting Tech",
    domain: "sproutingtechhub.com",
    url: "https://sproutingtechhub.com",
    role: { en: "Founder & Director", th: "ผู้ก่อตั้งและกรรมการ", zh: "创始人兼董事" },
    category: {
      en: "Software & AI automation · Thailand",
      th: "ซอฟต์แวร์และ AI Automation · ไทย",
      zh: "软件与AI自动化 · 泰国",
    },
    description: {
      en: "A Thailand-based software studio delivering websites, applications and AI automation for businesses, built on an AI-first development process.",
      th: "บริษัทพัฒนาซอฟต์แวร์ในประเทศไทย รับทำเว็บไซต์ แอปพลิเคชัน และระบบ AI Automation ให้ธุรกิจ ด้วยกระบวนการพัฒนาแบบ AI-first",
      zh: "泰国软件开发公司，以AI优先的开发流程，为企业提供网站、应用程序与AI自动化系统。",
    },
    screenshot: "/images/business/shot-sprouting.webp",
    screenshotProvided: false,
  },
  {
    id: "unai",
    name: "uNAI-Cloud",
    domain: "[UNAI_URL]",
    url: "[UNAI_URL]",
    role: { en: "Co-founder", th: "ผู้ร่วมก่อตั้ง", zh: "联合创始人" },
    category: {
      en: "AI training · Organizations & education",
      th: "อบรม AI · องค์กรและการศึกษา",
      zh: "AI培训 · 企业与教育",
    },
    description: {
      en: "AI training for organizations and education — practical courses and workshops that put AI to work in real jobs.",
      th: "แบรนด์ฝึกอบรมด้าน AI สำหรับองค์กรและสถาบันการศึกษา ออกแบบหลักสูตรและเวิร์กช็อปที่นำ AI ไปใช้ได้จริงในงาน",
      zh: "面向企业与教育机构的AI培训品牌，提供可落地的AI课程与工作坊。",
    },
    screenshot: "/images/business/shot-unai.webp",
    screenshotProvided: false,
  },
  {
    id: "studio",
    name: "Nofffie Studio",
    domain: "[STUDIO_URL]",
    url: "[STUDIO_URL]",
    role: { en: "[ROLE — confirm]", th: "[ROLE — confirm]", zh: "[ROLE — confirm]" },
    category: {
      en: "Games & creative · Kickstarter",
      th: "เกมและงานสร้างสรรค์ · Kickstarter",
      zh: "游戏与创意 · Kickstarter",
    },
    description: {
      en: "A game and creative studio crowdfunding original projects on Kickstarter, including Through the Woods: No Safe Path and The Mandara Tarot.",
      th: "สตูดิโอเกมและงานสร้างสรรค์ ระดมทุนผลงานออริจินัลบน Kickstarter เช่น Through the Woods: No Safe Path และ The Mandara Tarot",
      zh: "游戏与创意工作室，在Kickstarter上众筹原创作品，包括《Through the Woods: No Safe Path》与《The Mandara Tarot》。",
    },
    screenshot: "/images/business/shot-studio.webp",
    screenshotProvided: false,
  },
  {
    id: "trillions",
    name: "Trillions Trade",
    domain: "[TRILLIONS_URL]",
    url: "[TRILLIONS_URL]",
    role: { en: "[ROLE — confirm]", th: "[ROLE — confirm]", zh: "[ROLE — confirm]" },
    category: {
      en: "Wholesale marketplace · Thai products",
      th: "ตลาดค้าส่ง · สินค้าไทย",
      zh: "批发平台 · 泰国商品",
    },
    description: {
      en: "A wholesale marketplace bringing Thai products to the global market — starting with clothing, with more categories to follow.",
      th: "ตลาดค้าส่งออนไลน์ที่นำสินค้าไทยสู่ตลาดโลก เริ่มต้นจากหมวดเสื้อผ้า และขยายสู่สินค้าหมวดอื่นต่อไป",
      zh: "将泰国商品推向全球市场的批发平台，从服装品类起步，逐步拓展更多品类。",
    },
    screenshot: "/images/business/shot-trillions.webp",
    screenshotProvided: false,
  },
];

/* ------------------------------------------------------------------ */
/* Gallery                                                             */
/* ------------------------------------------------------------------ */

export const galleryCategories = ["work", "talks", "events", "life"] as const;
export type GalleryCategory = (typeof galleryCategories)[number];

export type GalleryItem = {
  id: string;
  category: GalleryCategory;
  /** Path to the photo. Placeholder allowed. */
  src: string;
  /** Intrinsic size, used to reserve space (no layout shift). */
  width: number;
  height: number;
  caption: Localized;
  /** ISO date (YYYY-MM-DD) or placeholder. */
  date: string;
};

const captionPlaceholder: Localized = {
  en: "[Caption]",
  th: "[คำบรรยาย]",
  zh: "[说明]",
};

/** Placeholder tiles so the layout can be reviewed. Replace with real photos. */
const placeholderLayout: Array<[GalleryCategory, number]> = [
  ["work", 340], ["talks", 240], ["events", 300], ["life", 220],
  ["talks", 360], ["work", 260], ["life", 280], ["events", 340],
  ["work", 230], ["talks", 300], ["life", 250], ["events", 320],
];

export const gallery: GalleryItem[] = placeholderLayout.map(([category, h], i) => ({
  id: `placeholder-${i + 1}`,
  category,
  src: "[GALLERY_PHOTO]",
  width: 400,
  height: h,
  caption: captionPlaceholder,
  date: "[DATE]",
}));

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export type Social = {
  id: "linkedin" | "x" | "instagram" | "threads";
  name: string;
  url: string;
  handle: string;
};

export const contact: { email: string; socials: Social[] } = {
  email: "[BUSINESS_EMAIL]",
  socials: [
    { id: "linkedin", name: "LinkedIn", url: "[LINKEDIN_URL]", handle: "[LINKEDIN_HANDLE]" },
    { id: "x", name: "X", url: "[X_URL]", handle: "[X_HANDLE]" },
    { id: "instagram", name: "Instagram", url: "[INSTAGRAM_URL]", handle: "[INSTAGRAM_HANDLE]" },
    { id: "threads", name: "Threads", url: "[THREADS_URL]", handle: "[THREADS_HANDLE]" },
  ],
};
