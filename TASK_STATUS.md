# Task status

_Last updated: 2026-11-26_

## Done
- Landing page (Figma 71:2753) — all sections, lint + build clean.
- Article details page (Figma 71:2413) → `/articles/bat-eyes`
  - Intro band, breadcrumb, byline, "পরে পড়ব" save toggle (localStorage)
  - Article body: hero photo, quick answer, sections, 3-step echolocation explainer, video preview,
    takeaway, sources, tags, share / copy-link
  - Sidebar: scroll-spy table of contents, category list, "জানতে কি?", science-club CTA
  - Related articles (3 cards), shared header + footer
  - Landing bat article card links to the page; header/footer links now `/#section` via `next/link`
  - Checked at 1920, 1366 and 390 widths

- Video Lab page (Figma 152:2) → `/video-lab`
  - Search, category filter, newest/oldest sort, load more, YouTube player dialog (youtube-nocookie)
  - Header "ভিডিও ল্যাব" links here and turns yellow on this page
  - Checked at 1920 and 390 widths

- Quiz Zone page (Figma 160:2) → `/quiz-zone`
  - Daily quiz (one attempt, result remembered), how-to steps, top 10 (podium + list, redesigned for clarity), monthly winners with month
    picker, next-week study (shared StudyPanel extracted from the landing page)
  - Checked at 1920 and 390 widths

- Science Club page (Figma 162:2) → `/science-club`
  - Hero, about + 3 pillars, album gallery with filters, ambassador/volunteer role cards, how-to-register
  - Checked at 1920 and 390 widths

- Club registration form (Figma 163:102) → `/science-club/register`, linked from both role cards
  - Validation, drag & drop uploads with preview, Bangla-digit phone support, success screen — tested headless

- Quiz study reader (Figma 160:326) → `/quiz-zone/study/[lesson]`, linked from every topic + "পড়া শুরু করো"
  - Lesson sidebar, reading progress + "পড়া শেষ ✓" (localStorage), next-lesson card — tested headless

- Login + signup pages → `/login`, `/signup` (no Figma; site style), validation, password show/hide + strength
  meter, header account icon — tested headless

- "সব ক্যাটাগরি" page → `/categories` (minimal, no Figma): 6 tinted cards with art + article counts

- Category pages → `/categories/[slug]`: articles grouped by month with jump pills, landing ArticleCard, empty
  state, "অন্য ক্যাটাগরি দেখো"; all category links site-wide point here

## Open / next
- Categories: real publish dates for articles (5 of 6 are placeholders); articles for the 4 empty categories.
- **Accounts: real auth backend** (`NEXT_PUBLIC_AUTH_API_URL`), session/logged-in header state, password reset.
- Science Club: **set `NEXT_PUBLIC_CLUB_REGISTRATION_ENDPOINT`** so registrations are actually received; album pages.
- Quiz Zone: real accounts/XP, daily question source, full leaderboard page.
- Study reader: content for lessons 2–5 (only lesson 1 exists in Figma).
- **Video Lab: add real YouTube links** in `src/data/videos.ts` (all 8 `youtube` fields are empty) + playlist URLs.
- Detail pages for the other 5 landing articles (copy not in Figma yet) — related cards / tags link to `#`.
- Video play buttons have no source (landing + article).
- Newsletter endpoint, footer address/phone, remaining `href="#"` placeholders.
- Article-frame footer is a simplified variant of the landing footer; the landing one is reused (confirm with design).
