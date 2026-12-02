import ToggleItem from "@/components/admin/toggles/ToggleItem";
import Restricted from "@/components/Restricted";
import { PermissionType } from "@/lib/constants/permission";
import { userHasPermission } from "@/lib/utils/server/admin";
import { getCurrentUser } from "@/lib/utils/server/user";
import { notFound } from "next/navigation";

interface ToggleLayoutProps {
	children: React.ReactNode;
}

export default async function Layout({ children }: ToggleLayoutProps) {
	const user = await getCurrentUser();

	if (!userHasPermission(user, PermissionType.MANAGE_NAVLINKS))
		return notFound();

	return (
		<div className="mx-auto grid w-full max-w-5xl gap-4 md:grid-cols-5 md:gap-x-3">
			{/* Tri Nguyen: Settings sub-nav: a scrolling row on phones, a side column from md up. */}
			<div className="flex gap-1 overflow-x-auto rounded-2xl border border-[#D3BC8E] bg-[#FFFCF4] p-1 md:block md:self-start">
				<ToggleItem name="Toggles" path="/admin/toggles" />
				<ToggleItem name="Landing Page" path="/admin/toggles/landing" />

				<Restricted
					permissions={[PermissionType.MANAGE_REGISTRATION]}
					user={user}
				>
					<ToggleItem
						name="Registration & RSVP"
						path="/admin/toggles/registration"
					/>
				</Restricted>
			</div>
			<div className="min-w-0 md:col-span-4">{children}</div>
		</div>
	);
}
