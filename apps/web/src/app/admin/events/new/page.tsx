import NewEventForm from "@/components/events/admin/NewEventForm";
import { PermissionType } from "@/lib/constants/permission";
import { userHasPermission } from "@/lib/utils/server/admin";
import { getCurrentUser } from "@/lib/utils/server/user";
import { notFound } from "next/navigation";

export default async function Page() {
	const user = await getCurrentUser();
	if (!userHasPermission(user, PermissionType.CREATE_EVENTS)) {
		return notFound();
	}
	const defaultDate = new Date();

	return (
		<div className="mx-auto max-w-3xl">
			<div className="grid grid-cols-2">
				<h1 className="font-gotisch text-[32px] font-bold leading-tight text-cq-ink lg:text-[40px]">
					New Event
				</h1>
			</div>
			<div className="mt-4 rounded-2xl border border-[#D3BC8E] bg-[#FFFCF4] p-4 lg:p-6">
				<NewEventForm defaultDate={defaultDate} />
			</div>
		</div>
	);
}
