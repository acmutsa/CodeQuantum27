# Storybook pages

Shared pieces for the storybook themed pages: the landing page (`/`), plus the nav and footer on `/schedule` and `/register`. Built from the Figma file "CodeQuantum 27 – Schedule" (frame "Landing · Dusk v2 · scenes", desktop 481:29, mobile 486:14). Written by Tri Nguyen.

## Where things live

| What                                                                           | File                                                                                                                                                                                                                                                                                       |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Every route and outside link                                                   | `routes.ts`                                                                                                                                                                                                                                                                                |
| Every image path                                                               | `assets.ts` (art in `public/img/landing`)                                                                                                                                                                                                                                                  |
| Organizers, guilds, LinkedIn handles, photos                                   | `order.ts`                                                                                                                                                                                                                                                                                 |
| Landing page copy (hero, tracks, FAQ ...)                                      | `../landing/content.ts`                                                                                                                                                                                                                                                                    |
| Links (internal, external, "coming soon")                                      | `SmartLink.tsx`                                                                                                                                                                                                                                                                            |
| Parchment scroll button                                                        | `ScrollButton.tsx`                                                                                                                                                                                                                                                                         |
| Section title (title + subtitle)                                               | `ChapterHeading.tsx`                                                                                                                                                                                                                                                                       |
| Hero countdown to event day                                                    | `../landing/hero/Countdown.tsx`, target and copy in `HERO_COPY.countdown` (`../landing/content.ts`), math in `../landing/hero/countdown-math.ts`                                                                                                                                           |
| Landing dragons (the FAQ sleeping dragon in one pose per section, fly in once) | `../landing/PageDragon.tsx` (placed in each section file; also used by `schedule/sky/ScheduleHero.tsx`, `SkyTimeline.tsx` and `FinaleTransition.tsx`), art `STORY_DRAGON` in `assets.ts`, motion `cq-fly-in` / `cq-float` in `tailwind.config.js`, play once via `schedule/sky/Reveal.tsx` |
| Hero CTA clouds (Apply, Mentor, Judges, Volunteer)                             | `../landing/hero/CtaCloud.tsx`, data `CTA_CLOUDS` in `../landing/content.ts`, art `CTA_CLOUD_ART` and its "Coming Soon" twin `CTA_CLOUD_SOON_ART` in `assets.ts` (Figma "New page full" > "Hero CTA clouds · Coming Soon")                                                                 |
| Organizer row (drifts and loops, mouse drag, swipe, arrow keys)                | `../landing/keepers/OrganizerCarousel.tsx`                                                                                                                                                                                                                                                 |
| Small gold star (dividers, tier labels, wheel)                                 | `GoldStar.tsx`                                                                                                                                                                                                                                                                             |
| Stained glass photo frame                                                      | `Portrait.tsx`                                                                                                                                                                                                                                                                             |
| Top nav (desktop links, phone menu)                                            | `StoryNav.tsx`, `StoryNavMenu.tsx`                                                                                                                                                                                                                                                         |
| Dusk footer (no props)                                                         | `StoryFooter.tsx`                                                                                                                                                                                                                                                                          |
| Dusk theme on `<body>` for portals (`/admin`, `/register`)                     | `DuskBody.tsx`                                                                                                                                                                                                                                                                             |

## Routing

| Route         | Page file               | Component                                        | Public                                                                                                            |
| ------------- | ----------------------- | ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| `/`           | `app/page.tsx`          | `landing/LandingPage.tsx`                        | yes                                                                                                               |
| `/schedule`   | `app/schedule/page.tsx` | `schedule/sky/SkySchedulePage.tsx`               | yes                                                                                                               |
| `/register`   | `app/register/page.tsx` | dusk page around `registration/RegisterForm.tsx` | signed in only (sends visitors to `/sign-up` first, and registered hackers to `/pass`); see "Register page" below |
| `/organizers` | `next.config.mjs`       | redirect                                         | 307 to `/#keepers` (the old Organizers page became the landing Keepers chapter)                                   |
| `/rsvp`       | `next.config.mjs`       | redirect                                         | 307 to `/pass?rsvp=1` (RSVP sheet on the Hacker Pass, see `components/pass/README.md`)                            |
| `/admin`      | `app/admin/page.tsx`    | Keeper's Hall (admin home)                       | signed in only; admins only (others see "This hall is for Keepers"), see `components/hall/README.md`              |
| `/hall`       | `next.config.mjs`       | redirect                                         | 307 to `/admin` (the Hall moved there)                                                                            |

Where each button goes:

