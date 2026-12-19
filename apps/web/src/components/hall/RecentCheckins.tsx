import c from "config";
import { formatInTimeZone } from "date-fns-tz";
import Image from "next/image";
import { getHackerClass } from "@/components/pass/classes";
import { CHECKIN_POINTS, pointsLabel } from "@/components/pass/points";
import { HALL_COPY, HALL_ROUTES } from "./content";
import type { HallActivity } from "./hall";

const PHONE_ROWS = 3;
const COLUMNS = "lg:grid lg:grid-cols-[minmax(0,1fr)_160px_96px_72px] lg:gap-4";

// Tri Nguyen: Class crest on a night dot with a gold ring, from the hacker's group (components/pass/classes.ts). Also used by TopQuesters.tsx.
export function HallCrest({
	group,
	gold = false,
}: {
	group: number;
	gold?: boolean;
}) {
	return (
		<span
			className={`flex size-10 shrink-0 items-center justify-center rounded-full bg-cq-night ring-1 ${gold ? "ring-cq-rolegold" : "ring-cq-rolegold/50"}`}
		>
			<Image
				src={getHackerClass(group).crest}
				alt=""
				width={28}
				height={28}
				className="size-7 object-contain"
			/>
		</span>
	);
}

// Tri Nguyen: Newest pass scans and door check-ins (summarizeHall in hall.ts, up to 8). Phones show 3; "See all" jumps to #checkins and
// the CSS :target state (group-target) shows the rest without JS. Desktop shows the "Live check-ins" table with emails and the two CSV exports (app/api/admin/export and /attendance).
export default function RecentCheckins({
	recent,
	className = "",
}: {
	recent: HallActivity[];
	className?: string;
}) {
	return (
		<section
			id="checkins"
			className={`group scroll-mt-6 overflow-hidden rounded-2xl border border-cq-rolegold/25 bg-cq-dusk-7/[0.62] ${className}`}
		>
			<div className="flex items-center justify-between gap-3 px-4 py-4 lg:px-5">
				<h2 className="flex items-center gap-3 font-metamorphous text-2xl font-bold text-cq-cream">
					<span className="lg:hidden">{HALL_COPY.recent}</span>
					<span className="hidden lg:inline">
						{HALL_COPY.liveCheckins}
					</span>
					<span className="hidden items-center gap-1.5 rounded-full bg-[#7FAE84]/20 px-2.5 py-0.5 font-grenze text-xs font-bold uppercase tracking-[0.1em] text-[#7FAE84] lg:flex">
						<span className="size-1.5 rounded-full bg-[#7FAE84]" />
						{HALL_COPY.livePill}
					</span>
				</h2>
				{recent.length > PHONE_ROWS ? (
					<a
						href="#checkins"
						className="inline-flex min-h-11 items-center text-sm font-bold text-cq-rolegold group-target:hidden lg:hidden"
					>
						{HALL_COPY.seeAll}
					</a>
				) : null}
				<span className="hidden items-center gap-4 lg:flex">
					{[
						[HALL_ROUTES.export, HALL_COPY.exportHackers],
						[HALL_ROUTES.exportAttendance, HALL_COPY.exportAttendance],
					].map(([href, label]) => (
						<a
							key={href}
							download
							href={href}
							className="text-sm font-bold text-cq-rolegold hover:underline"
						>
							{label}
						</a>
					))}
				</span>
			</div>

			{recent.length === 0 ? (
				<p className="border-t border-cq-rolegold/15 px-4 py-6 text-sm text-cq-cream/70 lg:px-5">
					{HALL_COPY.noCheckins}
				</p>
			) : (
				<ul className="divide-y divide-cq-rolegold/15 border-t border-cq-rolegold/15">
					<li
						aria-hidden
						className={`hidden bg-cq-night/50 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-cq-rolegold ${COLUMNS}`}
					>
						{HALL_COPY.columns.map((column) => (
							<span key={column}>{column}</span>
						))}
					</li>
					{recent.map((row, index) => {
						const time = formatInTimeZone(
							row.at,
							c.hackathonTimezone,
							"h:mm a",
						);
						const points =
							row.type === null
								? `+${CHECKIN_POINTS}`
								: pointsLabel(row.type);
						return (
							<li
								// Tri Nguyen: Index key: rows carry no ids, and Clerk IDs never reach the page.
								key={index}
								className={`items-center gap-3 px-4 py-3 lg:px-5 ${index >= PHONE_ROWS ? "hidden group-target:flex" : "flex"} ${COLUMNS}`}
							>
								<span className="flex min-w-0 flex-1 items-center gap-3">
									<HallCrest group={row.group} />
									<span className="min-w-0">
										<span className="block truncate font-bold text-cq-cream">
											{row.name}
										</span>
										<span className="hidden truncate text-xs text-cq-cream/70 lg:block">
											{row.email}
										</span>
										<span className="block truncate text-[13px] text-cq-cream/70 lg:hidden">
											{row.label} · {time}
										</span>
									</span>
								</span>
								<span className="hidden truncate text-cq-cream lg:block">
									<span className="sr-only">
										{HALL_COPY.columns[1]}:{" "}
									</span>
									{row.label}
								</span>
								<span className="hidden text-cq-cream/70 lg:block">
									<span className="sr-only">
										{HALL_COPY.columns[2]}:{" "}
									</span>
									{time}
								</span>
								<span
									className={
										points === "Meal"
											? "font-gotisch text-lg font-bold text-[#7FAE84]"
											: "font-bold text-cq-rolegold"
									}
								>
									<span className="sr-only">
										{HALL_COPY.columns[3]}:{" "}
									</span>
									{points}
								</span>
							</li>
						);
					})}
				</ul>
			)}
		</section>
	);
}
