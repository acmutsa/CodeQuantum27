# Hacker Pass RSVP — design

Approved by Tri on 2026-12-02. Brings back the RSVP step from the earlier Figma Hackers frames (R1–R4, "7 Registered, not RSVP'd"), fitted to the current pass flow. No new Figma frames; the copy below is the design.

## Flow

Register → `/pass?welcome=1` (unchanged). The pass works as today, but the **check-in QR is locked until the hacker RSVPs**. Quests, Leaderboard and Points stay open.

| URL | What it shows |
|---|---|
| `/pass` | Pass tab. Not RSVP'd: banner + lock card instead of the QR; no Show QR / Save pass. RSVP'd: QR as today + quiet cancel link (not after check-in). |
| `/pass?rsvp=1` | RSVP sheet over the Pass tab. Content depends on state (below). Close → `/pass`. |
| `/pass?welcome=1` | Welcome sheet; its button opens `/pass?rsvp=1` when not RSVP'd yet. |
| `/rsvp` | Redirects (307) to `/pass?rsvp=1`. The old HackKit page and `ConfirmDialogue` are deleted. |

## States (`rsvpState` in `components/pass/rsvp.ts`)

| State | When | Lock card | `?rsvp=1` sheet |
|---|---|---|---|
| `going` | `isRSVPed` | — (QR shows) | "You're going!" + See my QR |
| `open` | not RSVP'd, RSVPs on, taken < limit | "RSVP to get your QR" + RSVP now | R1 form |
| `full` | taken ≥ limit | "The venue is full" + walk-ins | same message |
| `closed` | admin toggle off | "RSVPs are closed" + walk-ins | same message |

RSVPs on/off and the limit come from the admin toggles (`app/admin/toggles/registration`, Redis `config:registration:allowRSVPs` / `maxRSVPs`, default `c.rsvpDefaultLimit`).

## Copy

- Banner: "You're registered! One step left: RSVP"
- Lock card: "RSVP to get your QR" / "Show it at the door on Feb 20 to check in. It takes 5 seconds." / button "RSVP now"
- R1 sheet: "One last step, {firstName}" · "Spots claimed" bar with "{taken} and counting" · "RSVP by Feb 18" / "So we order enough food and swag" · checkboxes "I can be there on Sat, Feb 20" and "I'll bring my student or photo ID" · hint "Tick both boxes to confirm. Only RSVP if you're sure, spots are limited." · button "Confirm my RSVP" (disabled until both ticked). The deadline is copy only; organizers close RSVPs with the toggle.
- R2: "You're going!" / "Your Hacker Pass is unlocked. Show its QR at the door on Feb 20 to check in and earn your first 100 points." / "See my QR"
- Full: "The venue is full" · Closed: "RSVPs are closed" · both: "Walk-ins are still welcome. Ask us anything on Discord." (Discord link)
- Cancel link: "Plans changed? Cancel my RSVP" → "Cancel your RSVP?" / "Your QR locks again until you RSVP again. You can come back any time before the event." / "Keep my RSVP" · "Cancel RSVP"
- Phone ☰ menu card, not RSVP'd: "RSVP to unlock your QR" under the Hacker Pass button.

## Server rules (`actions/rsvp.ts` → `setMyRsvp({ going })`)

- Signed in (authenticatedAction) and registered (`hackerData`), else error.
- Cancel: refused after check-in.
- Confirm: refused when RSVPs are off; the limit check and the update run in **one UPDATE … WHERE (count) < limit**, so the last spot can't be double-booked. 0 rows → "full".
- `revalidatePath("/pass", "layout")` after a change.
- When the pass is locked the server never creates the QR payload (not only hidden in the browser).

## Testing

Vitest for `rsvpState`; tsc; Chrome: confirm, see QR, cancel, locked again, `/rsvp` redirect, admin RSVP count changes, no console errors.
