// Tri Nguyen: RSVP states for the Hacker Pass (spec: docs/superpowers/specs/2026-12-02-pass-rsvp-design.md).
// going = QR unlocked. open = can RSVP. full = limit reached. closed = organizers turned RSVPs off (app/admin/toggles/registration).
export type RsvpState = "going" | "open" | "full" | "closed";

export type RsvpInfo = { state: RsvpState; taken: number; limit: number };

// Tri Nguyen: Pure so it is unit tested; the inputs come from load.ts loadRsvp. An RSVP'd hacker stays going even if RSVPs close later.
export function rsvpState({
	rsvped,
	enabled,
	taken,
	limit,
}: {
	rsvped: boolean;
	enabled: boolean;
	taken: number;
	limit: number;
}): RsvpState {
	if (rsvped) return "going";
	if (!enabled) return "closed";
	return taken < limit ? "open" : "full";
}
