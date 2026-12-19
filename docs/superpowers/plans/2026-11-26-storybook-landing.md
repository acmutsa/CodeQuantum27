# Storybook Landing + Organizers Page

Written by Tri Nguyen. Replaces the old landing page (`/`) with the storybook design and adds the organizers page (`/organizers`).

## Source designs

Figma file `9oqlic9CAVJ4uHbB8vb1C1` ("CodeQuantum 27 – Schedule"), page `landing` (node `87:2`).

| Frame | Desktop (1440) | Mobile (390) |
| --- | --- | --- |
| Idea C · Book + Organizers | `182:246` | `182:451` |
| Organizers Page v2 · Illustrated banners | `202:520` | `202:1034` |

Landing sections (desktop / mobile node ids):

| Section | Component | Desktop | Mobile |
| --- | --- | --- | --- |
| Hero (4 CTA clouds) | `landing/HeroSection.tsx` | `182:247` | `182:452` |
| Chapter I · A Quest Awaits | `landing/AboutSection.tsx` | `182:281` | `182:481` |
| Chapter II · The Book of Tracks | `landing/TracksSection.tsx` | `182:322` | `182:519` |
| Chapter III · The Day's Journey | `landing/JourneySection.tsx` | `182:365` | `182:574` |
| Our Partners (Patrons) | `landing/PatronsSection.tsx` | `182:406` | `182:611` |
| Chapter V · The Keepers of the Cathedral | `landing/KeepersSection.tsx` | `183:332` | `184:336` |
| Questions from the Village (FAQ) | `landing/FaqSection.tsx` | `182:423` | `182:630` |
| Footer · Finale | `storybook/StoryFooter.tsx` | `182:436` | `182:642` |

## Architecture

- `components/storybook/` holds everything shared by the storybook pages: art paths (`assets.ts`), every route (`routes.ts`), `SmartLink`, `ScrollButton`, `ChapterHeading`, `CloudBank`, `Portrait`, organizer data (`order.ts`), `StoryNav` and `StoryFooter`.
- `components/landing/` holds the landing sections. All landing copy is in `landing/content.ts`.
- `components/organizers/` holds the `/organizers` page.
- Art is WebP in `public/img/landing`, exported from Figma. Castle, cloud bank, dragons, and the finale are reused from `public/img/schedule`.
- Organizer photos are placeholders until real photos arrive. Set `photo` in `storybook/order.ts`.

## Rules for every task

- Match Figma at 1440 and 390, stay fluid between, never cause horizontal scroll.
- One component serves desktop and mobile (Tailwind `lg:` breakpoint), unless the layouts are truly different.
- Text comes from `landing/content.ts` or `storybook/order.ts`, never hardcoded in JSX.
- Links go through `SmartLink` or `ScrollButton`. A `null` href is a "coming soon" placeholder.
- Every section has `id={SECTION_IDS.x}`, `aria-labelledby` pointing at its heading, and `scroll-mt-16 lg:scroll-mt-[72px]` so nav anchors land below the sticky nav.
- z-index stays at `z-30` or lower (nav is `z-40`, MLH badge is `z-50`).
- Animations use `motion-safe:` so "reduce motion" turns them off. Entry animations use `Reveal`.
- Decorative images use `alt=""` and `aria-hidden`. Interactive parts work with keyboard and touch.
- No `dangerouslySetInnerHTML`, no new dependencies, no runtime Figma URLs.
- Comments start with `// Tri Nguyen:` (or `{/* Tri Nguyen: ... */}` in JSX), plain sentences, no `--------` dividers.
- Pure logic (wheel angles, page wrapping) lives in a `.ts` file with a vitest `*.test.ts` next to it.
- Commits: small, imperative subject, no prefix, never a Co-Authored-By line or any AI attribution.

## Tasks

1. Foundation: art export, shared storybook components, routes, organizer data, nav, footer (done).
2. Hero + About.
3. Book of Tracks (closed book opens on scroll, page flip, bookmark ribbons, swipe on phones).
4. Journey + Patrons + FAQ.
5. Keepers section with the rotating Order wheel.
6. `/organizers` page.
7. Wire the storybook nav into `/schedule` and `/register`, update READMEs, tests, visual QA at 1440 and 390.
