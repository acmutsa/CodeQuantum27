import Image from "next/image";
import type { CSSProperties } from "react";
import { SCROLL_ART } from "@/components/storybook/assets";
import type { HackerClass } from "./classes";
import { PASS_COPY } from "./content";
import { PASS_QR_ID, PassQrCode, QrDialog } from "./PassQr";
import RsvpLock from "./RsvpLock";
import type { RsvpState } from "./rsvp";

// Tri Nguyen: The fields of the signed-in hacker the card shows. Comes from loadPass (components/pass/load.ts) via app/pass/(tabs)/page.tsx.
export type PassHacker = {
	firstName: string;
	lastName: string;
	hackerTag: string;
	profilePhoto: string | null;
};

type QuestScrollProps = {
	hacker: PassHacker;
	hackerClass: HackerClass;
	// Tri Nguyen: null until the hacker RSVPs; the lock card (RsvpLock.tsx) shows instead, by rsvp state.
	qrPayload: string | null;
	rsvp: RsvpState;
};

// Tri Nguyen: The hacker pass card, a quest scroll from Figma (page 537:18 "Signed in · Dusk v2", the same scroll as the landing About section).
// Tri Nguyen: The scroll is the About phone scroll (SCROLL_ART, see landing/AboutSection.tsx): top and bottom rolls keep their shape, the parchment stretches to fit the content. No unroll animation here.
export default function QuestScroll({
	hacker,
	hackerClass,
	qrPayload,
	rsvp,
}: QuestScrollProps) {
	const { accent, tint } = hackerClass;
	const fullName = `${hacker.firstName} ${hacker.lastName}`;

	return (
		<article
			aria-label={`${fullName}'s hacker pass`}
			className="relative mx-auto w-full max-w-[366px] [container-type:inline-size]"
			style={{ "--accent": accent } as CSSProperties}
		>
			{/* Tri Nguyen: 20.27cqw and 20cqw are the rolls' heights (740:150 and 740:148 art). The parchment tucks 3px under each roll, like About. */}
			<div
				aria-hidden
				className="absolute inset-x-0 bottom-[calc(20cqw-3px)] top-[calc(20.27cqw-3px)] bg-[length:100%_100%]"
				style={{ backgroundImage: `url(${SCROLL_ART.parchment})` }}
			/>
			<div
				aria-hidden
				className="absolute inset-x-0 top-0 h-[20.27cqw] bg-[length:100%_100%]"
				style={{ backgroundImage: `url(${SCROLL_ART.rollTop})` }}
			/>
			<div
				aria-hidden
				className="absolute inset-x-0 bottom-0 h-[20cqw] bg-[length:100%_100%]"
				style={{ backgroundImage: `url(${SCROLL_ART.rollBottom})` }}
			/>

			{/* Tri Nguyen: 19cqw side padding keeps the words inside the parchment's inked border (About uses 19% too). That leaves 198px for content on a 320px phone and 227px at the full 366px. */}
			<div className="relative flex flex-col items-center px-[19cqw] pb-[calc(20cqw+2px)] pt-[calc(20.27cqw+6px)]">
				{/* Tri Nguyen: Header lettering in burgundy small caps, like the About scroll. */}
				<p className="flex items-center gap-1.5 whitespace-pre pb-0.5 pt-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6E2A3A]">
					<span>{PASS_COPY.ribbonStart}</span>
					<span aria-hidden>·</span>
					<span>{PASS_COPY.ribbonEnd}</span>
				</p>

				{/* Tri Nguyen: Crest with a soft class-colored glow, and the profile photo (or first initial) in a gold ring. */}
				<div className="relative h-[166px] w-full">
					<div
						aria-hidden
						className="absolute inset-0"
						style={{
							background: `radial-gradient(ellipse 50% 50% at 50% 50%, ${tint}CC 0%, ${tint}73 55%, ${tint}00 100%)`,
						}}
					/>
					<Image
						src={hackerClass.crest}
						alt=""
						width={158}
						height={158}
						unoptimized
						priority
						className="absolute left-1/2 top-1 -translate-x-1/2"
					/>
					{/* Tri Nguyen: The v4 crests are portrait art padded to a 316px square, so 158x158 still centers them. */}
					<div className="absolute left-[calc(50%+29px)] top-[92px] size-[70px] rounded-full bg-cq-gold p-1">
						<div
							className="relative grid size-full place-items-center overflow-hidden rounded-full border-[3px] border-[#FFFCF4] font-gotisch text-[32px] font-bold text-[#FFFCF4]"
							style={{
								background: `linear-gradient(90deg, ${hackerClass.avatarFrom}, ${accent}8C)`,
							}}
						>
							{hacker.firstName.charAt(0)}
							{hacker.profilePhoto ? (
								// eslint-disable-next-line @next/next/no-img-element -- Tri Nguyen: a plain img keeps the 62px avatar simple; photos are Clerk image URLs saved at registration.
								<img
									src={hacker.profilePhoto}
									alt=""
									className="absolute inset-0 size-full object-cover"
								/>
							) : null}
						</div>
					</div>
				</div>

				{/* Tri Nguyen: Name, @tag, class title and motto, in dusk ink on the parchment. */}
				<div className="flex flex-col items-center gap-0.5 pb-1.5 text-center">
					<h2 className="font-gotisch text-[40px] font-bold leading-[1.05] text-cq-dusk-7">
						{fullName}
					</h2>
					<p className="text-[15px] font-medium text-cq-dusk-5">
						@{hacker.hackerTag}
					</p>
					<p className="py-0.5 text-[15px] font-bold uppercase tracking-[0.1em] text-[var(--accent)]">
						{hackerClass.title}
					</p>
					<p className="pt-1.5 text-[17px] italic text-[#6E2A3A]">
						{hackerClass.motto}
					</p>
				</div>

				{/* Tri Nguyen: Gold flourish divider, exported from Figma. */}
				<div
					aria-hidden
					className="flex h-[30px] w-full items-center px-[5px]"
				>
					<svg
						viewBox="0 0 252 17"
						fill="none"
						className="h-auto w-full"
					>
						<path
							d="M3.73 8.4h100.8M147.47 8.4h100.8"
							stroke="#C9A35A"
							strokeWidth="1.5"
							strokeLinecap="round"
						/>
						<path
							d="M104.53 8.4c5.6-6.53 11.2-6.53 13.07 0-1.87 6.53-7.47 6.53-13.07 0ZM147.47 8.4c-5.6-6.53-11.2-6.53-13.07 0 1.87 6.53 7.47 6.53 13.07 0Z"
							fill="#D7A33D"
						/>
						<path
							d="m126 1.87 6.53 6.53L126 14.93l-6.53-6.53L126 1.87Z"
							fill="#D7A33D"
							stroke="#9C7A3A"
						/>
						<circle cx="3.73" cy="8.4" r="1.87" fill="#D7A33D" />
						<circle cx="248.27" cy="8.4" r="1.87" fill="#D7A33D" />
					</svg>
				</div>

				{/* Tri Nguyen: QR stub, Figma "QR card": dark modules on light paper so it always scans. Tapping the code opens it full screen (PassQr.tsx). Locked until RSVP. */}
				<div className="flex w-full flex-col items-center gap-2.5 pb-[18px] pt-1 text-center">
					{qrPayload ? (
						<>
							<QrDialog payload={qrPayload}>
								<button
									type="button"
									id={PASS_QR_ID}
									aria-label={PASS_COPY.showQr}
									className="w-full max-w-[216px] rounded-[14px] border-2 border-cq-dusk-7 bg-[#FFF9EC] p-[10px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-rolegold focus-visible:ring-offset-2"
								>
									<div className="rounded-[10px] p-1.5 ring-1 ring-cq-gold">
										<PassQrCode payload={qrPayload} />
									</div>
								</button>
							</QrDialog>
							<p className="text-[15px] font-semibold text-cq-dusk-7">
								{PASS_COPY.qrCaption}
							</p>
							<p className="text-sm text-cq-dusk-5">
								{PASS_COPY.qrHint}
							</p>
						</>
					) : (
						<RsvpLock state={rsvp} />
					)}
				</div>

				{/* Tri Nguyen: Event date and place. The wax seal sits to the right on the bottom roll. */}
				<div className="w-full pb-1 pl-1 pt-1.5 text-[13px] font-semibold text-[#6E2A3A]">
					<p>{PASS_COPY.eventDate}</p>
					<p>{PASS_COPY.location}</p>
				</div>
			</div>

			<Image
				src={hackerClass.seal}
				alt=""
				width={74}
				height={74}
				unoptimized
				className="absolute bottom-[10cqw] right-[14.75cqw] w-[20.2cqw] rotate-[9deg] drop-shadow-[0_3px_4px_rgba(62,58,99,0.3)]"
			/>
		</article>
	);
}
