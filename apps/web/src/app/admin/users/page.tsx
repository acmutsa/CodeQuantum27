import { db, ilike, or, and, eq } from "db";
import { DataTable } from "@/components/admin/users/UserDataTable";
import { columns } from "@/components/admin/users/UserColumns";
import { Button } from "@/components/shadcn/ui/button";
import { FolderInput } from "lucide-react";
import { getAllUsers } from "db/functions";
import { notFound } from "next/navigation";
import { userHasPermission } from "@/lib/utils/server/admin";
import { PermissionType } from "@/lib/constants/permission";
import { getCurrentUser } from "@/lib/utils/server/user";

// This begs a question where we might want to have an option later on to sort by the role as we might want different things
export default async function Page() {
	const user = await getCurrentUser();
	if (!userHasPermission(user, PermissionType.VIEW_USERS)) return notFound();

	const userData = await getAllUsers();

	return (
		<div className="mx-auto max-w-7xl">
			<div className="mb-5 grid w-full grid-cols-2 gap-4">
				<div className="flex items-center">
					<div>
						<h2 className="font-gotisch text-[32px] font-bold leading-tight text-foreground lg:text-[40px]">
							Users
						</h2>
						<p className="text-sm text-muted-foreground">
							Total Users: {userData.length}
						</p>
					</div>
				</div>
				<div className="flex items-center justify-end">
					<a download href="/api/admin/export">
						<Button className="flex gap-x-1">
							<FolderInput />
							Export
						</Button>
					</a>
				</div>
			</div>
			<div className="flex w-full justify-center">
				{userData && userData.length > 0 ? (
					<>
						<DataTable columns={columns} data={userData} />
					</>
				) : (
					<div className="flex w-full items-center justify-center">
						<h1 className="text-muted-foreground">No Results :(</h1>
					</div>
				)}
			</div>
		</div>
	);
}

export const revalidate = 10;