| Button                                 | Goes to                                                                                                                                                                                                                                                                                                          |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nav: About, Sponsors, FAQ              | `/#about`, `/#patrons`, `/#faq` (anchors on the landing page, smooth scroll)                                                                                                                                                                                                                                     |
| Nav: Schedule                          | `/schedule`                                                                                                                                                                                                                                                                                                      |
| Nav: Discord                           | Discord invite from `config` (new tab)                                                                                                                                                                                                                                                                           |
| Nav: Register                          | `/register`. Registered hackers see "Hacker Pass" (`/pass`) instead, and the phone menu adds a class card (Quest Log, Leaderboard) and Sign out. Admins see "Keeper's Hall" (`/admin`); if they also registered, the class card adds a "My Hacker Pass" row. See `components/pass/README.md` for the pass routes |
| Hero cloud: Apply                      | `/register` while `REGISTRATION_OPEN` (`routes.ts`) is true. While false it is not clickable and turns into its "Coming Soon" cloud on hover                                                                                                                                                                     |
| Hero clouds: Mentor, Judges, Volunteer | Placeholder: not clickable, turns into its "Coming Soon" cloud on hover. Set `href` in `CTA_CLOUDS` in `landing/content.ts` when the pages exist                                                                                                                                                                 |
| Sponsors: Become a sponsor             | `/contact`                                                                                                                                                                                                                                                                                                       |
| Keepers: Join the Order                | Hidden until `ORDER_OPENS_AT` in `order.ts` (Feb 20, 2027, 9:30 PM CST) by `ShowAfter.tsx`, then shown with its button still disabled                                                                                                                                                                            |
| LinkedIn coins                         | `https://www.linkedin.com/in/<handle>` (new tab)                                                                                                                                                                                                                                                                 |
| Footer: Resources                      | Register, FAQ (`/#faq`), Schedule, Code of Conduct (MLH), Contact (`/contact`), ACM UTSA (new tab)                                                                                                                                                                                                               |
| Footer: Links and socials              | Open Source (CodeQuantum27 repo), Hacker Pass (`/pass`), X, Instagram, Facebook, GitHub, Discord, HackKit credit                                                                                                                                                                                                 |

Notes:

-   A `null` href anywhere means "not built yet". `SmartLink` renders it as a non-clickable "Coming soon" item instead of a dead link.
-   Outside links always open in a new tab with `rel="noopener noreferrer"`.
-   `/contact` and `/pass` require sign in (they are not in `publicRoutes`).

## The Team (landing Keepers)

`landing/KeepersSection.tsx` (`/#keepers`) is plain dusk (`bg-cq-dusk-5`) with the hills and castle along the bottom (`KEEPERS_ART` in `assets.ts`), from Figma Dusk v2 (desktop 481:189, phones 486:188). "Leads" and "Organizers" sit between two flourishes (`landing/keepers/FlourishLabel.tsx`). The lead windows (`LeadWindows.tsx`) use the Figma window art and photo crops (150 x 223, the director 172 x 255); the Order wheel keeps its layout and animation (`wheel-math.ts`) and only its pane art changed. Below them every organizer drifts past in one looping row (`keepers/OrganizerCarousel.tsx`): hover or focus holds it still, a mouse can click and drag it, touch swipes it natively, and it waits 2.5s after any hand scroll before drifting again.

-   `StoryFooter` takes no props: it is always the plain cq-dusk-7 footer. The landing page, `/schedule` and `/register` all end on the meadow, ground and ridge right above it.

## Register page

`/register` (`app/register/page.tsx`, Figma option B: desktop 563:564, phones 563:840) reuses the schedule pieces instead of copying them:

-   **Order on the page:** `StoryNav dusk`, then `schedule/sky/ScheduleHero.tsx` with `title="Register"`, a bank `PageDragon` (desktop only), the "Welcome Hacker!" lines, `RegisterForm` on the dusk card, `schedule/sky/FinaleTransition.tsx` with `goodbye={false}` (no waving dragon), and `StoryFooter`.
-   **Server checks before anything renders:** no session goes to `/sign-up`, and a registered hacker goes to `/pass`. The open or closed switch is the redis key `config:registration:registrationEnabled`, set in `/admin/toggles/registration`. When it is closed, the page shows the plain "Registration Is Currently Closed" message.
-   **The dark card:**
    -   The card has `cq-dusk registration-form`. `.cq-dusk` gives cream text and gold primary, and `.registration-form` in `app/globals.css` sets the card, input and border colors, the ink Submit text and the gold `--legend` used by `registration/FormGroupWrapper.tsx`.
    -   `DuskBody` gives the dropdowns, comboboxes and dialogs that mount on `<body>` the same colors.
    -   To change a card color, edit `.registration-form` only. Don't add colors inside `RegisterForm.tsx`.
-   **Shared form pieces:** `FormGroupWrapper` is also used by `/settings`. There, `--legend` is unset, so its chips keep the card text color.

## Organizer photos

The team in `order.ts` comes from the "CodeQuantum 2027 Photoshoot" Google Drive folder (a folder per team, a folder per person, each with a `<First> Headshot.jpg`). Member headshots are cropped to a 560px square around the face, saved as WebP with all metadata stripped, and stored as `public/img/organizers/<id>.webp`, where `id` is the person's name as a slug (`person()` in `order.ts` builds the path). To add someone, add them to `order.ts` and drop their photo in under their id. Lead photos are tall window crops instead (for example `tri-nguyen.webp` is 371 x 612, while a member photo like `alanis-stewart.webp` is 560 x 560). A `photo` of null makes `Portrait` draw a silhouette inside the stained glass frame.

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
-   There is no screen-wide transition: backgrounds stay still while the snap scrolls, and each section brings its own content in (`Reveal`: the scroll rolls open, the quest board drops, the frames pop in). Each landing `<Screen>` takes its section's dusk color, so the page canvas never shows around a zoomed stage.

