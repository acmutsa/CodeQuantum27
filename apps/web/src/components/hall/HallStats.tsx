import {
	CalendarDays,
	type LucideIcon,
	MailCheck,
	Star,
	UserCheck,
	Users,
	Utensils,
} from "lucide-react";
import { HALL_COPY } from "./content";
import type { HallStats as Stats } from "./hall";

const COPY = HALL_COPY.stats;

// Tri Nguyen: One stat card. bar is a 0–100 share drawn as the green progress line (RSVP'd and Checked in have one).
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
		<div className="rounded-2xl border border-cq-rolegold/25 bg-cq-dusk-7/[0.62] p-4 lg:p-5">
			<p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-cq-rolegold">
				<Icon aria-hidden className="size-4 text-cq-rolegold" />
				{label}
			</p>
			<p className="mt-3 font-metamorphous text-[28px] font-bold leading-none text-cq-cream">
				{value}
			</p>
			<p className="mt-2 text-[13px] text-cq-cream/70">{note}</p>
			{bar === undefined ? null : (
				<div className="mt-3 h-1.5 overflow-hidden rounded-full bg-cq-cream/15">
					<div
						className="h-full rounded-full bg-[#7FAE84]"
						style={{ width: `${bar}%` }}
					/>
				</div>
			)}
		</div>
	);
}

// Tri Nguyen: The six numbers at the top of /admin, from summarizeHall (hall.ts). Two per row on phones, three on laptops, one row on wide screens.
export default function HallStats({
	stats,
	className = "",
}: {
	stats: Stats;
	className?: string;
}) {
	const n = (value: number) => value.toLocaleString("en-US");
	const share = (value: number) =>
		stats.hackers > 0 ? Math.min(100, (value / stats.hackers) * 100) : 0;
	return (
		<div
			className={`grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-5 xl:grid-cols-6 ${className}`}
		>
			<Stat
				icon={Users}
				label={COPY.registered}
				value={n(stats.hackers)}
				note={COPY.registeredNote}
			/>
			<Stat
				icon={MailCheck}
				label={COPY.rsvped}
				value={n(stats.rsvped)}
				note={COPY.ofHackers(stats.hackers)}
				bar={share(stats.rsvped)}
			/>
			<Stat
				icon={UserCheck}
				label={COPY.checkedIn}
				value={n(stats.checkedIn)}
				note={COPY.ofHackers(stats.hackers)}
				bar={share(stats.checkedIn)}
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
