import "server-only";
import { auth } from "@clerk/nextjs/server";
import c from "config";
import {
	getAllEvents,
	getHacker,
	getPointsBoard,
	getScansForUser,
} from "db/functions";
import { unstable_cache } from "next/cache";
import { redirect } from "next/navigation";
import { cache } from "react";
import { buildHackDay } from "@/components/schedule/sky/schedule-data";
import { ROUTES } from "@/components/storybook/routes";
import { getHackerClass } from "./classes";
import { rankBoard, summarizeHacker } from "./points";

// Tri Nguyen: Everything the pass tabs and the phone menu card need about one hacker, or null when the account never registered.
// cache() makes the layout, the page and StoryNav share one set of database reads per request.
// Quests use the same events as /schedule (buildHackDay: hidden removed, sorted, max 10).
// All three reads go out at once (one Turso round trip, ~60 ms, instead of two); for an unregistered visitor the events and scans are simply unused.
export const loadPass = cache(async (userId: string) => {
	const [hacker, events, scans] = await Promise.all([
		getHacker(userId),
		getAllEvents(),
		getScansForUser(userId),
	]);
	if (!hacker?.hackerData) return null;
	const questEvents =
		buildHackDay(events, c.hackathonTimezone)?.events ?? [];
	return {
		userId,
		hacker,
		hackerClass: getHackerClass(hacker.hackerData.group),
		...summarizeHacker(
			events,
			questEvents,
			scans,
			hacker.checkinTimestamp,
			new Date(),
		),
	};
});

export type PassData = NonNullable<Awaited<ReturnType<typeof loadPass>>>;

// Tri Nguyen: Guard for every /pass tab (called by app/pass/(tabs)/layout.tsx and each page).
// Signed out → /sign-in (middleware.ts normally catches this first), not registered → /register, and the approval flag is respected if it is ever turned on.
export async function requirePass(): Promise<PassData> {
	const { userId } = await auth();
	if (!userId) redirect("/sign-in");
	const pass = await loadPass(userId);
	if (!pass) redirect(ROUTES.register);
	if (
		(c.featureFlags.core.requireUsersApproval as boolean) === true &&
		!pass.hacker.isApproved
	) {
		redirect("/i/approval");
	}
	return pass;
}

// Tri Nguyen: The leaderboard, worked out at most once every 30 seconds and shared by every viewer to keep Turso row reads low (~2,200 rows per run for 200 hackers).
// Only plain numbers and strings are cached (unstable_cache stores JSON). Rank can lag a scan by up to 30 s; points on the other tabs are live.
export const getBoard = unstable_cache(
	async () => {
		const { hackers, scans } = await getPointsBoard();
		return rankBoard(hackers, scans);
	},
	["pass-board"],
	{ revalidate: 30 },
);
