import c from "config";
import { formatTimeRange } from "@/components/schedule/sky/schedule-data";
import { QUEST_STATUS } from "./content";
import { type Quest, type QuestStatus, pointsLabel } from "./points";

const STATUS_COLOR: Record<QuestStatus, string> = {
	done: "text-cq-cream/60",
	live: "text-cq-rolegold",
	missed: "text-cq-cream/60",
	upcoming: "text-cq-cream/60",
};

// Tri Nguyen: Quest rows (cream text, gold points, hairline gold dividers) so they read on any dusk card; shared by the Pass tab preview (ClassPanel) and /pass/quests.
// Each row: status icon, title, "Type · time · room" (same events and wording as /schedule), points and the status in words.
export default function QuestList({ quests }: { quests: Quest[] }) {
	return (
		<ol>
			{quests.map((quest) => (
				<li
					key={quest.id}
					className="flex items-center gap-3.5 border-t border-cq-rolegold/15 py-3 first:border-t-0"
				>
					<QuestIcon status={quest.status} />
					<div className="min-w-0 flex-1">
						<p
							className={`font-semibold lg:text-lg ${quest.status === "done" || quest.status === "live" ? "text-cq-cream" : "text-cq-cream/55"}`}
						>
							{quest.title}
						</p>
						<p className="text-sm text-cq-cream/60">
							{[
								quest.type,
								formatTimeRange(
									quest.startTime,
									quest.endTime,
									c.hackathonTimezone,
								),
								quest.location,
							]
								.filter(Boolean)
								.join(" · ")}
						</p>
					</div>
					<div className="shrink-0 text-right">
						<p
							className={`font-semibold tabular-nums ${"text-cq-rolegold"}`}
						>
							{pointsLabel(quest.type)}
						</p>
						<p
							className={`text-xs font-medium ${STATUS_COLOR[quest.status]}`}
						>
							{QUEST_STATUS[quest.status]}
						</p>
					</div>
				</li>
			))}
		</ol>
	);
}

// Tri Nguyen: Status icons from the Figma Quest Log: gold check (done), gold ring and dot (live), crossed cream disc (missed), dashed cream circle (upcoming).
function QuestIcon({ status }: { status: QuestStatus }) {
	return (
		<svg
			aria-hidden
			viewBox="0 0 24 24"
			fill="none"
			className="size-6 shrink-0"
		>
			{status === "done" && (
				<>
					<circle cx="12" cy="12" r="11" fill="#F6C77B" />
					<path
						d="M7 12.5l3.2 3.2L17 9"
						stroke="#3E3A63"
						strokeWidth="2.2"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
				</>
			)}
			{status === "live" && (
				<>
					<circle cx="12" cy="12" r="10" stroke="#F6C77B" strokeWidth="2.5" />
					<circle cx="12" cy="12" r="4.5" fill="#F6C77B" />
				</>
			)}
			{status === "missed" && (
				<>
					<circle cx="12" cy="12" r="10" fill="#FFF9EC" fillOpacity="0.12" />
					<path
						d="M9 9l6 6M15 9l-6 6"
						stroke="#FFF9EC"
						strokeWidth="2"
						strokeLinecap="round"
					/>
				</>
			)}
			{status === "upcoming" && (
				<circle
					cx="12"
					cy="12"
					r="10"
					stroke="#FFF9EC" strokeOpacity="0.7"
					strokeWidth="1.8"
					strokeDasharray="3 3"
				/>
			)}
		</svg>
	);
}
