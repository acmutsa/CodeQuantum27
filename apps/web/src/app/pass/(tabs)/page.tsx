import type { Metadata } from "next";
import ClassPanel from "@/components/pass/ClassPanel";
import { PASS_COPY, RSVP_COPY } from "@/components/pass/content";
import { getBoard, loadRsvp, requirePass } from "@/components/pass/load";
import QuestScroll from "@/components/pass/QuestScroll";
import RsvpCancel from "@/components/pass/RsvpCancel";
import RsvpSheet from "@/components/pass/RsvpSheet";
import WelcomeSheet from "@/components/pass/WelcomeSheet";
import { createQRpayload } from "@/lib/utils/shared/qr";

export const metadata: Metadata = { title: PASS_COPY.pageTitle };

// Tri Nguyen: /pass, the Pass tab. The card shows the hacker's registration (name, @tag, photo, class) and the check-in QR.
// ?welcome=1 (from RegisterForm) adds the one-time welcome sheet, ?rsvp=1 (lock card, welcome sheet, /rsvp redirect) the RSVP sheet. Any other value is ignored.
export default async function Page({
	searchParams,
}: {
	searchParams: { welcome?: string; rsvp?: string };
}) {
	// Tri Nguyen: The RSVP reads (load.ts loadRsvp) need the hacker, so they chain on requirePass while the leaderboard loads alongside.
	const [[pass, rsvp], board] = await Promise.all([
		requirePass().then(
			async (pass) =>
				[pass, await loadRsvp(pass.hacker.isRSVPed)] as const,
		),
		getBoard(),
	]);
	const { hacker, hackerClass } = pass;
	const position = board.positions[pass.userId];
	const going = rsvp.state === "going";
	// Tri Nguyen: Same QR payload as the old pass, so the admin scanner (app/admin/scanner) keeps working.
	// Only made once the hacker RSVPs: the server never sends a locked QR to the browser.
	const qrPayload = going
		? createQRpayload({ userID: pass.userId, createdAt: new Date() })
		: null;

	return (
		<>
			<div className="flex flex-col items-center gap-5 pb-4 pt-2 lg:flex-row lg:items-start lg:gap-[86px] lg:py-10">
				<div className="w-full max-w-[366px] lg:shrink-0">
					<QuestScroll
						hacker={{
							firstName: hacker.firstName,
							lastName: hacker.lastName,
							hackerTag: hacker.hackerTag,
							profilePhoto: hacker.profilePhoto || null,
						}}
						hackerClass={hackerClass}
						qrPayload={qrPayload}
						rsvp={rsvp.state}
					/>
				</div>
				<ClassPanel
					hackerClass={hackerClass}
					qrPayload={qrPayload}
					quests={pass.quests}
					notice={
						rsvp.state === "open" && (
							<p className="self-start rounded-full bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] px-4 py-2 text-sm font-semibold text-[var(--accent)]">
								{RSVP_COPY.banner}
							</p>
						)
					}
					stats={{
						points: pass.points,
						rank:
							position === undefined
								? null
								: board.rows[position].rank,
						hackers: board.rows.length,
						done: pass.done,
						orderPlace:
							board.orders.findIndex(
								(order) => order.id === hackerClass.id,
							) + 1,
					}}
				>
					{/* Tri Nguyen: No cancelling after the door check-in (setMyRsvp refuses it too). */}
					{going && !hacker.checkinTimestamp && <RsvpCancel />}
				</ClassPanel>
			</div>
			{searchParams.welcome === "1" && (
				<WelcomeSheet
					order={hackerClass.order}
					crest={hackerClass.crest}
					rsvp={rsvp.state}
				/>
			)}
			{/* Tri Nguyen: Welcome wins when both are in the URL, so only one sheet opens. */}
			{searchParams.rsvp === "1" && searchParams.welcome !== "1" && (
				<RsvpSheet info={rsvp} firstName={hacker.firstName} />
			)}
		</>
	);
}
