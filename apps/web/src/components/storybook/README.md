# Storybook pages

Shared pieces for the storybook themed pages: the landing page (`/`) and the storybook nav on `/schedule` and `/register`. Built from the Figma file "CodeQuantum 27 – Schedule" (frame "Idea C · Book + Organizers"). Written by Tri Nguyen.

The build plan, Figma node ids, and the rules every section follows are in `docs/superpowers/plans/2026-11-26-storybook-landing.md`.

## Where things live

| What                                                       | File                                                                                                                                                                                                                                                                                                                   |
| ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Every route and outside link                               | `routes.ts`                                                                                                                                                                                                                                                                                                            |
| Every image path                                           | `assets.ts` (art in `public/img/landing`, shared art in `public/img/schedule`)                                                                                                                                                                                                                                         |
| Organizers, guilds, LinkedIn handles, photos               | `order.ts`                                                                                                                                                                                                                                                                                                             |
| Landing page copy (hero, tracks, journey, FAQ ...)         | `../landing/content.ts`                                                                                                                                                                                                                                                                                                |
| Links (internal, external, "coming soon")                  | `SmartLink.tsx`                                                                                                                                                                                                                                                                                                        |
| Parchment scroll button                                    | `ScrollButton.tsx`                                                                                                                                                                                                                                                                                                     |
| Section title (title + subtitle)                           | `ChapterHeading.tsx`                                                                                                                                                                                                                                                                                                   |
| Cloud bank between sections (gold)                         | `CloudBank.tsx`                                                                                                                                                                                                                                                                                                        |
| Tree line along a section bottom (hero, FAQ)               | `TreeLine.tsx`                                                                                                                                                                                                                                                                                                         |
| Hero countdown to event day                                | `../landing/hero/Countdown.tsx`, target and copy in `HERO_COPY.countdown` (`../landing/content.ts`), math in `../landing/hero/countdown-math.ts`                                                                                                                                                                       |
| Landing dragons (one per section, fly in once, hero flaps) | `../landing/PageDragon.tsx` (placed in each section file and in `LandingPage.tsx` for the footer; also used by `schedule/sky/ScheduleHero.tsx` and `SkyTimeline.tsx`), art `STORY_DRAGON` in `assets.ts`, motion `cq-fly-in` / `cq-flap` / `cq-float` in `tailwind.config.js`, play once via `schedule/sky/Reveal.tsx` |
| Small gold star (dividers, tier labels, wheel)             | `GoldStar.tsx`                                                                                                                                                                                                                                                                                                         |
| Stained glass photo frame                                  | `Portrait.tsx`                                                                                                                                                                                                                                                                                                         |
| Top nav (desktop links, phone menu)                        | `StoryNav.tsx`, `StoryNavMenu.tsx`                                                                                                                                                                                                                                                                                     |
| Footer with the castle on the lake                         | `StoryFooter.tsx`                                                                                                                                                                                                                                                                                                      |
| Night sky stars and constellation (Keepers)                | `NightStars.tsx` (placement math `placeSkyStars` in `sparkle-math.ts`)                                                                                                                                                                                                                                                 |
| Inked night valley sky (landing Keepers)                   | `NightValley.tsx`                                                                                                                                                                                                                                                                                                      |
| Rose vines around the Tracks book                          | `landing/TracksSection.tsx` (`VINES`)                                                                                                                                                                                                                                                                                  |
| Rose garland, glow, and sparkles on the Tracks title       | `landing/tracks/TitleRoses.tsx` (passed as `ChapterHeading` `decor`), motion in `globals.css` (`.cq-garland`, `.cq-title-stars`, `.cq-title-gold`)                                                                                                                                                                     |

## Routing

| Route         | Page file               | Component                          | Public                                                                                               |
| ------------- | ----------------------- | ---------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `/`           | `app/page.tsx`          | `landing/LandingPage.tsx`          | yes                                                                                                  |
| `/schedule`   | `app/schedule/page.tsx` | `schedule/sky/SkySchedulePage.tsx` | yes                                                                                                  |
| `/register`   | `app/register/page.tsx` | registration form                  | signed in only (sends visitors to `/sign-up` first, and registered hackers to `/pass`)               |
| `/organizers` | `next.config.mjs`       | redirect                           | 307 to `/#keepers` (the old Organizers page became the landing Keepers chapter)                      |
| `/rsvp`       | `next.config.mjs`       | redirect                           | 307 to `/pass?rsvp=1` (RSVP sheet on the Hacker Pass, see `components/pass/README.md`)               |
| `/admin`      | `app/admin/page.tsx`    | Keeper's Hall (admin home)         | signed in only; admins only (others see "This hall is for Keepers"), see `components/hall/README.md` |
| `/hall`       | `next.config.mjs`       | redirect                           | 307 to `/admin` (the Hall moved there)                                                               |

