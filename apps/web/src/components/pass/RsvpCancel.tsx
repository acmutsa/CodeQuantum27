"use client";

import { useAction } from "next-safe-action/hooks";
import { useState } from "react";
import { setMyRsvp } from "@/actions/rsvp";
import { RSVP_COPY } from "./content";

const BUTTON =
	"min-h-11 rounded-[10px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] disabled:opacity-50";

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
				className={`${BUTTON} self-start text-sm font-medium text-cq-muted underline-offset-4 hover:text-cq-plum hover:underline`}
			>
				{RSVP_COPY.cancelLink}
			</button>
		);

	return (
		<div className="flex flex-col gap-2 rounded-2xl border-[1.5px] border-[#D3BC8E] bg-[#FBF5E6]/95 p-4">
			<p className="font-bold text-cq-ink">{RSVP_COPY.cancelTitle}</p>
			<p className="text-sm text-cq-muted">{RSVP_COPY.cancelBody}</p>
			{result.serverError && (
				<p
					role="alert"
					className="text-sm font-semibold text-[#8C2F2F]"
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
					className={`${BUTTON} bg-[var(--accent)] px-4 text-[15px] font-semibold text-[#FFFCF4] hover:brightness-110`}
				>
					{RSVP_COPY.keep}
				</button>
				<button
					type="button"
					disabled={isPending}
					onClick={() => execute({ going: false })}
					className={`${BUTTON} border-[1.5px] border-[#8C2F2F] px-4 text-[15px] font-semibold text-[#8C2F2F] hover:bg-white`}
				>
					{RSVP_COPY.cancel}
				</button>
			</div>
		</div>
	);
}
