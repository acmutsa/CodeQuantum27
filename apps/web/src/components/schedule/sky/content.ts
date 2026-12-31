// Tri Nguyen: Every piece of static text on the schedule page. Edit wording here instead of inside components.
export const SCHEDULE_COPY = {
	// Hides every event on /schedule while the schedule is unconfirmed: the page keeps its hero, day header, sky art, dragons and finale, and shows emptyState where the event clouds go. The events stay in the database. Set to true to show them again.
	published: false,
	title: "Schedule",
	dayTitle: "Hack Day",
	dayLabel: "February 20th · Time TBD CST",
	emptyState: "The schedule is still being written. Check back soon!",
} as const;