Where each button goes:

| Button                                 | Goes to                                                                                                                                                                                                                                                                                                          |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nav: About, Sponsors, FAQ              | `/#about`, `/#patrons`, `/#faq` (anchors on the landing page, smooth scroll)                                                                                                                                                                                                                                     |
| Nav: Schedule                          | `/schedule`                                                                                                                                                                                                                                                                                                      |
| Nav: Discord                           | Discord invite from `config` (new tab)                                                                                                                                                                                                                                                                           |
| Nav: Apply now                         | `/register`. Registered hackers see "Hacker Pass" (`/pass`) instead, and the phone menu adds a class card (Quest Log, Leaderboard) and Sign out. Admins see "Keeper's Hall" (`/admin`); if they also registered, the class card adds a "My Hacker Pass" row. See `components/pass/README.md` for the pass routes |
| Hero cloud: Apply                      | `/register`                                                                                                                                                                                                                                                                                                      |
| Hero clouds: Mentor, Judges, Volunteer | Placeholder ("Coming soon", not clickable). Set `href` in `CTA_CLOUDS` in `landing/content.ts` when the pages exist                                                                                                                                                                                              |
| Journey: View the full schedule        | `/schedule`                                                                                                                                                                                                                                                                                                      |
| Sponsors: Become a sponsor             | `/contact`                                                                                                                                                                                                                                                                                                       |
| Keepers: Join the Order                | Hidden until `ORDER_OPENS_AT` in `order.ts` (Feb 20, 2027, 9:30 PM CST) by `ShowAfter.tsx`, then shown with its button still disabled                                                                                                                                                                            |
| LinkedIn coins                         | `https://www.linkedin.com/in/<handle>` (new tab)                                                                                                                                                                                                                                                                 |
| Footer: Resources                      | Register, FAQ (`/#faq`), Schedule, Code of Conduct (MLH), Contact (`/contact`), ACM UTSA (new tab)                                                                                                                                                                                                               |
| Footer: Links and socials              | Open Source (CodeQuantum27 repo), Hacker Pass (`/pass`), X, Instagram, Facebook, GitHub, Discord, HackKit credit                                                                                                                                                                                                 |

Notes:

-   A `null` href anywhere means "not built yet". `SmartLink` renders it as a non-clickable "Coming soon" item instead of a dead link.
-   Outside links always open in a new tab with `rel="noopener noreferrer"`.
-   `/contact` and `/pass` require sign in (they are not in `publicRoutes`).

## Night sky (landing Keepers)

The landing Keepers chapter sits under a night sky (Figma "Ultimate" mockup), in the same hand-inked style as the rest of the book.

-   Art: `NIGHT_ART.duskValley` in `assets.ts` (`dusk-valley-night.webp`), a night recolor of the day dusk valley. The sky lavender is `cq-night` (`#8F75A3`), moonlit gold text `cq-moon` (`#F6E3A8`), both in `tailwind.config.js`.
-   `NightValley.tsx`: the `NIGHT_ART.duskValley` layer, stage wide with mirrored copies in the desktop bleed. Place it with `className`; `fades` are full-bleed overlays drawn over the art, `children` (stars, constellations) sit on the stage on top.
-   `landing/KeepersSection.tsx` (`/#keepers`): `NightValley` behind the title and the seven lead windows only, melting in from parchment at the top and back to parchment before "The Order", with `NightStars` and two `Constellation`s. No parchment glow behind the text, so the valley reads clearly: the title, "The Crown & the Guild Leads" label and the plaque names and roles are moonlit gold (`MOONLIT_TEXT` in `NightValley.tsx`, `cq-moon` with a soft gold glow and a thin dark shadow), switched on with `night` on `ChapterHeading` and the keepers `GoldDivider`. The top and bottom parchment fades are short and the sky runs past the plaques, so no gold text sits on a light fade. The Order wheel and "Join the Order" stay on parchment. The rest of `/` stays day.
-   `StoryFooter` takes `landscape` (default true). `/schedule` passes `false`: its magic road already ends at its own finale castle right above the footer, so the footer drops its castle strip and shows only the parchment text area.
-   `NightStars` props: `count` (big stars, dots are added at 60% of that), `seed` (same seed, same sky on server and client), `clear` (share of the width kept empty in the middle), `maxSize` (biggest star in px), `phoneShare` (share of the stars phones keep, default 0.6; pass 1 on layers that are already `lg:hidden`), `className` (places the absolute layer).
-   No fade or wash goes over mountains: text on the art reads by colour (`MOONLIT_TEXT`), and the only fades are short ones over empty sky or ground (Keepers top and bottom).
-   Fades between the sky, the parchment and the tree lines are written as plain `bg-[linear-gradient(...theme(colors.cq.night)...)]`, not `from-cq-*`/`to-cq-*`. Some browser extensions inject Tailwind v4 `@property` rules that make Tailwind 3's gradient variables invalid, and those fades then render fully transparent (a hard seam). Plain gradients do not use those variables.

