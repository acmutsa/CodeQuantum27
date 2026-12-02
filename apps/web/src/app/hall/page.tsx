import { HALL_COPY } from "@/components/hall/content";
import { currentKeeper } from "@/components/hall/load";

// Tri Nguyen: /hall, the Keeper's Hall home. Placeholder so the frame can be checked; the Hall sections replace it next.
// Pages render alongside the layout, so each one re-checks admin itself (cached, no extra read) and shows nothing to non-admins.
export default async function Page() {
	const { keeper } = await currentKeeper();
	if (!keeper) return null;

	return (
		<h1 className="font-gotisch text-[32px] font-bold leading-tight text-cq-ink lg:text-[44px]">
			{HALL_COPY.welcome(keeper.firstName)}
		</h1>
	);
}
