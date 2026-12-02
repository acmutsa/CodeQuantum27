import { Crown } from "lucide-react";
import { HALL_COPY } from "./content";
import type { HallQuester } from "./hall";
import { HallCrest } from "./RecentCheckins";

// Tri Nguyen: Top 4 hackers by points (loadHall in load.ts, same math as the pass leaderboard). Real names are fine here: admins only.
// id="top-questers" is the target of the Points link in the Hall nav (HALL_ROUTES.points).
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
			className={`scroll-mt-6 overflow-hidden rounded-2xl border border-cq-rope bg-[#FFFCF4] ${className}`}
		>
			<div className="flex items-center justify-between px-4 py-4 lg:px-5">
				<h2 className="font-gotisch text-2xl font-bold text-cq-title">
					{HALL_COPY.top}
				</h2>
				<span className="text-sm font-bold text-cq-gold">
					{HALL_COPY.topPoints}
				</span>
			</div>
			{top.length === 0 ? (
				<p className="border-t border-cq-rope px-4 py-6 text-sm text-cq-muted lg:px-5">
					{HALL_COPY.noPoints}
				</p>
			) : (
				<ol className="divide-y divide-cq-rope border-t border-cq-rope">
					{top.map((quester, index) => (
						<li
							key={index}
							className="flex items-center gap-3 px-4 py-3 lg:px-5"
						>
							<span className="flex w-5 justify-center font-bold text-cq-gold">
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
							<HallCrest group={quester.group} />
							<span className="min-w-0 flex-1 truncate font-bold text-cq-ink">
								{quester.name}
							</span>
							<span className="font-bold text-cq-gold">
								{quester.points.toLocaleString("en-US")}
							</span>
						</li>
					))}
				</ol>
			)}
		</section>
	);
}