## Organizer photos

The team in `order.ts` comes from the "CodeQuantum 2027 Photoshoot" Google Drive folder (a folder per team, a folder per person, each with a `<First> Headshot.jpg`). Each headshot is cropped to a 560px square around the face, saved as WebP with all metadata stripped, and stored as `public/img/organizers/<id>.webp`, where `id` is the person's name as a slug (`person()` in `order.ts` builds the path). To add someone, add them to `order.ts` and drop their photo in under their id. A `photo` of null makes `Portrait` draw a silhouette inside the stained glass frame.

Members show "Organizer" as their role and LinkedIn handles are empty until the team sends them; fill both in `order.ts`.

## Top nav

`StoryNav.tsx` is a normal bar at the top of every storybook page (`/`, `/schedule`, `/register`). It is not sticky: it scrolls away with the page at every width. So anchors and sections need no `scroll-mt-*` or `scroll-padding-top` for it; do not add them back. The phone menu (`StoryNavMenu.tsx`) opens as a panel right under the bar (the bar is `relative`). Its height (`h-16`, `lg:h-[72px]`) only matters to the first desktop screen (see Desktop screens).

The bar is the parchment bar on every page; its colors are the `BAR`, `WORD` and `LINK` constants at the top of `StoryNav.tsx` (the phone menu uses the same parchment colors).

## MLH badge

The official MLH 2027 trust badge (`components/landing/MLHBadge.tsx`) hangs from the nav, centered under the Apply button (`<StoryNav mlhBadge />` on the landing and schedule pages), as MLH requires. Keep z-indexes on these pages at `z-30` or below (the nav and its badge are `z-40`).

## Desktop screens (landing snaps)

On desktop (1024px and wider) the landing page is laid out on the 1440px stage and zoomed to the window. Phones and tablets scroll normally and use the mobile layout. The code is in `screen/`.

-   `/` (`landing/LandingPage.tsx`) moves one screen at a time: each section is its own `<Screen>`, and `<ScreenScroll />` turns snapping on.
-   A screen is the whole window high (`100svh`). The nav scrolls away, so nothing is subtracted, except on the first screen of a page (`<Screen belowNav>`: the landing hero), which fills the window minus the 72px bar (`NAV_HEIGHT`) and snaps by its end so the bar shows with it.
-   The screen fade (inactive screens dim and shrink) only runs while `html.cq-snap` is on (`globals.css`), which only the landing page sets.

| Piece                     | What it does                                                                                                                                                                                     |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `screen/Screen.tsx`       | Wraps one section. Lays it out on a 1440px stage (the Figma width) and zooms it to the screen. Marks itself `data-active` while in view for the transition.                                      |
| `screen/screen-math.ts`   | The zoom rule. `fit="screen"` fits width and height. `fit="flow"` (tall sections: Keepers, FAQ) fits width only and scrolls.                                                                     |
| `screen/ScreenScroll.tsx` | Put once on the landing page. Sets a first zoom guess before React loads (no sideways flash, anchors land right), turns on snapping for that page only, and re-aligns `#hash` links once zoomed. |
| `app/globals.css`         | `.cq-stage`, `.cq-screen`, `html.cq-snap` rules and the screen to screen transition (landing page only).                                                                                         |

Rules for section code:

