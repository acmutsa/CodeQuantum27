import type { Metadata } from "next";
import ClassPanel from "@/components/pass/ClassPanel";
import { PASS_COPY } from "@/components/pass/content";
import { getBoard, requirePass } from "@/components/pass/load";
import QuestScroll from "@/components/pass/QuestScroll";
import WelcomeSheet from "@/components/pass/WelcomeSheet";
import { createQRpayload } from "@/lib/utils/shared/qr";

export const metadata: Metadata = { title: PASS_COPY.pageTitle };

// Tri Nguyen: /pass, the Pass tab. The card shows the hacker's registration (name, @tag, photo, class) and the check-in QR.
// ?welcome=1 (from RegisterForm) adds the one-time welcome sheet. Any other value is ignored.
export default async function Page({
	searchParams,
}: {
	searchParams: { welcome?: string };
}) {
	const [pass, board] = await Promise.all([requirePass(), getBoard()]);
	const { hacker, hackerClass } = pass;
	const position = board.positions[pass.userId];
	// Tri Nguyen: Same QR payload as the old pass, so the admin scanner (app/admin/scanner) keeps working.
	const qrPayload = createQRpayload({
		userID: pass.userId,
		createdAt: new Date(),
	});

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
					/>
				</div>
				<ClassPanel
					hackerClass={hackerClass}
					qrPayload={qrPayload}
					quests={pass.quests}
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
				/>
			</div>
			{searchParams.welcome === "1" && (
				<WelcomeSheet order={hackerClass.order} crest={hackerClass.crest} />
			)}
		</>
	);
}
