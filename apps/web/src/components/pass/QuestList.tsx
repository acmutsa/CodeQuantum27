import c from "config";
import { formatTimeRange } from "@/components/schedule/sky/schedule-data";
import { QUEST_STATUS } from "./content";
import { type Quest, type QuestStatus, pointsLabel } from "./points";

const STATUS_COLOR: Record<QuestStatus, string> = {
	done: "text-[var(--accent)]",
	live: "text-[#B07F22]",
	missed: "text-cq-muted",
	upcoming: "text-cq-muted",
};

// Tri Nguyen: Quest rows shared by the Pass tab preview (ClassPanel) and /pass/quests.
// Each row: status icon, title, "Type · time · room" (same events and wording as /schedule), points and the status in words.
export default function QuestList({ quests }: { quests: Quest[] }) {
	return (
		<ol>
			{quests.map((quest) => (
				<li
					key={quest.id}
					className="flex items-center gap-3.5 border-t border-[#D3BC8E]/70 py-3 first:border-t-0"
				>
					<QuestIcon status={quest.status} />
					<div className="min-w-0 flex-1">
						<p
							className={`font-semibold lg:text-lg ${quest.status === "done" || quest.status === "live" ? "text-cq-ink" : "text-cq-muted"}`}
						>
							{quest.title}
						</p>
						<p className="text-sm text-cq-muted">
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
							className={`font-semibold tabular-nums ${quest.points ? "text-cq-ink" : "text-[#B07F22]"}`}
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

// Tri Nguyen: Status icons from the Figma Quest Log: filled check (done), gold dot (live), crossed circle (missed), dashed circle (upcoming).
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
					<circle cx="12" cy="12" r="11" fill="var(--accent)" />
					<path
						d="M7 12.5l3.2 3.2L17 9"
						stroke="#FFFCF4"
						strokeWidth="2.2"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
				</>
			)}
			{status === "live" && (
				<>
					<circle cx="12" cy="12" r="10" stroke="#D7A33D" strokeWidth="2.5" />
					<circle cx="12" cy="12" r="4.5" fill="#D7A33D" />
				</>
			)}
			{status === "missed" && (
				<>
					<circle cx="12" cy="12" r="10" fill="#EBDDBF" />
					<path
						d="M9 9l6 6M15 9l-6 6"
						stroke="#A7866A"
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
					stroke="#6E5270"
					strokeWidth="1.8"
					strokeDasharray="3 3"
				/>
			)}
		</svg>
	);
}
