import {
	CalendarDays,
	type LucideIcon,
	Star,
	Users,
	Utensils,
} from "lucide-react";
import { HALL_COPY } from "./content";
import type { HallStats as Stats } from "./hall";

const COPY = HALL_COPY.stats;

// Tri Nguyen: One stat card. bar is a 0–100 share drawn as the green progress line (only the Checked in card has one).
function Stat({
	icon: Icon,
	label,
	value,
	note,
	bar,
}: {
	icon: LucideIcon;
	label: string;
	value: string;
	note: string;
	bar?: number;
}) {
	return (
		<div className="rounded-2xl border border-cq-rope bg-[#FFFCF4] p-4 lg:p-5">
			<p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-cq-muted">
				<Icon aria-hidden className="size-4 text-cq-gold" />
				{label}
			</p>
			<p className="mt-3 text-[28px] font-bold leading-none text-cq-ink">
				{value}
			</p>
			<p className="mt-2 text-[13px] text-cq-muted">{note}</p>
			{bar === undefined ? null : (
				<div className="mt-3 h-1.5 overflow-hidden rounded-full bg-cq-sand">
					<div
						className="h-full rounded-full bg-[#2F5B3B]"
						style={{ width: `${bar}%` }}
					/>
				</div>
			)}
		</div>
	);
}

// Tri Nguyen: The four numbers at the top of /hall, from summarizeHall (hall.ts). 2×2 on phones, one row on desktop.
export default function HallStats({
	stats,
	className = "",
}: {
	stats: Stats;
	className?: string;
}) {
	const n = (value: number) => value.toLocaleString("en-US");
	return (
		<div
			className={`grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5 ${className}`}
		>
			<Stat
				icon={Users}
				label={COPY.checkedIn}
				value={n(stats.checkedIn)}
				note={COPY.ofHackers(stats.hackers)}
				bar={
					stats.hackers > 0
						? Math.min(100, (stats.checkedIn / stats.hackers) * 100)
						: 0
				}
			/>
			<Stat
				icon={Star}
				label={COPY.points}
				value={n(stats.pointsGiven)}
				note={COPY.pointsNote}
			/>
			<Stat
				icon={CalendarDays}
				label={COPY.workshops}
				value={`${stats.workshopsDone} / ${stats.workshops}`}
				note={COPY.workshopsNote}
			/>
			<Stat
				icon={Utensils}
				label={COPY.meals}
				value={n(stats.meals)}
				note={COPY.mealsNote}
			/>
		</div>
	);
}
