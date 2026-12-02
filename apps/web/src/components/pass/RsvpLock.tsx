import Link from "next/link";
import { EXTERNAL_LINKS, ROUTES } from "@/components/storybook/routes";
import SmartLink from "@/components/storybook/SmartLink";
import { RSVP_COPY, RSVP_TITLE } from "./content";
import type { RsvpState } from "./rsvp";

const ACTION =
	"inline-flex min-h-11 items-center rounded-[10px] bg-[var(--accent)] px-5 text-[15px] font-bold text-[#FFFCF4] hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]";

// Tri Nguyen: Takes the QR's place on QuestScroll while the hacker is not RSVP'd (the server sends no QR then, see app/pass/(tabs)/page.tsx).
// Same box size as the QR so the scroll does not jump. open links to the RSVP sheet; full and closed point walk-ins to Discord.
export default function RsvpLock({ state }: { state: RsvpState }) {
	const open = state === "open";

	return (
		<div className="flex aspect-square w-full max-w-[216px] flex-col items-center justify-center gap-2 rounded-[14px] border-2 border-dashed border-[var(--accent)] bg-[#FBF5E6] p-4 text-center">
			<svg
				aria-hidden
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				strokeWidth="2"
				strokeLinecap="round"
				strokeLinejoin="round"
				className="size-8 text-[var(--accent)]"
			>
				<rect x="5" y="11" width="14" height="10" rx="2" />
				<path d="M8 11V7a4 4 0 0 1 8 0v4" />
			</svg>
			<p className="text-[15px] font-bold leading-tight text-cq-ink">
				{open ? RSVP_COPY.lockTitle : RSVP_TITLE[state === "full" ? "full" : "closed"]}
			</p>
			<p className="text-[13px] leading-snug text-cq-muted">
				{open ? RSVP_COPY.lockBody : RSVP_COPY.walkIns}
			</p>
			{open ? (
				<Link
					id="rsvp-now"
					href={ROUTES.passRsvp}
					scroll={false}
					className={ACTION}
				>
					{RSVP_COPY.rsvpNow}
				</Link>
			) : (
				<SmartLink href={EXTERNAL_LINKS.discord} className={ACTION}>
					{RSVP_COPY.discord}
				</SmartLink>
			)}
		</div>
	);
}
