import c from "config";
import { QrCode } from "lucide-react";
import Link from "next/link";
import { pointsFor } from "@/components/pass/points";
import { formatTimeRange } from "@/components/schedule/sky/schedule-data";
import { HALL_COPY, HALL_ROUTES } from "./content";
import type { HallLive } from "./hall";

const COPY = HALL_COPY.live;

// Tri Nguyen: Parchment card with an inner gold ring (the one hero card on the dusk Hall) for the quest-day event live now, else the next one (loadHall in load.ts, same events as /schedule).
// There is no capacity column, so the bar is the share of all hackers who scanned in. The button opens that event's scanner (app/admin/scanner/[id]).
export default function LiveEventCard({
	live,
	hackers,
	className = "",
}: {
	live: HallLive;
	hackers: number;
	className?: string;
}) {
	const box = `rounded-2xl border-2 border-cq-gold bg-[#FFF9EC] p-5 text-cq-dusk-7 shadow-[inset_0_0_0_3px_#FFF9EC,inset_0_0_0_4px_rgba(201,162,75,0.55)] lg:p-6 ${className}`;
	if (!live) {
		return (
			<section className={box}>
				<h2 className="font-metamorphous text-2xl font-bold">{COPY.none}</h2>
				<p className="mt-2 text-sm text-cq-dusk-7/80">{COPY.noneBody}</p>
			</section>
		);
	}

	const { event, status, checkedIn } = live;
	const share = hackers > 0 ? Math.min(100, (checkedIn / hackers) * 100) : 0;
	return (
		<section className={box}>
			<div className="flex items-center justify-between gap-3 text-sm text-cq-dusk-7/80">
				<span className="flex items-center gap-1.5 rounded-full bg-[#6E2A3A] px-3 py-1 text-xs font-bold uppercase tracking-[0.1em] text-cq-cream">
					{status === "live" ? (
						<span className="size-1.5 rounded-full bg-cq-cream" />
					) : null}
					{status === "live" ? COPY.live : COPY.next}
				</span>
				<span className="truncate">{event.location}</span>
			</div>
			<h2 className="mt-3 font-metamorphous text-[26px] font-bold leading-tight text-cq-dusk-7">
				{event.title}
			</h2>
			<p className="mt-3 text-[15px] text-cq-dusk-7/80">
				{formatTimeRange(
					event.startTime,
					event.endTime,
					c.hackathonTimezone,
				)}
				{" · "}
				{event.type === "Meal"
					? COPY.meal
					: COPY.points(pointsFor(event.type))}
			</p>
			{hackers > 0 ? (
				<div className="mt-3 h-1.5 overflow-hidden rounded-full bg-cq-dusk-7/[0.12]">
					<div
						className="h-full rounded-full bg-[#6E2A3A]"
						style={{ width: `${share}%` }}
					/>
				</div>
			) : null}
			<p className="mt-2 text-xs text-cq-dusk-7/80">
				{COPY.checkedIn(checkedIn, hackers)}
			</p>
			<Link
				href={HALL_ROUTES.scanEvent(event.id)}
				className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-full bg-cq-dusk-7 font-semibold text-cq-rolegold hover:brightness-125 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-rolegold focus-visible:ring-offset-2"
			>
				<QrCode aria-hidden className="size-5" />
				{COPY.scan}
			</Link>
		</section>
	);
}
