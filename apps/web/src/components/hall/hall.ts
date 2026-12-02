// Tri Nguyen: Pure numbers for the Keeper's Hall home (app/admin/page.tsx). The database reads live in packages/db/functions/hall.ts and components/hall/load.ts; this file only does the math so it can be tested.

export type HallEvent = {
	id: number;
	title: string;
	type: string;
	location: string;
	startTime: Date;
	endTime: Date;
};

// Tri Nguyen: The event running now ("live") or the next one coming up ("next"), with how many hackers scanned in.
export type HallLive = {
	event: HallEvent;
	status: "live" | "next";
	checkedIn: number;
} | null;

// Tri Nguyen: hackers is every registered hacker (the Registered card), rsvped those who RSVP'd.
export type HallStats = {
	checkedIn: number;
	hackers: number;
	rsvped: number;
	pointsGiven: number;
	workshopsDone: number;
	workshops: number;
	meals: number;
};

// Tri Nguyen: One line of the activity feed. type is null for a door check-in.
export type HallActivity = {
	name: string;
	email: string;
	group: number;
	label: string;
	type: string | null;
	at: Date;
};

export type HallQuester = {
	rank: number;
	name: string;
	group: number;
	points: number;
};

type Person = { firstName: string; lastName: string; email: string; group: number };

type HallInput = {
	questEvents: HallEvent[];
	scanCounts: { eventID: number; count: number }[];
	checkedIn: number;
	hackers: number;
	rsvped: number;
	pointsGiven: number;
	recentScans: (Person & { at: Date; event: string; type: string })[];
	recentCheckins: (Person & { at: Date | null })[];
};

const FEED_SIZE = 8;

export function summarizeHall(input: HallInput, now: Date) {
	const counts = new Map(input.scanCounts.map((c) => [c.eventID, c.count]));
	// Tri Nguyen: Sorted here because this pure function does not trust the input order.
	const events = [...input.questEvents].sort(
		(a, b) => a.startTime.getTime() - b.startTime.getTime(),
	);

	// Tri Nguyen: Live if now is inside the event, otherwise the first one that has not started.
	const current =
		events.find((e) => e.startTime <= now && now <= e.endTime) ?? null;
	const upcoming = events.find((e) => e.startTime > now) ?? null;
	const event = current ?? upcoming;
	const live: HallLive = event
		? {
				event,
				status: current ? "live" : "next",
				checkedIn: counts.get(event.id) ?? 0,
			}
		: null;

	const workshops = events.filter((e) => e.type === "Workshop");
	const stats: HallStats = {
		checkedIn: input.checkedIn,
		hackers: input.hackers,
		rsvped: input.rsvped,
		pointsGiven: input.pointsGiven,
		workshopsDone: workshops.filter((e) => e.endTime < now).length,
		workshops: workshops.length,
		meals: events
			.filter((e) => e.type === "Meal")
			.reduce((sum, e) => sum + (counts.get(e.id) ?? 0), 0),
	};

	const name = (p: Person) => `${p.firstName} ${p.lastName}`;
	const recent: HallActivity[] = [
		...input.recentScans.map((s) => ({
			name: name(s),
			email: s.email,
			group: s.group,
			label: s.event,
			type: s.type as string | null,
			at: s.at,
		})),
		...input.recentCheckins.flatMap((c) =>
			c.at
				? [
						{
							name: name(c),
							email: c.email,
							group: c.group,
							label: "Door check-in",
							type: null,
							at: c.at,
						},
					]
				: [],
		),
	]
		.sort((a, b) => b.at.getTime() - a.at.getTime())
		.slice(0, FEED_SIZE);

	return { live, stats, recent };
}
