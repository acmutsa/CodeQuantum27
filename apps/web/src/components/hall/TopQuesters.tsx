import { Crown } from "lucide-react";
import { HALL_COPY } from "./content";
import type { HallQuester } from "./hall";
import { HallCrest } from "./RecentCheckins";

// Tri Nguyen: Top 4 hackers by points (loadHall in load.ts, same math as the pass leaderboard). Real names are fine here: admins only.
// Top 3 get a full gold ring on the crest. id="top-questers" is the target of the Points link in the Hall nav (HALL_ROUTES.points).
export default function TopQuesters({
	top,
	className = "",
}: {
	top: HallQuester[];
	className?: string;
}) {
	return (
		<section
			id="top-questers"
			className={`scroll-mt-6 overflow-hidden rounded-2xl border border-cq-rolegold/25 bg-cq-dusk-7/[0.62] ${className}`}
		>
			<div className="flex items-center justify-between px-4 py-4 lg:px-5">
				<h2 className="font-metamorphous text-2xl font-bold text-cq-cream">
					{HALL_COPY.top}
				</h2>
				<span className="text-sm font-bold text-cq-rolegold">
					{HALL_COPY.topPoints}
				</span>
			</div>
			{top.length === 0 ? (
				<p className="border-t border-cq-rolegold/15 px-4 py-6 text-sm text-cq-cream/70 lg:px-5">
					{HALL_COPY.noPoints}
				</p>
			) : (
				<ol className="divide-y divide-cq-rolegold/15 border-t border-cq-rolegold/15">
					{top.map((quester, index) => (
						<li
							key={index}
							className="flex items-center gap-3 px-4 py-3 lg:px-5"
						>
							<span className={`flex w-5 justify-center font-bold ${quester.rank <= 3 ? "text-cq-rolegold" : "text-cq-cream/70"}`}>
								{quester.rank === 1 ? (
									<Crown
										role="img"
										aria-label={HALL_COPY.topRank}
										className="size-5"
									/>
								) : (
									quester.rank
								)}
							</span>
							<HallCrest group={quester.group} gold={quester.rank <= 3} />
							<span className="min-w-0 flex-1 truncate font-bold text-cq-cream">
								{quester.name}
							</span>
							<span className="font-bold text-cq-rolegold">
								{quester.points.toLocaleString("en-US")}
							</span>
						</li>
					))}
				</ol>
			)}
		</section>
	);
}
