# Storybook pages

Shared pieces for the storybook themed pages: the landing page (`/`), the organizers page (`/organizers`), and the storybook nav on `/schedule` and `/register`. Built from the Figma file "CodeQuantum 27 – Schedule" (frames "Idea C · Book + Organizers" and "Organizers Page v2 · Illustrated banners"). Written by Tri Nguyen.

The build plan, Figma node ids, and the rules every section follows are in `docs/superpowers/plans/2026-11-26-storybook-landing.md`.

## Where things live

| What                                               | File                                                                           |
| -------------------------------------------------- | ------------------------------------------------------------------------------ |
| Every route and outside link                       | `routes.ts`                                                                    |
| Every image path                                   | `assets.ts` (art in `public/img/landing`, shared art in `public/img/schedule`) |
| Organizers, guilds, LinkedIn handles, photos       | `order.ts`                                                                     |
| Landing page copy (hero, tracks, journey, FAQ ...) | `../landing/content.ts`                                                        |
| Organizers page copy                               | `../organizers/content.ts`                                                     |
| Links (internal, external, "coming soon")          | `SmartLink.tsx`                                                                |
| Parchment scroll button                            | `ScrollButton.tsx`                                                             |
| Section title ("CHAPTER II" + title)               | `ChapterHeading.tsx`                                                           |
| Gold cloud bank between sections                   | `CloudBank.tsx`                                                                |
| Stained glass photo frame                          | `Portrait.tsx`                                                                 |
| Top nav (desktop links, phone menu)                | `StoryNav.tsx`, `StoryNavMenu.tsx`                                             |
| Footer with the castle on the lake                 | `StoryFooter.tsx`                                                              |

## Routing

| Route         | Page file                 | Component                          | Public                                                                                 |
| ------------- | ------------------------- | ---------------------------------- | -------------------------------------------------------------------------------------- |
| `/`           | `app/page.tsx`            | `landing/LandingPage.tsx`          | yes                                                                                    |
| `/organizers` | `app/organizers/page.tsx` | `organizers/OrganizersPage.tsx`    | yes (added to `publicRoutes` in `packages/config/hackkit.config.ts`)                   |
| `/schedule`   | `app/schedule/page.tsx`   | `schedule/sky/SkySchedulePage.tsx` | yes                                                                                    |
| `/register`   | `app/register/page.tsx`   | registration form                  | signed in only (sends visitors to `/sign-up` first, and registered hackers to `/dash`) |

Where each button goes:

| Button                                | Goes to                                                                                                             |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| Nav: About, Patrons, FAQ              | `/#about`, `/#patrons`, `/#faq` (anchors on the landing page, smooth scroll)                                        |
| Nav: Schedule                         | `/schedule`                                                                                                         |
| Nav: Discord                          | Discord invite from `config` (new tab)                                                                              |
| Nav: Apply now                        | `/register`. Hackers who already registered see "Dashboard" (`/dash`) instead                                       |
| Hero cloud: Apply                     | `/register`                                                                                                         |
| Hero clouds: Mentor, Judge, Volunteer | Placeholder ("Coming soon", not clickable). Set `href` in `CTA_CLOUDS` in `landing/content.ts` when the pages exist |
| Journey: View the full schedule       | `/schedule`                                                                                                         |
| Partners: Become a patron             | `/contact`                                                                                                          |
| Keepers: Meet the whole order         | `/organizers`                                                                                                       |
| Keepers: Join the Order               | Disabled until the event is over                                                                                    |
| Organizers page: Back to the realm    | `/`                                                                                                                 |
| Organizers page: Become a volunteer   | Placeholder ("Coming soon")                                                                                         |
| LinkedIn coins                        | `https://www.linkedin.com/in/<handle>` (new tab)                                                                    |
| Footer                                | Schedule, Hacker Pass (`/pass`), Discord, Instagram, Code of Conduct (MLH), Contact (`/contact`)                    |

Notes:

-   A `null` href anywhere means "not built yet". `SmartLink` renders it as a non-clickable "Coming soon" item instead of a dead link.
-   Outside links always open in a new tab with `rel="noopener noreferrer"`.
-   `/contact` and `/pass` require sign in (they are not in `publicRoutes`).

## Organizer photos

Names, roles, and LinkedIn handles in `order.ts` are placeholders from Figma. To add a real photo, put the image in `public/img/organizers/` and set that person's `photo` to its path. Until then `Portrait` draws a silhouette inside the stained glass frame.

## MLH badge

The official `MLHBadge` (from `components/landing/MLHBadge.tsx`) renders right after the nav, as MLH requires. Keep z-indexes on these pages at `z-30` or below (nav is `z-40`, badge is `z-50`).

## Motion

Pages fade in (`animate-cq-page-in`), sections rise in with `Reveal`, clouds bob, dragons float, and nav anchors scroll smoothly. All of it uses `motion-safe:` so "reduce motion" in the operating system turns it off.

## Tests

`pnpm --filter web test`
