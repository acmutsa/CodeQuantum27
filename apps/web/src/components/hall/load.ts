import "server-only";
import { auth } from "@clerk/nextjs/server";
import c from "config";
import {
	getAllEvents,
	getHackerNames,
	getHallActivity,
	getPointsBoard,
	getUser,
} from "db/functions";
import { redirect } from "next/navigation";
import { cache } from "react";
import { rankBoard } from "@/components/pass/points";
import { buildHackDay } from "@/components/schedule/sky/schedule-data";
import { isUserAdmin } from "@/lib/utils/server/admin";
import { type HallQuester, summarizeHall } from "./hall";

const TOP_COUNT = 4;

// Tri Nguyen: The signed-in account (user row with its role) and, only if that role has the ADMIN permission, the same row as keeper.
// cache() lets app/admin/layout.tsx, app/admin/page.tsx and StoryNav share one read per request. user is null when the account never registered.
export const getKeeper = cache(async (userId: string) => {
	const user = (await getUser(userId)) ?? null;
	return { user, keeper: user && isUserAdmin(user) ? user : null };
});

// Tri Nguyen: Guard for every /admin page (app/admin/layout.tsx). Signed out → /sign-in (middleware.ts normally catches this first).
// keeper is null for non-admins: the layout then redirects to /pass and pages render nothing, so hiding links is never the protection.
export async function currentKeeper() {
	const { userId } = await auth();
	if (!userId) redirect("/sign-in");
	return getKeeper(userId);
}

// Tri Nguyen: Everything the Keeper's Hall home (app/admin/page.tsx) shows, worked out on the server. Admin-only: call it after the admin check.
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
			rsvped: activity.rsvped,
			pointsGiven: ranked.rows.reduce((sum, row) => sum + row.points, 0),
			recentScans: activity.recentScans,
			recentCheckins: activity.recentCheckins,
		},
		new Date(),
	);

	// Tri Nguyen: Top hackers, best first. positions is Clerk ID → row index in ranked.rows.
	const topIds = Object.entries(ranked.positions)
		.filter(([, index]) => index < TOP_COUNT)
		// Tri Nguyen: Only hackers who scored, so the empty message shows before anyone has points.
		.filter(([, index]) => ranked.rows[index].points > 0)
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
