import c from "config";
import type { Metadata } from "next";
import Link from "next/link";
import { PART_LABEL, PASS_COPY, QUEST_FILTERS } from "@/components/pass/content";
import { requirePass } from "@/components/pass/load";
import { filterQuests, groupByPartOfDay, parseFilter } from "@/components/pass/points";
import QuestList from "@/components/pass/QuestList";
import ChapterHeading from "@/components/storybook/ChapterHeading";
import { ROUTES } from "@/components/storybook/routes";

export const metadata: Metadata = { title: PASS_COPY.questLog };

// Tri Nguyen: /pass/quests, the Quests tab (Figma "M4 Quest Log", page 537:18 "Signed in · Dusk v2"). Every event on /schedule, grouped by part of the day.
// ?type= picks a filter chip; parseFilter whitelists it, anything unknown shows all.
export default async function Page({
	searchParams,
}: {
	searchParams: { type?: string };
}) {
	const pass = await requirePass();
	const filter = parseFilter(searchParams.type);
	const groups = groupByPartOfDay(
		filterQuests(pass.quests, filter),
		c.hackathonTimezone,
	);
	const total = pass.quests.length;
	const percent = total ? Math.round((pass.done / total) * 100) : 0;

	return (
		<div className="mx-auto flex max-w-[640px] flex-col gap-5 py-4 lg:py-10">
			{/* Tri Nguyen: Dusk title with the gold divider, same as the landing chapters, sized down for a tab page. */}
			<ChapterHeading
				as="h1"
				id="quests-title"
				dusk
				title={PASS_COPY.questLog}
				titleClassName="text-[34px] lg:text-[44px]"
				className="px-0"
			/>
			<div className="flex items-center justify-between gap-4">
				<p className="text-cq-cream/70">
					{pass.done} of {total} quests done · {PASS_COPY.questHint}
				</p>
				{/* Tri Nguyen: Progress ring, cream track with a rolegold arc. The arc is a conic gradient so the percent stays the only number used. */}
				<p
					aria-label={`${percent}% done`}
					className="grid size-16 shrink-0 place-items-center rounded-full font-bold text-cq-rolegold"
					style={{ background: `conic-gradient(#F6C77B ${percent}%, rgb(255 255 255 / 0.15) 0)` }}
				>
					<span className="grid size-[52px] place-items-center rounded-full bg-cq-dusk-2">{percent}%</span>
				</p>
			</div>

			<nav
				aria-label="Filter quests"
				className="flex gap-1 rounded-full bg-cq-dusk-7/55 p-1"
			>
				{QUEST_FILTERS.map((chip) => (
					<Link
						key={chip.id}
						href={
							chip.id === "all"
								? ROUTES.passQuests
								: `${ROUTES.passQuests}?type=${chip.id}`
						}
						aria-current={chip.id === filter ? "page" : undefined}
						className="min-h-11 flex-1 content-center rounded-full py-2 text-center text-sm font-semibold text-cq-cream/80 hover:text-cq-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-rolegold aria-[current=page]:bg-cq-rolegold aria-[current=page]:text-cq-dusk-7"
					>
						{chip.label}
					</Link>
				))}
			</nav>

			{groups.length === 0 ? (
				<p className="rounded-2xl border border-cq-rolegold/25 bg-cq-dusk-7/[0.62] p-6 text-center text-cq-cream/70">
					{total ? PASS_COPY.noFilterMatch : PASS_COPY.noQuests}
				</p>
			) : (
				groups.map((group) => (
					<section key={group.part} aria-labelledby={`quests-${group.part}`}>
						<h2
							id={`quests-${group.part}`}
							className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-cq-rolegold"
						>
							{PART_LABEL[group.part]}
						</h2>
						<div className="rounded-2xl border border-cq-rolegold/25 bg-cq-dusk-7/[0.62] px-4 lg:px-6">
							<QuestList quests={group.quests} />
						</div>
					</section>
				))
			)}
		</div>
	);
}
