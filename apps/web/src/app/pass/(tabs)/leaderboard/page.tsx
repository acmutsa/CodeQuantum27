import type { Metadata } from "next";
import Image from "next/image";
import { classById } from "@/components/pass/classes";
import { PASS_COPY } from "@/components/pass/content";
import { getBoard, requirePass } from "@/components/pass/load";
import type { BoardRow } from "@/components/pass/points";

export const metadata: Metadata = { title: PASS_COPY.leaderboard };

const CARD =
	"rounded-2xl border-[1.5px] border-[#D3BC8E] bg-[#FBF5E6]/95 px-4 py-4 lg:px-6";

// Tri Nguyen: /pass/leaderboard, the Ranks tab (Figma "M5 Leaderboard"). Data: getBoard (load.ts), cached 30 s for everyone.
// Shows the Orders race (total points per class), the top 10 by @tag, and the viewer's own row pinned below when outside the top 10.
// Rows are keyed by rank and index, never by Clerk ID, so no account IDs reach the browser.
export default async function Page() {
	const [pass, board] = await Promise.all([requirePass(), getBoard()]);
	const mine = board.positions[pass.userId];
	const best = Math.max(1, ...board.orders.map((order) => order.points));

	return (
		<div className="mx-auto flex max-w-[640px] flex-col gap-5 py-4 lg:py-10">
			<h1 className="font-gotisch text-4xl font-bold text-cq-ink lg:text-5xl">
				{PASS_COPY.leaderboard}
			</h1>

			<section aria-labelledby="orders-title" className={CARD}>
				<h2 id="orders-title" className="pb-2 font-gotisch text-2xl font-semibold text-cq-ink">
					{PASS_COPY.ordersRace}
				</h2>
				<ol className="flex flex-col gap-3">
					{board.orders.map((order, index) => {
						const k = classById(order.id);
						return (
							<li key={order.id} className="flex items-center gap-3">
								<span className="w-5 text-center font-bold text-cq-muted">{index + 1}</span>
								<Image src={k.crest} alt="" width={36} height={36} className="size-9 object-contain" />
								<div className="min-w-0 flex-1">
									<p className="font-semibold text-cq-ink">{k.order}</p>
									<div className="h-2 overflow-hidden rounded-full bg-cq-sand">
										<div
											className="h-full rounded-full"
											style={{ width: `${(order.points / best) * 100}%`, background: k.accent }}
										/>
									</div>
								</div>
								<p className="font-bold tabular-nums text-cq-ink">{order.points}</p>
							</li>
						);
					})}
				</ol>
			</section>

			<section aria-labelledby="top-title" className={CARD}>
				<div className="flex items-baseline justify-between pb-1">
					<h2 id="top-title" className="font-gotisch text-2xl font-semibold text-cq-ink">
						{PASS_COPY.topQuesters}
					</h2>
					<p className="text-xs text-cq-muted">
						{board.rows.length} hackers · {PASS_COPY.boardNote}
					</p>
				</div>
				<ol>
					{board.rows.slice(0, 10).map((row, index) => (
						<Row key={index} row={row} isMe={index === mine} />
					))}
				</ol>
				{mine !== undefined && mine >= 10 && (
					<ol className="mt-2 border-t-2 border-dashed border-[#D3BC8E]">
						<Row row={board.rows[mine]} isMe />
					</ol>
				)}
			</section>

			<p className="text-center text-xs text-cq-muted">
				{PASS_COPY.pointsRule}
			</p>
		</div>
	);
}

// Tri Nguyen: One leaderboard line. Hackers who turned off "searchable" in /settings show as "Hidden hacker".
function Row({ row, isMe }: { row: BoardRow; isMe: boolean }) {
	const k = classById(row.classId);
	return (
		<li
			aria-current={isMe ? "true" : undefined}
			className="flex items-center gap-3 border-t border-[#D3BC8E]/70 py-2.5 first:border-t-0 aria-[current=true]:-mx-2 aria-[current=true]:rounded-lg aria-[current=true]:bg-[color-mix(in_srgb,var(--accent)_10%,transparent)] aria-[current=true]:px-2"
		>
			<span className="w-7 text-center font-bold tabular-nums text-cq-muted">{row.rank}</span>
			<Image src={k.crest} alt={k.order} width={28} height={28} className="size-7 object-contain" />
			<span className="min-w-0 flex-1 truncate font-semibold text-cq-ink">
				{row.tag ? `@${row.tag}` : PASS_COPY.hiddenHacker}
				{isMe && <span className="ml-2 text-xs font-bold text-[var(--accent)]">{PASS_COPY.you}</span>}
			</span>
			<span className="font-bold tabular-nums text-cq-ink">{row.points}</span>
		</li>
	);
}
