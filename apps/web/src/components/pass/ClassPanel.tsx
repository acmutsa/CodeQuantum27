import Link from "next/link";
import type { ReactNode } from "react";
import { ROUTES } from "@/components/storybook/routes";
import type { HackerClass } from "./classes";
import { PASS_COPY } from "./content";
import { QrDialog, SavePassButton } from "./PassQr";
import { type Quest, ordinal } from "./points";
import QuestList from "./QuestList";

// Tri Nguyen: Numbers for the stats row. rank comes from the cached leaderboard (load.ts getBoard), so it can lag a scan by up to 30 s.
export type PassStats = {
	points: number;
	rank: number | null;
	hackers: number;
	done: number;
	orderPlace: number;
};

type ClassPanelProps = {
	hackerClass: HackerClass;
	// Tri Nguyen: null until the hacker RSVPs; then the QR buttons are hidden.
	qrPayload: string | null;
	quests: Quest[];
	stats: PassStats;
	// Tri Nguyen: notice sits above the stats (the RSVP banner), children under the QR buttons (RsvpCancel). Both from app/pass/(tabs)/page.tsx.
	notice?: ReactNode;
	children?: ReactNode;
};

const BUTTON =
	"rounded-[10px] px-6 py-3.5 text-[17px] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]";
const CARD = "rounded-2xl border-[1.5px] border-[#D3BC8E] bg-[#FBF5E6]/95";

// Tri Nguyen: Everything next to (desktop) or under (phones) the pass card on /pass: stats, the live or next event, a Quest Log preview and the QR buttons.
// Figma Hackers page: "M1 My Pass" and "D1" frames. Quests come from load.ts (same events as /schedule + this hacker's scans).
export default function ClassPanel({
	hackerClass,
	qrPayload,
	quests,
	stats,
	notice,
	children,
}: ClassPanelProps) {
	const live = quests.find((quest) => quest.status === "live");
	const next = live ?? quests.find((quest) => quest.status === "upcoming");

	return (
		<section
			aria-labelledby="pass-class-title"
			className="flex w-full min-w-0 max-w-[366px] flex-col gap-4 lg:max-w-[560px] lg:flex-1 lg:gap-5"
		>
			{/* Tri Nguyen: sr-only on phones keeps the h1 for screen readers; visible from lg up. */}
			<div className="sr-only lg:not-sr-only">
				<h1
					id="pass-class-title"
					className="font-gotisch text-[clamp(52px,5vw,72px)] font-bold leading-none text-cq-ink"
				>
					{hackerClass.order}
				</h1>
			</div>

			{notice}

			{/* Tri Nguyen: Stats row. Points are live; rank and the order place come from the 30 s leaderboard. */}
			<dl className="grid grid-cols-3 gap-2.5 lg:gap-3">
				<Stat
					dark
					label={PASS_COPY.yourPoints}
					value={String(stats.points)}
				/>
				<Stat
					label={PASS_COPY.rank}
					value={stats.rank ? `#${stats.rank}` : "–"}
					note={`of ${stats.hackers} hackers`}
				/>
				<Stat
					label={PASS_COPY.quests}
					value={`${stats.done} / ${quests.length}`}
					note={
						stats.orderPlace
							? `Your order is ${ordinal(stats.orderPlace)}`
							: undefined
					}
				/>
			</dl>

			{next && (
				<div className="flex items-center gap-3 rounded-2xl border-[1.5px] border-cq-gold bg-[#FFFCF4] p-4">
					<span
						aria-hidden
						className={`size-3 shrink-0 rounded-full ring-4 ${live ? "bg-cq-gold ring-cq-gold/25 motion-safe:animate-pulse" : "bg-cq-sand ring-cq-sand/50"}`}
					/>
					<div className="min-w-0 flex-1">
						<p className="font-semibold text-cq-ink">
							{live ? PASS_COPY.happeningNow : PASS_COPY.upNext} ·{" "}
							{next.title}
						</p>
						<p className="text-sm text-cq-muted">
							{[
								next.location,
								next.points
									? `+${next.points} points when a Keeper scans your pass`
									: PASS_COPY.mealNote,
							]
								.filter(Boolean)
								.join(" · ")}
						</p>
					</div>
					{live && qrPayload && (
						<QrDialog payload={qrPayload}>
							<button
								type="button"
								className="shrink-0 rounded-lg bg-[var(--accent)] px-3.5 py-2 text-sm font-semibold text-[#FFFCF4] hover:brightness-110"
							>
								{PASS_COPY.showQrShort}
							</button>
						</QrDialog>
					)}
				</div>
			)}

			<div className={`${CARD} px-5 pb-2 pt-4 lg:px-6`}>
				<div className="flex items-center justify-between pb-2">
					<h2 className="font-gotisch text-[26px] font-semibold text-cq-ink lg:text-[30px]">
						{PASS_COPY.questLog}
					</h2>
					<Link
						href={ROUTES.passQuests}
						className="text-sm font-medium text-cq-muted underline-offset-4 hover:text-cq-plum hover:underline"
					>
						{stats.done} of {quests.length} done ·{" "}
						{PASS_COPY.seeAll}
					</Link>
				</div>
				{quests.length ? (
					<QuestList quests={quests.slice(0, 5)} />
				) : (
					<p className="pb-3 text-cq-muted">{PASS_COPY.noQuests}</p>
				)}
			</div>

			{/* Tri Nguyen: Same QR dialog as tapping the card, plus a PNG download of the code for spotty Wi-Fi at the door. Hidden until RSVP. */}
			{qrPayload && (
				<div className="flex flex-wrap gap-3">
					<QrDialog payload={qrPayload}>
						<button
							type="button"
							className={`${BUTTON} bg-[var(--accent)] text-[#FFFCF4] hover:brightness-110`}
						>
							{PASS_COPY.showQr}
						</button>
					</QrDialog>
					<SavePassButton
						className={`${BUTTON} border-[1.5px] border-[var(--accent)] bg-[#FBF5E6] text-[var(--accent)] hover:bg-white`}
					/>
				</div>
			)}

			{children}
		</section>
	);
}

// Tri Nguyen: One stat card. dark is the plum "Your points" card from Figma.
function Stat({
	label,
	value,
	note,
	dark,
}: {
	label: string;
	value: string;
	note?: string;
	dark?: boolean;
}) {
	return (
		<div
			className={`rounded-xl border-[1.5px] p-3 lg:p-4 ${dark ? "border-cq-gold bg-cq-ink" : "border-[#D3BC8E] bg-[#FBF5E6]/95"}`}
		>
			<dt
				className={`text-[10px] font-semibold uppercase tracking-[0.14em] lg:text-[11px] ${dark ? "text-cq-gold" : "text-cq-muted"}`}
			>
				{label}
			</dt>
			<dd
				className={`text-2xl font-bold tabular-nums lg:text-[28px] ${dark ? "text-[#FFFCF4]" : "text-cq-ink"}`}
			>
				{value}
			</dd>
			{note && (
				<dd className="text-[11px] text-cq-muted lg:text-xs">{note}</dd>
			)}
		</div>
	);
}
