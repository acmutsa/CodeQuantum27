"use client";

import { useAction } from "next-safe-action/hooks";
import { useState } from "react";
import { setMyRsvp } from "@/actions/rsvp";
import { RSVP_COPY } from "./content";

const BUTTON =
	"min-h-11 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-rolegold disabled:opacity-50";

// Tri Nguyen: After a cancel the lock card replaces the QR, so wait for its "RSVP now" link (RsvpLock.tsx) and focus it. Gives up after ~2 s (full/closed show no link).
function focusRsvpNow(tries = 20) {
	const link = document.getElementById("rsvp-now");
	if (link) link.focus();
	else if (tries > 0) setTimeout(() => focusRsvpNow(tries - 1), 100);
}

// Tri Nguyen: Quiet "cancel my RSVP" under the QR buttons on /pass, only before check-in (app/pass/(tabs)/page.tsx decides).
// Confirms inline, then calls setMyRsvp (actions/rsvp.ts); its revalidate re-renders /pass with the QR locked again.
export default function RsvpCancel() {
	const [asking, setAsking] = useState(false);
	const { execute, isPending, result } = useAction(setMyRsvp, {
		onSuccess: () => focusRsvpNow(),
	});

	if (!asking)
		return (
			<button
				type="button"
				onClick={() => setAsking(true)}
				className={`${BUTTON} self-start text-sm font-medium text-cq-cream/70 underline-offset-4 hover:text-cq-cream hover:underline`}
			>
				{RSVP_COPY.cancelLink}
			</button>
		);

	return (
		<div className="flex flex-col gap-2 rounded-2xl border border-cq-rolegold/25 bg-cq-dusk-7/[0.62] p-4">
			<p className="font-bold text-cq-cream">{RSVP_COPY.cancelTitle}</p>
			<p className="text-sm text-cq-cream/70">{RSVP_COPY.cancelBody}</p>
			{result.serverError && (
				<p
					role="alert"
					className="text-sm font-semibold text-cq-rolegold"
				>
					{result.serverError}
				</p>
			)}
			<div className="flex flex-wrap gap-2 pt-1">
				{/* Tri Nguyen: autoFocus moves focus here when the link it replaces disappears. */}
				<button
					autoFocus
					type="button"
					onClick={() => setAsking(false)}
					className={`${BUTTON} bg-cq-rolegold px-4 text-[15px] font-semibold text-cq-dusk-7 hover:brightness-105`}
				>
					{RSVP_COPY.keep}
				</button>
				<button
					type="button"
					disabled={isPending}
					onClick={() => execute({ going: false })}
					className={`${BUTTON} border-[1.5px] border-cq-cream/60 px-4 text-[15px] font-semibold text-cq-cream hover:bg-cq-cream/10`}
				>
					{RSVP_COPY.cancel}
				</button>
			</div>
		</div>
	);
}
