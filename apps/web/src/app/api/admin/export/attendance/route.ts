import { PermissionType } from "@/lib/constants/permission";
import { isUserAdmin, userHasPermission } from "@/lib/utils/server/admin";
import { buildAttendanceRows } from "@/lib/utils/server/attendance";
import { jsonToCSV } from "@/lib/utils/server/csv";
import { auth } from "@clerk/nextjs/server";
import c from "config";
import { formatInTimeZone } from "date-fns-tz";
import { getAttendance, getUser } from "db/functions";

// Tri Nguyen: Attendance CSV for the impact report, linked from the Hall home (components/hall/RecentCheckins.tsx). Same auth as app/api/admin/export: admin + VIEW_USERS, else 401.
export async function GET() {
	const { userId } = await auth();

	if (!userId) return new Response("Unauthorized", { status: 401 });

	const reqUserRecord = await getUser(userId);
	if (!reqUserRecord) {
		return new Response("Unauthorized", { status: 401 });
	}

	if (
		!isUserAdmin(reqUserRecord) ||
		!userHasPermission(reqUserRecord, PermissionType.VIEW_USERS)
	) {
		return new Response("Unauthorized", { status: 401 });
	}

	const { scanRows, checkinRows } = await getAttendance();
	const csv = jsonToCSV(
		buildAttendanceRows(scanRows, checkinRows, c.hackathonTimezone),
	);
	const day = formatInTimeZone(new Date(), c.hackathonTimezone, "yyyy-MM-dd");

	return new Response(csv, {
		headers: {
			"Content-Type": "text/csv",
			"Content-Disposition": `attachment; filename=codequantum_attendance_${day}.csv`,
		},
	});
}
