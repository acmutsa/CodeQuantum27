"use client";

import { useAction } from "next-safe-action/hooks";
import { useState } from "react";
import { setMyRsvp } from "@/actions/rsvp";
import { EXTERNAL_LINKS } from "@/components/storybook/routes";
import SmartLink from "@/components/storybook/SmartLink";
import { RSVP_COPY, RSVP_TITLE } from "./content";
import type { RsvpInfo } from "./rsvp";
import Sheet, { SHEET_BUTTON, SHEET_TITLE, useCloseSheet } from "./Sheet";

const CHECKS = [RSVP_COPY.checkAttend, RSVP_COPY.checkId];

// Tri Nguyen: The RSVP sheet on /pass?rsvp=1 (Figma Hackers R1/R2), opened from RsvpLock, WelcomeSheet and the /rsvp redirect.
// Confirm calls setMyRsvp (actions/rsvp.ts), which revalidates /pass; the page then renders this sheet again with state "going".
export default function RsvpSheet({
	info,
	firstName,
}: {
	info: RsvpInfo;
	firstName: string;
}) {
	return (
		// Tri Nguyen: key remounts the sheet when the state changes, so focus moves to the new view's button.
		<Sheet key={info.state} labelledBy="rsvp-title">
			{info.state === "open" ? (
				<RsvpForm info={info} firstName={firstName} />
			) : (
				<RsvpMessage state={info.state} />
			)}
		</Sheet>
	);
}

// Tri Nguyen: Spots bar, deadline, the two promises and Confirm (disabled until both are ticked).
function RsvpForm({ info, firstName }: { info: RsvpInfo; firstName: string }) {
	const [ticked, setTicked] = useState([false, false]);
	const { execute, isPending, result } = useAction(setMyRsvp);
	const percent = info.limit
		? Math.min(100, (info.taken / info.limit) * 100)
		: 100;

	return (
		<>
			<h2 id="rsvp-title" className={SHEET_TITLE}>
				{RSVP_COPY.sheetTitle} {firstName}
			</h2>
			<div className="w-full text-left">
				<div className="flex justify-between text-[13px] font-semibold text-cq-muted">
					<span id="rsvp-spots">{RSVP_COPY.spots}</span>
					<span>
						{info.taken} {RSVP_COPY.spotsCount}
					</span>
				</div>
				<div
					role="progressbar"
					aria-labelledby="rsvp-spots"
					aria-valuenow={info.taken}
					aria-valuemin={0}
					aria-valuemax={info.limit}
					className="mt-1 h-2 w-full overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--accent)_15%,transparent)]"
				>
					<div
						className="h-full rounded-full bg-[var(--accent)]"
						style={{ width: `${percent}%` }}
					/>
				</div>
			</div>
			<p className="w-full text-left text-[15px] font-bold text-cq-ink">
				{RSVP_COPY.deadline}
				<span className="block text-[13px] font-normal text-cq-muted">
					{RSVP_COPY.deadlineNote}
				</span>
			</p>
			{CHECKS.map((label, index) => (
				<label
					key={label}
					className="flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-[10px] border-[1.5px] border-[#D3BC8E] bg-[#FBF5E6] px-3.5 text-left text-[15px] text-cq-ink"
				>
					<input
						type="checkbox"
						data-autofocus={index === 0 || undefined}
						checked={ticked[index]}
						onChange={(event) =>
							setTicked((now) =>
								now.map((value, i) =>
									i === index ? event.target.checked : value,
								),
							)
						}
						className="size-5 shrink-0 accent-[var(--accent)]"
					/>
					{label}
				</label>
			))}
			<p id="rsvp-hint" className="text-[13px] italic text-cq-muted">
				{RSVP_COPY.hint}
			</p>
			{result.serverError && (
				<p
					role="alert"
					className="text-sm font-semibold text-[#8C2F2F]"
				>
					{result.serverError}
				</p>
			)}
			<button
				type="button"
				aria-describedby="rsvp-hint"
				disabled={!ticked.every(Boolean) || isPending}
				onClick={() => execute({ going: true })}
				className={SHEET_BUTTON}
			>
				{RSVP_COPY.confirm}
			</button>
		</>
	);
}

// Tri Nguyen: going is the "You're going!" view after Confirm; full and closed send walk-ins to Discord.
function RsvpMessage({ state }: { state: Exclude<RsvpInfo["state"], "open"> }) {
	const close = useCloseSheet();
	const going = state === "going";

	return (
		<>
			<h2 id="rsvp-title" className={SHEET_TITLE}>
				{going ? RSVP_COPY.goingTitle : RSVP_TITLE[state]}
			</h2>
			<p className="text-[15px] leading-snug text-cq-muted">
				{going ? RSVP_COPY.goingBody : RSVP_COPY.walkIns}
			</p>
			{!going && (
				<SmartLink
					href={EXTERNAL_LINKS.discord}
					className="inline-flex min-h-11 items-center font-semibold text-[var(--accent)] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
				>
					{RSVP_COPY.discord}
				</SmartLink>
			)}
			<button
				data-autofocus
				type="button"
				onClick={close}
				className={`mt-1 ${SHEET_BUTTON}`}
			>
				{going ? RSVP_COPY.goingButton : RSVP_COPY.backToPass}
			</button>
		</>
	);
}
