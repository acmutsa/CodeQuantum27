import "server-only";
import c from "config";
import {
	getAllEvents,
	getHackerNames,
	getHallActivity,
	getPointsBoard,
} from "db/functions";
import { cache } from "react";
import { rankBoard } from "@/components/pass/points";
import { buildHackDay } from "@/components/schedule/sky/schedule-data";
import { type HallQuester, summarizeHall } from "./hall";

const TOP_COUNT = 4;

// Tri Nguyen: Everything the Keeper's Hall home (app/hall/page.tsx) shows, worked out on the server. Admin-only: call it after the admin check.
// Same events as /schedule (buildHackDay) and the same points as the pass (rankBoard). Clerk IDs are only used here to look names up and never leave the server.
export const loadHall = cache(async () => {
	const [events, activity, board] = await Promise.all([
		getAllEvents(),
		getHallActivity(),
		getPointsBoard(),
	]);
	const questEvents = (
		buildHackDay(events, c.hackathonTimezone)?.events ?? []
	).map((e) => ({
		id: e.id,
		title: e.title,
		type: e.type,
		location: e.location ?? "TBD",
		startTime: e.startTime,
		endTime: e.endTime,
	}));
	const ranked = rankBoard(board.hackers, board.scans);

	const summary = summarizeHall(
		{
			questEvents,
			scanCounts: activity.scanCounts,
			checkedIn: board.hackers.filter((h) => h.checkinTimestamp).length,
			hackers: board.hackers.length,
			pointsGiven: ranked.rows.reduce((sum, row) => sum + row.points, 0),
			recentScans: activity.recentScans,
			recentCheckins: activity.recentCheckins,
		},
		new Date(),
	);

	// Tri Nguyen: Top hackers, best first. positions is Clerk ID → row index in ranked.rows.
	const topIds = Object.entries(ranked.positions)
		.filter(([, index]) => index < TOP_COUNT)
		.sort((a, b) => a[1] - b[1])
		.map(([id]) => id);
	const names = new Map(
		(await getHackerNames(topIds)).map((h) => [h.clerkID, h]),
	);
	const top: HallQuester[] = topIds.flatMap((id) => {
		const hacker = names.get(id);
		const row = ranked.rows[ranked.positions[id]];
		return hacker
			? [
					{
						rank: row.rank,
						name: `${hacker.firstName} ${hacker.lastName}`,
						group: hacker.group,
						points: row.points,
					},
				]
			: [];
	});

	return { ...summary, top };
});
