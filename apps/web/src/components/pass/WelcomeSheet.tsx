"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/components/storybook/routes";
import { PASS_COPY, RSVP_COPY } from "./content";
import Sheet, { SHEET_BUTTON, SHEET_TITLE, useCloseSheet } from "./Sheet";

// Tri Nguyen: One-time welcome on /pass?welcome=1, where RegisterForm sends new hackers (Figma Hackers "Flow / 2").
// Not RSVP'd yet: the button opens the RSVP sheet (/pass?rsvp=1) instead of closing.
export default function WelcomeSheet({
	order,
	crest,
	rsvped,
}: {
	order: string;
	crest: string;
	rsvped: boolean;
}) {
	const router = useRouter();
	const close = useCloseSheet();

	return (
		<Sheet labelledBy="welcome-title">
			<Image src={crest} alt="" width={96} height={96} className="size-24 object-contain" />
			<p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-[#8C2F2F]">
				{PASS_COPY.welcomeKicker}
			</p>
			<h2 id="welcome-title" className={SHEET_TITLE}>
				{PASS_COPY.welcomeTitle} {order}
			</h2>
			<p className="text-[15px] leading-snug text-cq-muted">
				{rsvped ? PASS_COPY.welcomeBody : RSVP_COPY.welcomeLocked}
			</p>
			<button
				data-autofocus
				type="button"
				onClick={
					rsvped
						? close
						: () => router.replace(ROUTES.passRsvp, { scroll: false })
				}
				className={`mt-1 ${SHEET_BUTTON}`}
			>
				{rsvped ? PASS_COPY.welcomeButton : RSVP_COPY.rsvpNow}
			</button>
			<p className="text-[13px] italic text-cq-muted">{PASS_COPY.welcomeHint}</p>
		</Sheet>
	);
}
