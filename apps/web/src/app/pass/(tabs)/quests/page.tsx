import c from "config";
import type { Metadata } from "next";
import Link from "next/link";
import { PART_LABEL, PASS_COPY, QUEST_FILTERS } from "@/components/pass/content";
import { requirePass } from "@/components/pass/load";
import { filterQuests, groupByPartOfDay, parseFilter } from "@/components/pass/points";
import QuestList from "@/components/pass/QuestList";
import { ROUTES } from "@/components/storybook/routes";

export const metadata: Metadata = { title: PASS_COPY.questLog };

// Tri Nguyen: /pass/quests, the Quests tab (Figma "M4 Quest Log"). Every event on /schedule, grouped by part of the day.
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
			<header className="flex items-center justify-between gap-4">
				<div>
					<h1 className="font-gotisch text-4xl font-bold text-cq-ink lg:text-5xl">
						{PASS_COPY.questLog}
					</h1>
					<p className="text-cq-muted">
						{pass.done} of {total} quests done · {PASS_COPY.questHint}
					</p>
				</div>
				<p
					aria-label={`${percent}% done`}
					className="grid size-16 shrink-0 place-items-center rounded-full border-[3px] border-[var(--accent)] bg-[#FFFCF4] font-bold text-[var(--accent)]"
				>
					{percent}%
				</p>
			</header>

			<nav
				aria-label="Filter quests"
				className="flex gap-1 rounded-full border border-[#D3BC8E] bg-[#FFFCF4] p-1"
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
						className="flex-1 rounded-full py-2 text-center text-sm font-semibold text-cq-muted hover:text-cq-plum aria-[current=page]:bg-[var(--accent)] aria-[current=page]:text-[#FFFCF4]"
					>
						{chip.label}
					</Link>
				))}
			</nav>

			{groups.length === 0 ? (
				<p className="rounded-2xl border-[1.5px] border-[#D3BC8E] bg-[#FBF5E6]/95 p-6 text-center text-cq-muted">
					{total ? PASS_COPY.noFilterMatch : PASS_COPY.noQuests}
				</p>
			) : (
				groups.map((group) => (
					<section key={group.part} aria-labelledby={`quests-${group.part}`}>
						<h2
							id={`quests-${group.part}`}
							className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-cq-muted"
						>
							{PART_LABEL[group.part]}
						</h2>
						<div className="rounded-2xl border-[1.5px] border-[#D3BC8E] bg-[#FBF5E6]/95 px-4 lg:px-6">
							<QuestList quests={group.quests} />
						</div>
					</section>
				))
			)}
		</div>
	);
}
