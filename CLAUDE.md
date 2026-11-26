# CLAUDE.md — খুদে বিজ্ঞানী (Khudebiggani) website

Bangla-language landing page for a non-profit kids' science platform, built from the Figma file
**khudebiggani-website-new** → frame `71:2753` "khudebiggani landing page" (1920 × 9098 artboard).

@AGENTS.md

## Stack

- **Next.js 16** (App Router, `src/` dir, Turbopack, `cacheComponents` on) + **React 19** + **TypeScript**
- **Tailwind CSS v4** — config lives in CSS (`@theme` in `src/app/globals.css`), there is no `tailwind.config.*`
- Fonts via `next/font/google`: **Hind Siliguri** (400/500/600/700, all UI text) and **Noto Sans Bengali** 700
  (only the "আজকের চ্যালেঞ্জ" badge → `font-noto`)
- No UI/animation libraries. All motion is CSS transitions/keyframes + small client hooks.

## Commands

```bash
npm run dev      # http://localhost:3000
npm run build    # production build (also generates the global LayoutProps types)
npm run start    # serve the build
npm run lint     # eslint (must stay clean)
```

`npx tsc --noEmit` reports `Cannot find name 'LayoutProps'` until `next build`/`next dev` has generated
route types once — that's expected, not a bug.

## Layout of the code

```
src/
  app/
    layout.tsx        fonts, <html lang="bn">, metadata
    page.tsx          composes the sections in page order
    categories/       "সব ক্যাটাগরি" page (no Figma — minimal, site style), linked from the landing button
      [slug]/         one category's articles grouped by month (landing ArticleCard), static per category
    login/, signup/   account pages (no Figma frame — built in the site's style), AuthShell + forms
    science-club/     Science Club page (Figma 162:2) — data in data/scienceClub.ts
      register/       registration form (Figma 163:102), ?role=ambassador|volunteer pre-selects the role
    quiz-zone/        Quiz Zone page (Figma 160:2) — data in data/quizZone.ts
      study/[lesson]/ next-week study reader (Figma 160:326), one static page per lesson in studyCourse
    video-lab/        Video Lab page (Figma 152:2) — YouTube videos from data/videos.ts
    articles/[slug]/  article detail page (Figma 71:2413), statically generated from data/articleDetails.ts
    globals.css       @theme tokens, keyframes, .reveal styles, reduced-motion rules
  data/content.ts     ALL landing-page copy + per-item design data (colours, sprite offsets, widths)
  data/scienceClub.ts Science Club: hero, about + pillars, albums (+ filters), roles, register steps
  data/quizZone.ts    Quiz Zone: date/topic, how-to steps, top 10, monthly winners (sprite crops), next week
  data/videos.ts      Video Lab: videos (youtube link per video), categories, playlists, youtubeId()
  data/categoryUtils.ts  articlesIn(slug), byMonth() (bn-BD month labels), categoryHref, getCategory
  data/articleDetails.ts  article pages: blocks (section / steps / video), sidebar, related cards
  components/
    ui/               small reusable pieces
      Artboard.tsx    1920px centred decoration layer (see "Positioning" below)
      Blob.tsx        decorative paint-stroke, positioned by its CENTRE, optional float
      Reveal.tsx      scroll-in fade/slide (IntersectionObserver)
      ArticleCard.tsx landing article card (photo + badge + tinted text) — landing grid + category pages
      CategoryArt.tsx category illustration (incl. layered "মহাকাশ" tile) — landing + /categories
      StudyPanel.tsx  navy topic list + kids photo (landing "PlayAndLearn" and Quiz Zone "next week")
      Logo.tsx        ring + mark + wordmark (variants: white / dark / about)
      PillButton.tsx  orange "Link → Button" with arrow
      TopicBadge.tsx  coloured topic pill (biology/physics/body/robotics)
    article/          article page pieces: ArticleIntro, ArticleBody, ArticleSidebar, RelatedArticles;
                      client leaves: SaveButton (localStorage), ShareActions, TableOfContents (scroll-spy)
    auth/             AuthShell (layout), LoginForm, SignupForm, fields (inputs, password toggle,
                      identifier parser: email or BD mobile, password strength)
    club/             Science Club: ClubSections (server sections), AlbumGallery (client filter pills),
                      RegistrationForm (client: validation, uploads w/ preview, success screen)
    quiz/             Quiz Zone: DailyQuiz (one try/day, localStorage), TopTenBoard (simplified: podium for top 3 + ranked list with XP bars, server component), MonthlyWinners
                      (month <select>), QuizZoneSections (server sections), LessonProgress (study reader:
                      LessonSidebar + MarkComplete sharing a localStorage store via useSyncExternalStore)
    video/            Video Lab: VideoLabProvider (client context: search/category/player), VideoPlayerDialog
                      (<dialog> + youtube-nocookie iframe, mounted only while open), VideoCard, VideoBrowser
                      (pills + grid, sort, load-more), VideoSearch, VideoLabSections (server sections)
    sections/         one file per page section, in page order:
      SiteHeader      fixed navy pill nav, sticks + shadow on scroll, mobile menu   (client)
      Hero            masked space bg + headline + HeroCarousel                     (HeroCarousel = client)
      Categories      "তোমার পছন্দের জগৎ বেছে নাও" — 6 topic tiles
      Articles        "কি? কেন? কিভাবে?" — filters, 2×3 grid, fade + "আরো দেখো"       (client)
      PlayAndLearn    blue cloud sky: QuizCard (client), leaderboard, study list, video
      About           "আমরা কারা" bento cards
      Community       "তুমিও লেখো!" + workshop invitation cards
      Impact          rotating photo wheel, mission line, StatCounter (client), CTA pills
      SiteFooter      newsletter (client), link columns, bottom bar
public/images/        every asset exported from Figma, grouped by section
                      (brand, icons, hero, categories, articles, illustrations, study, video,
                       about, gallery, deco)
```

