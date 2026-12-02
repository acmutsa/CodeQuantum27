import { formatInTimeZone } from "date-fns-tz";

// Tri Nguyen: Turns getAttendance() (packages/db/functions/hall.ts) into CSV rows for app/api/admin/export/attendance. One row per scan plus one per door check-in, oldest first. No points, no Clerk IDs.
type Who = {
	firstName: string;
	lastName: string;
	email: string;
	hackerTag: string;
};
type Scan = Who & { at: Date; event: string; type: string };
type Checkin = Who & { at: Date | null };

export function buildAttendanceRows(
	scanRows: Scan[],
	checkinRows: Checkin[],
	timeZone: string,
) {
	const rows = [
		...scanRows,
		...checkinRows.flatMap((r) =>
			r.at ? [{ ...r, at: r.at, event: "Door check-in", type: "Check-in" }] : [],
		),
	];
	return rows
		.sort((a, b) => a.at.getTime() - b.at.getTime())
		.map((r) => ({
			first_name: r.firstName,
			last_name: r.lastName,
			email: r.email,
			hacker_tag: r.hackerTag,
			event: r.event,
			event_type: r.type,
			time: formatInTimeZone(r.at, timeZone, "yyyy-MM-dd HH:mm"),
		}));
}
