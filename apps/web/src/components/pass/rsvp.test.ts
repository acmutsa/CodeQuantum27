import { describe, expect, it } from "vitest";
import { rsvpState } from "./rsvp";

describe("rsvpState", () => {
	const base = { rsvped: false, enabled: true, taken: 10, limit: 20 };
	it("is going once RSVP'd, even when RSVPs are closed or full", () => {
		expect(rsvpState({ ...base, rsvped: true, enabled: false })).toBe("going");
		expect(rsvpState({ ...base, rsvped: true, taken: 20 })).toBe("going");
	});
	it("is closed when the admin toggle is off", () => {
		expect(rsvpState({ ...base, enabled: false })).toBe("closed");
	});
	it("is open below the limit and full at it", () => {
		expect(rsvpState(base)).toBe("open");
		expect(rsvpState({ ...base, taken: 19 })).toBe("open");
		expect(rsvpState({ ...base, taken: 20 })).toBe("full");
	});
});