## Design tokens (globals.css `@theme`)

| Token | Value | Used for |
|---|---|---|
| `brand-orange` | `#f76e48` | primary CTA buttons |
| `brand-coral` | `#ef5e36` | headings/stats accents, workshop CTA |
| `brand-blue` | `#0060ff` | links, active filter, XP |
| `brand-navy` | `#1e40af` | nav pill, study panel, footer |
| `brand-yellow` / `brand-green` | `#f9d30c` / `#58c667` | footer headings, quiz states |
| `ink` / `body` / `muted` | `#040404` / `#47524d` / `#667793` | text |
| `topic-*` | yellow/green/orange/lime | TopicBadge backgrounds |
| `brand-deep`, `heading`, `copy`, `subtle`, `line`, `tint-*` | `#102c83` … | article page (intro band, text, borders, card tints) |
| `ease-out-soft` | `cubic-bezier(.22,1,.36,1)` | every transition |
| `animate-float`, `animate-float-slow`, `animate-wheel`, `animate-fade-in` | | decorative motion |

Prefer these tokens over new hex values. One-off colours that appear once in the design (card tints,
CTA pill colours, medal colours) live next to their data in `content.ts`.

## Positioning conventions (important)

- The design is a 1920px artboard with a **1440px content column** (x 240 → 1680). Section content uses
  `mx-auto max-w-[1440px]` (articles grid 1444, quiz row 1442 — matching Figma exactly).
- **Decorations** (blobs, clouds, squiggles, sky, wave, photo wheel) go inside `<Artboard>` and use the **raw
  Figma artboard coordinates relative to the section's top**. The layer is centred and clipped by the section,
  so decorations stay aligned with the content at any viewport width.
- **Full-bleed backgrounds must NOT live in `<Artboard>`** (it is exactly 1920px, so anything inside leaves
  white gaps on wider screens). Each one is a section-level layer that keeps its design size up to 1920px and
  grows with the viewport above that — never shrinking, never distorting:
  - Hero shape (`Hero.tsx`): width `max(2299px, 119.74vw)`, height fixed 954px (only the mask shape widens;
    the photo scales uniformly).
  - Sky (`PlayAndLearn.tsx`): uniform scale `s = 100vw/1920` expressed as `max(designPx, n·vw)` for width,
    left and top, centred on the SVG's 1920px body.
  - Wave (`Categories.tsx`) and photo wheel (`Impact.tsx`): width `max(1920px, 100vw)`, height from aspect ratio;
    wheel tiles positioned in % and sized `max(px, vw)`.
  - Edge decorations (sky cloud, spiral, loop) are pinned to the viewport edge above 1920px with
    `min(designOffset, calc(50% − 960px + designOffset))`.
  Content-anchored blobs (around headings/cards) stay in `<Artboard>`.
