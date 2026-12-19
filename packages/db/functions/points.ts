import { db, eq } from "..";
import { events, scans, userCommonData, userHackerData } from "../schema";

// Tri Nguyen: Everything the pass leaderboard needs, in two small queries. Only the columns the board uses are selected (no names, emails or photos).
// Points are added up in apps/web/src/components/pass/points.ts (rankBoard), and the result is cached 30 s in apps/web/src/components/pass/load.ts.
export async function getPointsBoard() {
	const [hackers, scanRows] = await Promise.all([
		db
			.select({
				clerkID: userCommonData.clerkID,
				hackerTag: userCommonData.hackerTag,
				isSearchable: userCommonData.isSearchable,
				checkinTimestamp: userCommonData.checkinTimestamp,
				group: userHackerData.group,
			})
			.from(userCommonData)
			.innerJoin(
				userHackerData,
				eq(userHackerData.clerkID, userCommonData.clerkID),
			),
		db
			.select({ userID: scans.userID, type: events.type })
			.from(scans)
			.innerJoin(events, eq(events.id, scans.eventID)),
	]);
	return { hackers, scans: scanRows };
}
