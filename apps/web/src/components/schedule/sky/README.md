# Sky Schedule

Storybook themed schedule page on the dusk look of the landing page, built from the Figma file "CodeQuantum 27 – Schedule" (page "Reimagine · Dusk storybook", frames "Schedule · Desktop (Dusk v2 · scenes)" 483:46 and "Schedule · Mobile 390 (Dusk v2 · scenes)" 487:18). Written by Tri Nguyen.

## Where things live

-   `SkySchedulePage.tsx` is the entry. It loads events on the server and builds the page.
-   Change wording in `content.ts`, including the date line next to "Hack Day".
-   Change or swap art in `assets.ts`. Images are in `apps/web/public/img/schedule`. The hero and finale art and the dragons come from `HERO_DUSK`, `FAQ_ART`, `SCROLL_ART` and `STORY_DRAGON` in `components/storybook/assets.ts`.
-   Change spacing of the cards in `sky-layout.ts` (desktop numbers; `HEADER_HEIGHT` must match `DayHeader.tsx`). Desktop card left edges are `DESKTOP_LEFT` in `EventCloud.tsx`.
-   Card time formatting and the 10 event limit are in `schedule-data.ts`.
-   Colors and animations are the `cq` tokens in `apps/web/tailwind.config.js`.

## Events

Events come from the admin events page (`/admin/events`). Hidden events are filtered out on the server. CodeQuantum is one day, so visible events are shown under a single "Hack Day" heading (`buildHackDay` in `schedule-data.ts`). The page shows at most 10 events (`MAX_HACK_DAY_EVENTS`). The cards cycle through six cloud shapes (`CLOUD_VARIANTS` in `assets.ts`) drawn to match the landing hero's CTA clouds. Events after the 10th by start time are not shown, so keep the schedule to 10 events or raise that number.

## Hero

`ScheduleHero.tsx` reuses the landing hero art (`HERO_DUSK` in `components/storybook/assets.ts`): the flat dusk sky with the castle and the dusk hill. The title is gold Grenze on phones and cream Metamorphous on desktop, as Figma draws it. It takes `title` and `headingId`, so `/register` uses the same hero titled "Register" (see "Register page" in `components/storybook/README.md`).

## Finale

`FinaleTransition.tsx` closes the page on the landing FAQ's ground scene (`FAQ_ART` and `SCROLL_ART.meadow`): meadow with the path, ground, the sleeping dragon, the sword in the stone, a goodbye dragon, then the ridge into the footer. It follows the last card in normal flow; every piece is placed in % of one scene box, so it scales with the screen. `/register` closes on the same scene below its form card, without the goodbye dragon (`goodbye={false}`).

## Footer

The page uses the landing page's dusk `StoryFooter`: crest, link groups, social coins and credits.

## Animations

The title rises in, three dragons (the landing page's `PageDragon`, the new FAQ-style poses: flying in the hero, flying in the top right margin, waving goodbye above the meadow) fly in once and then hover, the cards bob and fade in on scroll, and four faint deco clouds drift behind them (desktop only). Everything respects "reduce motion" in the operating system settings.

## MLH badge

`<StoryNav mlhBadge />` hangs the MLH 2027 trust badge (`landing/MLHBadge.tsx`) under the nav button. The header is `z-40`, so keep every z-index on this page below that.

## Cursor

`<ThemedCursor weapon="sword" />` replaces the mouse cursor with a sword that slices down on every click, like an attack in a game, and flashes a 4 frame slash sprite (`sword-slash.svg`, frames are 64px wide side by side). It is mounted once in `apps/web/src/app/layout.tsx`, so it shows on every page. Change `weapon` to `"staff"` there for the magic staff, which casts and bursts into sparks. Art lives in `apps/web/public/img/cursor/` and sizes and hotspots live in `cursor-weapons.ts`. The cursor layer is `z-[9999]`, the one exception to the z-20 rule, and it is `pointer-events-none`. With "reduce motion" the cursor is still replaced but nothing animates. Touch and coarse pointers keep the normal cursor and render nothing.

## Routing

`apps/web/src/app/schedule/page.tsx` renders `<SkySchedulePage />` (keep `export const revalidate = 60`). The page uses the storybook nav (`components/storybook/StoryNav.tsx`, a plain top bar that scrolls away with the page, so nothing here needs an offset for it), and the landing page links here from the nav and the "View the full schedule" button. The full routing table is in `components/storybook/README.md`.

## Tests

`pnpm --filter web test`