- Content columns use `px-4` until `min-[1480px]`, so nothing touches the screen edge at 1366/1440.
- Verify layout changes at 1366×768, 1440×900, 1920×1080, 2048×900 and 2560×1440 — 0px horizontal overflow.
- Section top offsets (page y): Hero 0 · Categories 1000 · Articles 1600 · PlayAndLearn 3214 (h 2768) ·
  About 5982 · Community 6985 · Impact 7450 (h 854) · Footer 8304 (h 794). Vertical paddings in each section
  are derived from these, so the full page renders at ~9100px on desktop vs 9098 in Figma.
- `get_metadata` child x/y values for rotated/grouped vectors were unreliable in this file — blob centres were
  computed from the `inset-[…%]` values in `get_design_context` (percentages of the 1920×9098 page). Do the same
  when adding decorations.
- **Gotcha:** `<Reveal>` sets the CSS `translate` property, which makes it a containing block. Don't put
  `absolute`-positioned children inside a `<Reveal>` expecting them to anchor to an outer `relative` parent
  (that's why the "সব ক্যাটাগরি" button sits outside it in Categories).
- Tailwind v4 `translate-*`/`rotate-*`/`scale-*` utilities use the individual CSS `translate`/`rotate`/`scale`
  properties. Keyframes here also animate `translate`, so when an element needs both a positioning offset and
  an animation, put them on **separate wrappers** (see `Blob.tsx`).

## Assets

- All images are local under `public/images/…` (downloaded from the Figma MCP; the temporary Figma URLs expire
  after 7 days and must never be used at runtime).
- SVGs keep their exported root `width`/`height`; pass the same numbers as `width`/`height` props. Don't force
  `size-full` on them.
- `illustrations/sprite.png` is one shared illustration sheet. Leaderboard avatars and the two community
  illustrations are crops of it via the exact box size + offset from Figma (`art` in `content.ts`,
  `SpriteArt` in `Community.tsx`).
- Plain `<img>` is used deliberately (pixel-exact sizing, masks, rotated crops); files that use it start with
  `/* eslint-disable @next/next/no-img-element */`. Swap to `next/image` only where it doesn't change layout.

## Interactions & motion

- Header: fixed; at rest identical to the design (top 22px). After 40px of scroll it moves to top 12px and gains
  a shadow. Below `lg` the links collapse into a hamburger menu.
- Hero carousel: infinite loop (3 copies of the cards, silently re-centred), prev/next buttons, 5s autoplay that
  pauses on hover/focus and is disabled under reduced motion.
- Articles: filter pills re-order the six questions and the grid fades in; "আরো দেখো" removes the white fade.
- Quiz: B is pre-selected (as in the design). Submit → green "সঠিক উত্তর! 🎉" or a shake + red/green reveal.
- Study list: hover reveals the arrow and nudges the text (the first row shows the arrow by default, as designed).
- Impact: photo wheel turns slowly (`animate-wheel`, 160s); stats count up in Bangla numerals on first view.
- Everything has hover states. `prefers-reduced-motion` disables animations, reveals and autoplay.
- `Reveal` content renders `opacity: 0` until it is scrolled into view. In headless screenshots, scroll the page
  first (or the headings will look missing).

## Content & placeholders

- All copy is Bangla and verbatim from Figma — edit it in `src/data/content.ts`, not in the components.
- Placeholders from the design that still need real values: footer address "(ঠিকানা প্লেসহোল্ডার)", phone
  `+880 17 0000 0000`, all `href="#"` links, the video (the play button has no source yet), and the newsletter
  form (it only shows a local "ধন্যবাদ ✓" state — wire it to a real endpoint).
- Some article bodies are duplicated in the design (rain/shadow, ant/leaf); they're kept as-is.

## Article pages

- Route `/articles/[slug]`; add an entry to `articleDetails` and it is prerendered. With `cacheComponents`,
  `dynamicParams` is not allowed — unknown slugs fall through to `notFound()`.
- Header/footer are the shared `SiteHeader`/`SiteFooter`; their links use `/#section` + `next/link` so they work
  from sub-pages. A landing `Article` with a `slug` links its card to the detail page (only `bat-eyes` so far).
- The footer in the article frame is a slightly simplified variant (3 socials, smaller headline); the landing
  footer is reused deliberately for consistency.
- Placeholders: related cards, tags and the video play button have no targets yet.

## Video Lab

- Route `/video-lab`. Put each video's YouTube link in `data/videos.ts` → `youtube` (any URL form or bare id).
  Empty links open the player with a "ভিডিওটি শীঘ্রই আসছে!" panel. Thumbnails are the local Figma images.
- The header highlights page links (non-`#` hrefs) yellow on their own route (`usePathname`).
- Search (intro), category pills and the grid share state through `VideoLabProvider`; featured videos are
  listed after the others in the default grid, so "আরও ভিডিও দেখো" reveals them (6 per page).
- Placeholders: playlist links and "সব প্লেলিস্ট দেখো" are `#` until YouTube playlists exist.

## Quiz Zone

- Route `/quiz-zone`; header "কুইজ জোন" and the landing leaderboard's "সব দেখো" link here.
- The daily question is `quiz` in content.ts (shared with the landing QuizCard). The answer is stored under
  `kb:daily-quiz:<date>` in localStorage — change `today.date` in quizZone.ts for a new day's challenge.
- Study reader `/quiz-zone/study/<slug>`: each topic in "পরের সপ্তাহের কুইজের পড়াশোনা" opens its lesson,
  "পড়া শুরু করো" opens lesson 1. Lessons live in `studyCourse.lessons`; only lesson 1 has a `body` in Figma —
  the others render a "শীঘ্রই আসছে" panel until a body is added. Progress (`kb:study-progress`) is local only.
- `StudyPanel` takes `href` as one URL or an array (one per topic).
- Placeholders: "সম্পূর্ণ তালিকা দেখো" is `#`; XP/login are not wired.

## Science Club

- Route `/science-club`; header "বিজ্ঞান ক্লাব" and the article sidebar's club CTA link here.
  "ক্লাবে যুক্ত হও ↓" scrolls to `#join` (the role cards).
- Registration `/science-club/register` (both role buttons link here with `?role=`). Client-side validation:
  required fields, English-only name, BD mobile `01[3-9]XXXXXXXX` (Bangla digits accepted), email, JPG/PNG ≤ 2 MB
  photo + signature (click or drag & drop, with preview), consent, 500-char motivation counter.
- **Submissions go nowhere until `NEXT_PUBLIC_CLUB_REGISTRATION_ENDPOINT` is set** (multipart POST: Formspree,
  Google Apps Script, own API…). Without it the form still validates and shows the success screen.
- Placeholders: album links and "সব অ্যালবাম দেখো" are `#`.

## Accounts (/login, /signup)

- One identifier field accepts an email **or** a BD mobile (Bangla digits / +880 allowed). Signup: name,
  identifier, password (≥ 8, strength meter), confirm, terms. Login: "মনে রাখো", forgot-password hint (email).
- `src/lib/auth.ts` posts JSON to `${NEXT_PUBLIC_AUTH_API_URL}/login|/signup`. **Without that env var nothing is
  stored and any valid input "succeeds"** — it's a UI-only flow until a real auth backend exists. Never store
  passwords client-side.
- Header: round account icon → /login, shown below `lg` and from 1480px (it would collide with the centred links
  in between). Quiz Zone "লগইন করো" step also links to /login.

## Categories

- `categories` (content.ts) have a `slug`; every `Article` has `category` (slug) + `date` (ISO). Only the bat
  article's date is real (১৮ অক্টোবর ২০২৬); the others are placeholders — replace with real publish dates.
- Landing tiles, /categories cards, the article sidebar list and the article breadcrumb all link to
  `/categories/<slug>`. Counts everywhere are computed from `articles` (the Figma sidebar counts were samples).
- Categories without articles (space, robotics, human-body, home-experiments) show a "শীঘ্রই" panel.

## Working on this project

- When matching Figma, compare against a screenshot of node `71:2753` at 1920px wide; slice both renders
  into ~1300px strips to compare.
- Keep sections server components by default; mark only the interactive leaf as `"use client"`.
- Run `npm run lint` and `npm run build` before calling work done.
