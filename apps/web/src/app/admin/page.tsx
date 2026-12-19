import { QrCode, Search } from "lucide-react";
import Link from "next/link";
import { HALL_COPY, HALL_ROUTES } from "@/components/hall/content";
import HallStats from "@/components/hall/HallStats";
import LiveEventCard from "@/components/hall/LiveEventCard";
import { currentKeeper, loadHall } from "@/components/hall/load";
import QuickActions from "@/components/hall/QuickActions";
import RecentCheckins from "@/components/hall/RecentCheckins";
import TopQuesters from "@/components/hall/TopQuesters";

// Tri Nguyen: /admin, the Keeper's Hall home (Figma "Admin / Mobile — 1 Hall" and "Admin / Desktop — Hall"). Data comes from loadHall (components/hall/load.ts).
// Pages render alongside the layout, so the page re-checks admin itself (cached getKeeper, no extra read) before loading anything, and shows nothing to non-admins.
export default async function Page() {
	const { keeper } = await currentKeeper();
	if (!keeper) return null;
	const { live, stats, recent, top } = await loadHall();

	return (
		<>
			<header className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
				<div>
					<p className="text-sm italic text-cq-cream/75">
						{HALL_COPY.kicker}
					</p>
					<h1 className="mt-1 font-metamorphous text-[32px] font-bold leading-tight text-cq-cream lg:text-[44px]">
						{HALL_COPY.welcome(keeper.firstName)}
					</h1>
				</div>
				<div className="hidden items-center gap-3 lg:flex">
					{/* Tri Nguyen: app/admin/users/page.tsx reads no search param (its table filters on the client), so this is a link styled as a search box, not a form. */}
					<Link
						href={HALL_ROUTES.users}
						className="flex h-12 w-80 items-center gap-3 rounded-full border border-cq-gold bg-[#FFF9EC] px-4 text-sm text-cq-dusk-5 hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-rolegold"
					>
						<Search aria-hidden className="size-5" />
						{HALL_COPY.search}
					</Link>
					<Link
						href={HALL_ROUTES.scan}
						className="flex h-12 items-center gap-2 rounded-full bg-cq-rolegold px-5 font-semibold text-cq-dusk-7 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-cream"
					>
						<QrCode aria-hidden className="size-5" />
						{HALL_COPY.openScanner}
					</Link>
				</div>
			</header>

			{/* Tri Nguyen: Phones stack the sections in spec order. Desktop places them on a grid: stats across the top, the check-ins table on the left, the live event card and Top questers on the right. */}
			<div className="mt-6 grid gap-6 lg:mt-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start lg:gap-5">
				<LiveEventCard
					live={live}
					hackers={stats.hackers}
					className="lg:col-start-2 lg:row-start-2"
				/>
				<HallStats
					stats={stats}
					className="lg:col-span-2 lg:row-start-1"
				/>
				<QuickActions className="lg:hidden" />
				<RecentCheckins
					recent={recent}
					className="lg:col-start-1 lg:row-span-2 lg:row-start-2"
				/>
				<TopQuesters
					top={top}
					className="lg:col-start-2 lg:row-start-3"
				/>
			</div>
		</>
	);
}