| Piece                     | What it does                                                                                                                                                                                     |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `screen/Screen.tsx`       | Wraps one section. Lays it out on a 1440px stage (the Figma width) and zooms it to the screen. Sets `--cq-gutter` (the empty design px beside a stage) so edge art can reach the window edge.    |
| `screen/screen-math.ts`   | The zoom rule. `fit="screen"` fits width and height. `fit="flow"` (tall sections: Keepers, FAQ) fits width only and scrolls.                                                                     |
| `screen/ScreenScroll.tsx` | Put once on the landing page. Sets a first zoom guess before React loads (no sideways flash, anchors land right), turns on snapping for that page only, and re-aligns `#hash` links once zoomed. |
| `app/globals.css`         | `.cq-stage`, `.cq-screen`, `html.cq-snap` rules (snapping is landing page only).                                                                                                                 |

Rules for section code:

-   Size things with `cqw` (share of the stage), not `vw`. On phones they are the same, on desktop `vw` would be scaled twice.
-   Breakpoints above `lg` (`xl:`, `min-[1400px]:`) do nothing useful on desktop because the stage is always 1440px wide. Use `lg:` with the 1440 value.
-   Keep decoration inside the section's own box vertically. Each stage is its own layer, so anything hanging into the next section is drawn under it.
-   Full width backgrounds (castle art, cloud banks, trees) should reach past the stage's sides on desktop, for example `lg:inset-x-[-20cqw]`, and the section must not clip sideways on desktop (`lg:overflow-x-visible`). When a short window makes a screen shrink to fit its height, the stage is narrower than the window, and this fills the gap. The page wrapper clips at the window edge.
-   A short section can fill the whole screen height with `lg:min-h-[var(--cq-screen-h)]` (set by `Screen`, in design px).
-   When a screen fits by height, the stage is narrower than the window. `Screen` also sets `--cq-gutter` (the empty space on each side, in design px), so edge art can reach the window edge, e.g. the hero backdrop uses `lg:left-[calc(var(--cq-gutter,0px)*-1)]`.
-   The footer is the last screen, like the closing page of the book: it fills the screen with `lg:min-h-[var(--cq-screen-h,auto)]`. The landing footer is plain dusk with no castle strip; the crest, link groups, social coins (`SocialIcons.tsx`), and credit lines are centered in the screen. Outside a `Screen` the min height falls back to auto.
-   A `fit="screen"` section should be at most `SCREEN_TARGET_HEIGHT` (830px) tall on the 1440 stage. If fitting would shrink it below 72% of the width zoom (very short windows), it scrolls instead of getting tiny text.

## Motion

Pages fade in (`animate-cq-page-in`), sections rise in with `Reveal`, clouds bob, each landing section's dragon flies into its spot once (`PageDragon.tsx`), and nav anchors scroll smoothly. All of it uses `motion-safe:` so "reduce motion" in the operating system turns it off.

-   Hover pop (`pop.ts`, `POP` / `POP_GROUP`): the wordmark and nav links (`StoryNav.tsx`), every footer link (`StoryFooter.tsx`), the footer social coins (`SocialIcons.tsx`), and the Hacker Pass tabs and Sign out (`components/pass/PassTabs.tsx`) lift, grow a little, and get a soft gold glow on hover or keyboard focus. With reduced motion only the color and glow change. New links should use these constants instead of copying the classes.
-   Text ink-in (`InkText.tsx`): every `ChapterHeading` title writes itself in letter by letter (`animate-cq-ink`, 350ms per letter, 35ms apart, whole stagger capped at 450ms) and plays once when 30% visible. The hero title is lettered art (`HERO_TITLE_ART` in `assets.ts`) that inks in as a whole on load with the same `animate-cq-ink`, with the countdown fading up at 400ms (`animate-cq-rise-quick`). Screen readers read an sr-only copy (the hero uses the image's alt text), and without JS the text stays visible.
-   Magic road sparkles (no page uses them since the road left `/schedule`, kept for reuse): a gold "Magic glow" under the road (Figma organizers Branches frame: #D7A33D, opacity 0.25, blur 10, 5px past the rope) and gold "Sparkle" stars beside it (`Sparkle.tsx`, a 4 point star with inner radius 0.32, sizes 10 to 16px). Both get theirs from `MagicSparkles.tsx`, which spreads them along a road's path about every 200px on alternating sides (math in `sparkle-math.ts`, seeded so they never move) and fades each in as the draw-in reaches it. They twinkle with `motion-safe:animate-cq-twinkle` and stay still with reduced motion.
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
