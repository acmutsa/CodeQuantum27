import c from "config";
import { formatInTimeZone } from "date-fns-tz";
import type { Metadata } from "next";
import { PASS_COPY } from "@/components/pass/content";
import { requirePass } from "@/components/pass/load";

export const metadata: Metadata = { title: PASS_COPY.points };

// Tri Nguyen: /pass/points, the Points tab (Figma "M6 Points History", page 537:18 "Signed in · Dusk v2"). Every point this hacker has and why, newest first.
// The list is the same data the total is added up from (summarizeHacker in points.ts), so the two always match.
// The pass has no "how to earn" list to show, only the one-line rule, so there is no parchment card on this tab.
export default async function Page() {
	const pass = await requirePass();

	return (
		<div className="mx-auto flex max-w-[640px] flex-col gap-5 py-4 lg:py-10">
			{/* Tri Nguyen: Strong dusk card for the total, like the stat cards on the pass. */}
			<header className="rounded-2xl border border-cq-rolegold/55 bg-cq-dusk-7 p-5 text-cq-cream">
				<p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cq-rolegold">
					{PASS_COPY.yourPoints}
				</p>
				<h1 className="font-metamorphous text-5xl font-bold tabular-nums text-cq-rolegold">{pass.points}</h1>
				<p className="text-sm text-cq-cream/70">{PASS_COPY.pointsRule}</p>
			</header>

			<section
				aria-labelledby="history-title"
				className="rounded-2xl border border-cq-rolegold/25 bg-cq-dusk-7/[0.62] px-4 py-4 lg:px-6"
			>
				<h2 id="history-title" className="pb-1 font-metamorphous text-[22px] font-semibold text-cq-cream">
					{PASS_COPY.pointsHistory}
				</h2>
				{pass.ledger.length === 0 ? (
					<p className="py-3 text-cq-cream/70">{PASS_COPY.noPoints}</p>
				) : (
					<ol>
						{pass.ledger.map((entry) => (
							<li
								key={entry.key}
								className="flex items-center justify-between gap-3 border-t border-cq-rolegold/15 py-3 first:border-t-0"
							>
								<div className="min-w-0">
									<p className="font-semibold text-cq-cream">{entry.title}</p>
									<p className="text-sm text-cq-cream/70">
										{entry.detail} ·{" "}
										{formatInTimeZone(entry.at, c.hackathonTimezone, "EEE h:mm a")}
									</p>
								</div>
								{/* Tri Nguyen: Gold pill for points, cream pill for "Meal" (no points). */}
								<p className={`shrink-0 rounded-full px-3 py-1 text-sm font-bold tabular-nums ${entry.points ? "bg-cq-rolegold/20 text-cq-rolegold" : "bg-cq-cream/[0.12] text-cq-cream"}`}>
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
