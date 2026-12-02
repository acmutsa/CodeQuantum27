import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils/client/cn";
import { TRACKS, TRACKS_COPY, type Track } from "../content";
import { rightFolio } from "./book-pages";

// Tri Nguyen: The two pages of the open book on desktop. Each fills a page slot (455 x 503 Figma px).
// Every size uses var(--u), which is one Figma pixel at the 1080px wide book, so the text scales with the book art as one unit.

type PageProps = { track: Track; index: number };

const LABEL =
	"font-semibold uppercase leading-[1.2] text-[#B07F22] tracking-[0.18em]";

export function LeftPage({ track, index }: PageProps) {
	return (
		<div className="absolute left-[calc(23*var(--u))] top-[calc(35*var(--u))] flex w-[calc(378*var(--u))] flex-col items-center text-center">
			<div className="relative size-[calc(120*var(--u))]">
				<Image
					src={track.icon}
					alt=""
					fill
					sizes="120px"
					className="object-contain"
				/>
			</div>
			<p
				className={cn(
					LABEL,
					"mt-[calc(12*var(--u))] text-[calc(14*var(--u))] tracking-[0.2em]",
				)}
			>
				{TRACKS_COPY.track} {track.numeral} ·{" "}
				{TRACKS_COPY.pageOf(index + 1, TRACKS.length)}
			</p>
			<h3 className="mt-[calc(3*var(--u))] font-gotisch text-[calc(46*var(--u))] font-bold leading-[1.2] text-cq-title">
				{track.title}
			</h3>
			<p className="mt-[calc(2*var(--u))] text-[calc(22*var(--u))] italic leading-[1.2] text-cq-plum">
				{track.subtitle}
			</p>
			<p
				aria-hidden
				className="mt-[calc(8*var(--u))] text-[calc(20*var(--u))] font-semibold leading-[1.2] text-cq-gold"
			>
				✦
			</p>
			<p className="mt-[calc(6*var(--u))] w-[calc(362*var(--u))] text-[calc(19*var(--u))] leading-[1.28] text-cq-ink">
				{track.blurb}
			</p>
		</div>
	);
}

export function RightPage({ track, index }: PageProps) {
	const { labels } = TRACKS_COPY;
	return (
		<>
			<div className="absolute left-[calc(59.4*var(--u))] top-[calc(31*var(--u))] w-[calc(372.6*var(--u))]">
				<h4 className="text-center font-gotisch text-[calc(34*var(--u))] font-bold leading-[1.2] text-cq-title">
					{TRACKS_COPY.questTitle}
				</h4>
				<dl className="mt-[calc(15*var(--u))] px-[calc(20*var(--u))] text-[calc(18*var(--u))] leading-[1.3] text-cq-ink">
					<QuestBlock label={labels.build}>
						<ul>
							{track.build.map((idea) => (
								<li
									key={idea}
									className="before:content-['•_']"
								>
									{idea}
								</li>
							))}
						</ul>
					</QuestBlock>
					<QuestBlock label={labels.reward} ruled>
						{track.reward}
					</QuestBlock>
					<QuestBlock label={labels.mentorHall} ruled>
						{track.mentorHall}
					</QuestBlock>
					<QuestBlock label={labels.workshop} ruled>
						{track.workshop}
					</QuestBlock>
				</dl>
			</div>
			{/* Tri Nguyen: Page number at the foot of the right page. */}
			<p className="absolute left-[calc(59.4*var(--u))] top-[calc(474*var(--u))] w-[calc(372.6*var(--u))] text-center text-[calc(15*var(--u))] italic leading-[1.2] text-[#B07F22]">
				— {rightFolio(index)} —
			</p>
		</>
	);
}

// Tri Nguyen: One labeled entry on "The Quest" page. Every entry after the first sits under a thin gold rule.
function QuestBlock({
	label,
	ruled,
	children,
}: {
	label: string;
	ruled?: boolean;
	children: ReactNode;
}) {
	return (
		<div
			className={cn(
				ruled &&
					"mt-[calc(11*var(--u))] border-t-[1.5px] border-[#D1A866] pt-[calc(10.5*var(--u))]",
			)}
		>
			<dt className={cn(LABEL, "text-[calc(13*var(--u))]")}>{label}</dt>
			<dd className="mt-[calc(4*var(--u))]">{children}</dd>
		</div>
	);
}
