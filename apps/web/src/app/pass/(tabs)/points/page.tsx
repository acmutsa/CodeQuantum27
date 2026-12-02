import c from "config";
import { formatInTimeZone } from "date-fns-tz";
import type { Metadata } from "next";
import { PASS_COPY } from "@/components/pass/content";
import { requirePass } from "@/components/pass/load";

export const metadata: Metadata = { title: PASS_COPY.points };

// Tri Nguyen: /pass/points, the Points tab (Figma "M6 Points History"). Every point this hacker has and why, newest first.
// The list is the same data the total is added up from (summarizeHacker in points.ts), so the two always match.
export default async function Page() {
	const pass = await requirePass();

	return (
		<div className="mx-auto flex max-w-[640px] flex-col gap-5 py-4 lg:py-10">
			<header className="rounded-2xl border-[1.5px] border-cq-gold bg-cq-ink p-5 text-[#FFFCF4]">
				<p className="text-xs font-semibold uppercase tracking-[0.18em] text-cq-gold">
					{PASS_COPY.yourPoints}
				</p>
				<h1 className="font-gotisch text-5xl font-bold tabular-nums">{pass.points}</h1>
				<p className="text-sm text-cq-parchment/80">{PASS_COPY.pointsRule}</p>
			</header>

			<section
				aria-labelledby="history-title"
				className="rounded-2xl border-[1.5px] border-[#D3BC8E] bg-[#FBF5E6]/95 px-4 py-4 lg:px-6"
			>
				<h2 id="history-title" className="pb-1 font-gotisch text-2xl font-semibold text-cq-ink">
					{PASS_COPY.pointsHistory}
				</h2>
				{pass.ledger.length === 0 ? (
					<p className="py-3 text-cq-muted">{PASS_COPY.noPoints}</p>
				) : (
					<ol>
						{pass.ledger.map((entry) => (
							<li
								key={entry.key}
								className="flex items-center justify-between gap-3 border-t border-[#D3BC8E]/70 py-3 first:border-t-0"
							>
								<div className="min-w-0">
									<p className="font-semibold text-cq-ink">{entry.title}</p>
									<p className="text-sm text-cq-muted">
										{entry.detail} ·{" "}
										{formatInTimeZone(entry.at, c.hackathonTimezone, "EEE h:mm a")}
									</p>
								</div>
								<p className={`shrink-0 font-bold tabular-nums ${entry.points ? "text-cq-ink" : "text-[#B07F22]"}`}>
									{entry.label}
								</p>
							</li>
						))}
					</ol>
				)}
			</section>
		</div>
	);
}
