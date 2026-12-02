import { getEventById } from "db/functions";
import { notFound } from "next/navigation";
import EditEventForm from "@/components/events/admin/EditEventForm";
import { userHasPermission } from "@/lib/utils/server/admin";
import { PermissionType } from "@/lib/constants/permission";
import { getCurrentUser } from "@/lib/utils/server/user";

export default async function EditEventPage({
	params,
}: {
	params: { slug: string };
}) {
	const user = await getCurrentUser();
	if (!userHasPermission(user, PermissionType.EDIT_EVENTS)) {
		return notFound();
	}

	const eventId = parseInt(params.slug);

	if (!eventId) {
		return notFound();
	}

	const event = await getEventById(eventId);

	if (!event) {
		return notFound();
	}

	return (
		<div className="mx-auto max-w-3xl">
			<div className="grid grid-cols-2">
				<h1 className="font-gotisch text-[32px] font-bold leading-tight text-cq-ink lg:text-[40px]">
					Edit Event
				</h1>
			</div>
			<div className="mt-4 rounded-2xl border border-[#D3BC8E] bg-[#FFFCF4] p-4 lg:p-6">
				<EditEventForm {...event} />
			</div>
		</div>
	);
}
