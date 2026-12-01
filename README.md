# Nofffie — Personal Website

Trilingual (EN / ไทย / 中文) personal site: Home, Gallery, Contact.
Next.js (App Router) + TypeScript + Tailwind CSS v4 + next-intl, exported as fully static HTML.

## Commands

```bash
npm install
npm run dev        # http://localhost:3000/en
npm run build      # static site in ./out
npm run lint
npm run typecheck
```

## Where to edit content

| What | File |
|---|---|
| Businesses, gallery items, contact email/socials, asset paths, site URL | `src/content/site.ts` |
| UI copy (nav, headings, buttons) per language | `messages/en.json`, `messages/th.json`, `messages/zh.json` |
| Images | `public/images/` (portrait, business screenshots, gallery, OG image) |

Values in `[BRACKETS]` are placeholders waiting for real content.

## Routes

`/en`, `/th`, `/zh` + `/gallery`, `/contact`. `/` forwards to `/en/`.
