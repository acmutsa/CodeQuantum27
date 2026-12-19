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

// Tri Nguyen: Dusk v2 "FAQ style" card and the pill buttons (gold = primary, cream = secondary) from Figma 537:18 "Signed in · Dusk v2".
const BUTTON =
	"min-h-11 rounded-full px-6 py-3.5 text-[17px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-rolegold focus-visible:ring-offset-2 focus-visible:ring-offset-cq-dusk-2";
const CARD = "rounded-2xl border border-cq-rolegold/25 bg-cq-dusk-7/[0.62]";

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
					className="font-metamorphous text-[clamp(40px,4.4vw,60px)] font-bold leading-none text-cq-cream"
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
				// Tri Nguyen: The live or next event box sits on dusk-6 with a gold border; the pulsing dot only runs for motion-safe users.
				<div className="flex items-center gap-3 rounded-2xl border-[1.5px] border-cq-rolegold bg-cq-dusk-6 p-4">
					<span
						aria-hidden
						className={`size-3 shrink-0 rounded-full ring-4 ${live ? "bg-cq-rolegold ring-cq-rolegold/25 motion-safe:animate-pulse" : "bg-cq-cream/50 ring-cq-cream/15"}`}
					/>
					<div className="min-w-0 flex-1">
						<p className="font-semibold text-cq-cream">
							{live ? PASS_COPY.happeningNow : PASS_COPY.upNext} ·{" "}
							{next.title}
						</p>
						<p className="text-sm text-cq-cream/70">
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
								className="min-h-11 shrink-0 rounded-full bg-cq-rolegold px-4 py-2 text-sm font-semibold text-cq-dusk-7 hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-cream"
							>
								{PASS_COPY.showQrShort}
							</button>
						</QrDialog>
					)}
				</div>
			)}

			<div className={`${CARD} px-5 pb-2 pt-4 lg:px-6`}>
				<div className="flex items-center justify-between pb-2">
					<h2 className="font-metamorphous text-[22px] font-semibold text-cq-cream lg:text-[26px]">
						{PASS_COPY.questLog}
					</h2>
					<Link
						href={ROUTES.passQuests}
						className="text-sm font-medium text-cq-rolegold underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-rolegold"
					>
						{stats.done} of {quests.length} done ·{" "}
						{PASS_COPY.seeAll}
					</Link>
				</div>
				{quests.length ? (
					<QuestList quests={quests.slice(0, 5)} />
				) : (
					<p className="pb-3 text-cq-cream/70">{PASS_COPY.noQuests}</p>
				)}
			</div>

			{/* Tri Nguyen: Same QR dialog as tapping the card, plus a PNG download of the code for spotty Wi-Fi at the door. Hidden until RSVP. */}
			{qrPayload && (
				<div className="flex flex-wrap gap-3">
					<QrDialog payload={qrPayload}>
						<button
							type="button"
							className={`${BUTTON} bg-cq-rolegold text-cq-dusk-7 hover:brightness-105`}
						>
							{PASS_COPY.showQr}
						</button>
					</QrDialog>
					<SavePassButton
						className={`${BUTTON} border-[1.5px] border-cq-gold bg-cq-cream text-cq-dusk-7 hover:brightness-95`}
					/>
				</div>
			)}

			{children}
		</section>
	);
}

// Tri Nguyen: One stat card. dark is the strong "Your points" card from Figma (solid dusk-7, brighter gold border, Metamorphous number).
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
			className={`rounded-xl border-[1.5px] p-3 lg:p-4 ${dark ? "border-cq-rolegold/55 bg-cq-dusk-7" : "border-cq-rolegold/25 bg-cq-dusk-7/[0.62]"}`}
		>
			<dt
				className={`text-[10px] font-semibold uppercase tracking-[0.16em] text-cq-rolegold lg:text-[11px]`}
			>
				{label}
			</dt>
			<dd
				className={`text-2xl font-bold tabular-nums lg:text-[28px] ${dark ? "font-metamorphous text-cq-rolegold" : "text-cq-cream"}`}
			>
				{value}
			</dd>
			{note && (
				<dd className="text-[11px] text-cq-cream/70 lg:text-xs">{note}</dd>
			)}
		</div>
	);
}