-   Size things with `cqw` (share of the stage), not `vw`. On phones they are the same, on desktop `vw` would be scaled twice.
-   Breakpoints above `lg` (`xl:`, `min-[1400px]:`) do nothing useful on desktop because the stage is always 1440px wide. Use `lg:` with the 1440 value.
-   Keep decoration inside the section's own box vertically. Each stage is its own layer, so anything hanging into the next section is drawn under it.
-   Full width backgrounds (castle art, cloud banks, trees) should reach past the stage's sides on desktop, for example `lg:inset-x-[-20cqw]`, and the section must not clip sideways on desktop (`lg:overflow-x-visible`). When a short window makes a screen shrink to fit its height, the stage is narrower than the window, and this fills the gap. The page wrapper clips at the window edge.
-   A short section can fill the whole screen height with `lg:min-h-[var(--cq-screen-h)]` (set by `Screen`, in design px).
-   When a screen fits by height, the stage is narrower than the window. `Screen` also sets `--cq-gutter` (the empty space on each side, in design px), so edge art can reach the window edge, e.g. the Tracks rose vines use `lg:left-[calc(var(--cq-gutter,0px)*-1)]`.
-   The footer is the last screen, like the closing page of the book: it fills the screen with `lg:min-h-[var(--cq-screen-h,auto)]`. The castle art is a fixed strip (411px on the 1440 stage, the same as the /schedule finale) and the crest, link groups, social coins (`SocialIcons.tsx`), and credit lines are centered in the space above it. Outside a `Screen` the min height falls back to auto.
-   A `fit="screen"` section should be at most `SCREEN_TARGET_HEIGHT` (830px) tall on the 1440 stage. If fitting would shrink it below 72% of the width zoom (very short windows), it scrolls instead of getting tiny text.

## Motion

Pages fade in (`animate-cq-page-in`), sections rise in with `Reveal`, clouds bob, each landing section's dragon flies into its spot once (`PageDragon.tsx`), and nav anchors scroll smoothly. All of it uses `motion-safe:` so "reduce motion" in the operating system turns it off.

-   Hover pop (`pop.ts`, `POP` / `POP_GROUP`): the wordmark and nav links (`StoryNav.tsx`), every footer link (`StoryFooter.tsx`), the footer social coins (`SocialIcons.tsx`), and the Hacker Pass tabs and Sign out (`components/pass/PassTabs.tsx`) lift, grow a little, and get a soft gold glow on hover or keyboard focus. With reduced motion only the color and glow change. New links should use these constants instead of copying the classes.
-   Text ink-in (`InkText.tsx`): every `ChapterHeading` title writes itself in letter by letter (`animate-cq-ink`, 350ms per letter, 35ms apart, whole stagger capped at 450ms) and plays once when 30% visible. The hero title is lettered art (`HERO_TITLE_ART` in `assets.ts`) that inks in as a whole on load with the same `animate-cq-ink`, with the countdown fading up at 400ms (`animate-cq-rise-quick`). Screen readers read an sr-only copy (the hero uses the image's alt text), and without JS the text stays visible.
-   Magic roads (`JourneyRoad.tsx`, `schedule/sky/WindingPath.tsx`): a gold "Magic glow" under the road (Figma organizers Branches frame: #D7A33D, opacity 0.25, blur 10, 5px past the rope) and gold "Sparkle" stars beside it (`Sparkle.tsx`, a 4 point star with inner radius 0.32, sizes 10 to 16px). Both get theirs from `MagicSparkles.tsx`, which spreads them along a road's path about every 200px on alternating sides (math in `sparkle-math.ts`, seeded so they never move) and fades each in as the draw-in reaches it. They twinkle with `motion-safe:animate-cq-twinkle` and stay still with reduced motion.
-   `ScrollButton.tsx`: on hover the scroll ends slide out and the paper stretches under them, so no gap shows.

## Tests

`pnpm --filter web test`

## Testing the screens

Checked in Chrome at 1024 x 768 (with a classic 15px scrollbar), 1280 x 720, 1470 x 801, 1920 x 1080, 2560 x 1440, a very short 1440 x 600, and a 390 x 844 phone. What to check after changing a section:

-   No sideways scroll: `document.documentElement.scrollWidth` equals `clientWidth`.
-   Each `.cq-screen[data-fit="screen"]` has `data-fits="true"` on a 1440 x 900 window.
-   Mouse wheel, Page Down, Space, and the nav links (`/#about`, `/#faq` ...) each land on the start of a screen flush with the window top, also when the link is opened in a fresh tab. Scrolling back to the top shows the nav and the hero together.
-   The landing page never keeps a `#hash` (`SnapSwitch.tsx`, `keepAddressClean`). In-page links (the nav's `/#about`, `/#faq` ...) scroll to their section with the address left at `/`. Arriving from another page through `/#faq` lands on the FAQ, then the hash is dropped. A refresh always opens at the hero (manual `history.scrollRestoration` on this page only). /schedule and the other pages keep the browser's normal refresh, where you stay where you were.
-   The phone layout looks the same as before.
