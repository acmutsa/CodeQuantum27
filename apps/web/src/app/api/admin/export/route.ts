import { PermissionType } from "@/lib/constants/permission";
import { isUserAdmin, userHasPermission } from "@/lib/utils/server/admin";
import { jsonToCSV } from "@/lib/utils/server/csv";
import { auth } from "@clerk/nextjs/server";
import { getAllHackers, getUser } from "db/functions";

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

	const userTableData = (await getAllHackers()) ?? [];

	const flattenedUsers = userTableData.map((user) => {
		// TODO: Have to use any here to avoid type errors as we reshape the data. Could be fixed with a better type definition.
		let toRet: any = {
			...user,
			...user.hackerData,
		};
		delete toRet.hackerData;
		return toRet;
	});

	const csv = jsonToCSV(flattenedUsers);

	return new Response(csv, {
		headers: {
			"Content-Type": "text/csv",
			"Content-Disposition": `attachment; filename=hackkit_export_${new Date()
				.toString()
				.replaceAll(" ", "_")
				.replaceAll("(", "")
				.replaceAll(")", "")
				.toLowerCase()}.csv`,
		},
	});
}
