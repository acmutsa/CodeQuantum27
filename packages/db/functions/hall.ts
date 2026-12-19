import { asc, count, db, desc, eq, inArray, isNotNull } from "..";
import { events, scans, userCommonData, userHackerData } from "../schema";

// Tri Nguyen: Read-only data for the Keeper's Hall, the admin home (apps/web/src/app/admin/page.tsx). Admin-only: it returns names and emails, so only call it behind the admin check.
// Four small queries go out at once: the latest scans, the latest door check-ins, the scan count per event and how many hackers RSVP'd. Shaped by apps/web/src/components/hall/hall.ts (summarizeHall).
export async function getHallActivity() {
	const [recentScans, recentCheckins, scanCounts, rsvp] = await Promise.all([
		db
			.select({
				at: scans.updatedAt,
				firstName: userCommonData.firstName,
				lastName: userCommonData.lastName,
				email: userCommonData.email,
				group: userHackerData.group,
				event: events.title,
				type: events.type,
			})
			.from(scans)
			.innerJoin(userCommonData, eq(userCommonData.clerkID, scans.userID))
			.innerJoin(userHackerData, eq(userHackerData.clerkID, scans.userID))
			.innerJoin(events, eq(events.id, scans.eventID))
			.orderBy(desc(scans.updatedAt))
			.limit(8),
		db
			.select({
				at: userCommonData.checkinTimestamp,
				firstName: userCommonData.firstName,
				lastName: userCommonData.lastName,
				email: userCommonData.email,
				group: userHackerData.group,
			})
			.from(userCommonData)
			.innerJoin(
				userHackerData,
				eq(userHackerData.clerkID, userCommonData.clerkID),
			)
			.where(isNotNull(userCommonData.checkinTimestamp))
			.orderBy(desc(userCommonData.checkinTimestamp))
			.limit(8),
		db
			.select({ eventID: scans.eventID, count: count() })
			.from(scans)
			// Tri Nguyen: Hackers only, so counts match the "of N hackers" total (staff scans are left out).
			.innerJoin(userHackerData, eq(userHackerData.clerkID, scans.userID))
			.groupBy(scans.eventID),
		// Tri Nguyen: Hackers with is_rsvped set (the RSVP sheet on /pass), for the RSVP'd stat card.
		db
			.select({ count: count() })
			.from(userCommonData)
			.innerJoin(
				userHackerData,
				eq(userHackerData.clerkID, userCommonData.clerkID),
			)
			.where(eq(userCommonData.isRSVPed, true)),
	]);
	return {
		recentScans,
		recentCheckins,
		scanCounts,
		rsvped: rsvp[0]?.count ?? 0,
	};
}

// Tri Nguyen: Names for the few hackers on the Hall leaderboard (components/hall/load.ts looks them up by Clerk ID). Admin-only, like getHallActivity.
export async function getHackerNames(ids: string[]) {
	if (ids.length === 0) return [];
	return db
		.select({
			clerkID: userCommonData.clerkID,
			firstName: userCommonData.firstName,
			lastName: userCommonData.lastName,
			group: userHackerData.group,
		})
		.from(userCommonData)
		.innerJoin(
			userHackerData,
			eq(userHackerData.clerkID, userCommonData.clerkID),
		)
		.where(inArray(userCommonData.clerkID, ids));
}

// Tri Nguyen: Every pass scan and every door check-in for the attendance CSV (app/api/admin/export/attendance), oldest first. Admin-only: names and emails. Shaped by lib/utils/server/attendance.ts.
export async function getAttendance() {
	const [scanRows, checkinRows] = await Promise.all([
		db
			.select({
				at: scans.updatedAt,
				firstName: userCommonData.firstName,
				lastName: userCommonData.lastName,
				email: userCommonData.email,
				hackerTag: userCommonData.hackerTag,
				event: events.title,
				type: events.type,
			})
			.from(scans)
			.innerJoin(userCommonData, eq(userCommonData.clerkID, scans.userID))
			.innerJoin(userHackerData, eq(userHackerData.clerkID, scans.userID))
			.innerJoin(events, eq(events.id, scans.eventID))
			.orderBy(asc(scans.updatedAt)),
		db
			.select({
				at: userCommonData.checkinTimestamp,
				firstName: userCommonData.firstName,
				lastName: userCommonData.lastName,
				email: userCommonData.email,
				hackerTag: userCommonData.hackerTag,
			})
			.from(userCommonData)
			.innerJoin(
				userHackerData,
				eq(userHackerData.clerkID, userCommonData.clerkID),
			)
			.where(isNotNull(userCommonData.checkinTimestamp))
			.orderBy(asc(userCommonData.checkinTimestamp)),
	]);
	return { scanRows, checkinRows };
}
