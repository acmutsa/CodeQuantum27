import type { Metadata } from "next";
import Image from "next/image";
import { classById } from "@/components/pass/classes";
import { PASS_COPY } from "@/components/pass/content";
import { getBoard, requirePass } from "@/components/pass/load";
import type { BoardRow } from "@/components/pass/points";
import ChapterHeading from "@/components/storybook/ChapterHeading";

export const metadata: Metadata = { title: PASS_COPY.leaderboard };

// Tri Nguyen: Dusk card, same as the FAQ cards and ClassPanel.
const CARD =
	"rounded-2xl border border-cq-rolegold/25 bg-cq-dusk-7/[0.62] px-4 py-4 lg:px-6";

// Tri Nguyen: /pass/leaderboard, the Ranks tab (Figma "M5 Leaderboard", page 537:18 "Signed in · Dusk v2"). Data: getBoard (load.ts), cached 30 s for everyone.
// Shows the Orders race (total points per class), the top 10 by @tag, and the viewer's own row pinned below when outside the top 10.
// Rows are keyed by rank and index, never by Clerk ID, so no account IDs reach the browser.
export default async function Page() {
	const [pass, board] = await Promise.all([requirePass(), getBoard()]);
	const mine = board.positions[pass.userId];
	const best = Math.max(1, ...board.orders.map((order) => order.points));

	return (
		<div className="mx-auto flex max-w-[640px] flex-col gap-5 py-4 lg:py-10">
			<ChapterHeading
				as="h1"
				id="leaderboard-title"
				dusk
				title={PASS_COPY.leaderboard}
				titleClassName="text-[34px] lg:text-[44px]"
				className="px-0"
			/>

			<section aria-labelledby="orders-title" className={CARD}>
				<h2 id="orders-title" className="pb-2 font-metamorphous text-[22px] font-semibold text-cq-cream">
					{PASS_COPY.ordersRace}
				</h2>
				<ol className="flex flex-col gap-3">
					{board.orders.map((order, index) => {
						const k = classById(order.id);
						return (
							<li key={order.id} className="flex items-center gap-3">
								<span className="w-5 text-center font-bold text-cq-cream/70">{index + 1}</span>
								<Image src={k.crest} alt="" width={36} height={36} className="size-9 object-contain" />
								<div className="min-w-0 flex-1">
									<p className="font-semibold text-cq-cream">{k.order}</p>
									<div className="h-2 overflow-hidden rounded-full bg-cq-cream/15">
										<div
											className="h-full rounded-full"
											style={{ width: `${(order.points / best) * 100}%`, background: k.bar }}
										/>
									</div>
								</div>
								<p className="font-bold tabular-nums text-cq-rolegold">{order.points}</p>
							</li>
						);
					})}
				</ol>
			</section>

			<section aria-labelledby="top-title" className={CARD}>
				{/* Tri Nguyen: The note wraps under the title on phones; Metamorphous is too wide to share one line at 390px. */}
				<div className="flex flex-wrap items-baseline justify-between gap-x-3 pb-1">
					<h2 id="top-title" className="font-metamorphous text-[22px] font-semibold text-cq-cream">
						{PASS_COPY.topQuesters}
					</h2>
					<p className="text-xs text-cq-cream/70">
						{board.rows.length} hackers · {PASS_COPY.boardNote}
					</p>
				</div>
				<ol>
					{board.rows.slice(0, 10).map((row, index) => (
						<Row key={index} row={row} isMe={index === mine} />
					))}
				</ol>
				{mine !== undefined && mine >= 10 && (
					<ol className="mt-2 border-t-2 border-dashed border-cq-rolegold/40">
						<Row row={board.rows[mine]} isMe />
					</ol>
				)}
			</section>

			<p className="text-center text-xs text-cq-cream/70">
				{PASS_COPY.pointsRule}
			</p>
		</div>
	);
}

// Tri Nguyen: One leaderboard line, the viewer's own pinned with a rolegold fill and border, top 3 ranks in rolegold. Hackers who turned off "searchable" in /settings show as "Hidden hacker".
function Row({ row, isMe }: { row: BoardRow; isMe: boolean }) {
	const k = classById(row.classId);
	return (
		<li
			aria-current={isMe ? "true" : undefined}
			className="flex items-center gap-3 border border-transparent border-t-cq-rolegold/15 py-2.5 first:border-t-transparent aria-[current=true]:-mx-2 aria-[current=true]:rounded-lg aria-[current=true]:border-cq-rolegold aria-[current=true]:bg-cq-rolegold/15 aria-[current=true]:px-2"
		>
			<span className={`w-7 text-center font-bold tabular-nums ${row.rank <= 3 ? "text-cq-rolegold" : "text-cq-cream/70"}`}>{row.rank}</span>
			<Image src={k.crest} alt={k.order} width={28} height={28} className="size-7 object-contain" />
			<span className="min-w-0 flex-1 truncate font-gotisch text-lg font-semibold text-cq-cream">
				{row.tag ? `@${row.tag}` : PASS_COPY.hiddenHacker}
				{isMe && <span className="ml-2 text-xs font-bold text-cq-rolegold">{PASS_COPY.you}</span>}
			</span>
			<span className="font-bold tabular-nums text-cq-rolegold">{row.points}</span>
		</li>
	);
}
