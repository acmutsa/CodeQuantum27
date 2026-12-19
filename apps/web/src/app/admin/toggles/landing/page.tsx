import {
	NavItemsManager,
	AddNavItemDialog,
} from "@/components/admin/toggles/NavItemsManager";
import { getAllNavItems } from "@/lib/utils/server/redis";

export default async function Page() {
	const nav = await getAllNavItems();
	return (
		<div className="w-full">
			<div className="flex flex-wrap items-center justify-start gap-4">
				<h2 className="font-gotisch text-[32px] font-bold leading-tight text-foreground lg:text-[40px]">
					Navbar Items
				</h2>
				<div className="ml-auto">
					<AddNavItemDialog />
				</div>
			</div>
			<NavItemsManager
				navItems={nav.items.sort((a, b) =>
					a.name.localeCompare(b.name),
				)}
			/>
		</div>
	);
}

export const dynamic = "force-dynamic";
