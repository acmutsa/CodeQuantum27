"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/components/storybook/routes";
import { PASS_COPY, RSVP_COPY } from "./content";
import type { RsvpState } from "./rsvp";
import Sheet, { SHEET_BUTTON, SHEET_TITLE, useCloseSheet } from "./Sheet";

// Tri Nguyen: One-time welcome on /pass?welcome=1, where RegisterForm sends new hackers (Figma Hackers "Flow / 2").
// Not RSVP'd yet: the button opens the RSVP sheet (/pass?rsvp=1) instead of closing.
export default function WelcomeSheet({
	order,
	crest,
	rsvp,
}: {
	order: string;
	crest: string;
	rsvp: RsvpState;
}) {
	const router = useRouter();
	const close = useCloseSheet();
	// Tri Nguyen: Only an open RSVP sends the hacker to the RSVP sheet; going, full and closed keep the normal button.
	const askRsvp = rsvp === "open";

	return (
		<Sheet labelledBy="welcome-title">
			<Image src={crest} alt="" width={96} height={96} className="size-24 object-contain" />
			<p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-cq-rolegold">
				{PASS_COPY.welcomeKicker}
			</p>
			<h2 id="welcome-title" className={SHEET_TITLE}>
				{PASS_COPY.welcomeTitle} {order}
			</h2>
			<p className="text-[15px] leading-snug text-cq-cream/70">
				{askRsvp ? RSVP_COPY.welcomeLocked : PASS_COPY.welcomeBody}
			</p>
			<button
				data-autofocus
				type="button"
				onClick={
					askRsvp
						? () => router.replace(ROUTES.passRsvp, { scroll: false })
						: close
				}
				className={`mt-1 ${SHEET_BUTTON}`}
			>
				{askRsvp ? RSVP_COPY.rsvpNow : PASS_COPY.welcomeButton}
			</button>
			<p className="text-[13px] italic text-cq-cream/70">{PASS_COPY.welcomeHint}</p>
		</Sheet>
	);
}
