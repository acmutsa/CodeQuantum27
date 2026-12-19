import type { CSSProperties } from "react";
import Image from "next/image";
import type { EventType } from "@/lib/types/events";
import { cn } from "@/lib/utils/client/cn";
import { CLOUD_VARIANTS } from "./assets";
import Reveal from "./Reveal";
import { formatTimeRange } from "./schedule-data";
import { CARD_HEIGHT, CARD_WIDTH } from "./sky-layout";

type EventCloudProps = {
	event: EventType;
	index: number;
	top: number;
	timezone: string;
};

// Tri Nguyen: Converts Figma pixels inside a card into percentages so the card can shrink on smaller screens.
function toPercent(pixels: number, total: number): string {
	return `${(pixels / total) * 100}%`;
}

// Tri Nguyen: Desktop card left edges as % of the 1440 box, repeating every four cards like Figma (cloud art at x 252, 824, 252, 712; the card box starts 42px right of its art).
const DESKTOP_LEFT = [
	"lg:left-[20.42%]",
	"lg:left-[60.14%]",
	"lg:left-[20.42%]",
	"lg:left-[52.36%]",
];

// Tri Nguyen: One event drawn on cloud art (Figma 526:26 onward). Stacked on phones, zigzagging from the lg breakpoint up. Card width 27.22% is the 392px card box (560 x 0.7) on the 1440 frame; its cloud art is the 420px Figma cloud.
export default function EventCloud({
	event,
	index,
	top,
	timezone,
}: EventCloudProps) {
	const cloud = CLOUD_VARIANTS[index % CLOUD_VARIANTS.length];

	return (
		<Reveal
			className={cn(
				"relative mx-auto w-full max-w-[440px] lg:absolute lg:top-[var(--card-top)] lg:z-10 lg:mx-0 lg:w-[27.22%]",
				DESKTOP_LEFT[index % DESKTOP_LEFT.length],
			)}
			style={{ "--card-top": `${top}px` } as CSSProperties}
		>
			{/* Tri Nguyen: Negative delays stagger the bob so neighboring clouds never move in sync. */}
			{/* Tri Nguyen: aspect-ratio sets the Figma shape, and because the text below is in normal flow a long title makes the cloud taller instead of spilling out. */}
			<article
				className="relative flex motion-safe:animate-cq-bob"
				style={{
					aspectRatio: `${CARD_WIDTH} / ${CARD_HEIGHT}`,
					animationDelay: `${(index % 3) * -2}s`,
				}}
			>
				<div
					aria-hidden
					className="pointer-events-none absolute"
					style={{
						left: toPercent(cloud.x, CARD_WIDTH),
						top: toPercent(cloud.y, CARD_HEIGHT),
						width: toPercent(cloud.width, CARD_WIDTH),
						height: toPercent(cloud.height, CARD_HEIGHT),
					}}
				>
					<Image
						src={cloud.src}
						alt=""
						fill
						sizes="(min-width: 1024px) 32vw, 100vw"
						className="object-fill"
					/>
				</div>

				{/* Tri Nguyen: Text column and colors from Figma: time plum, title ink, place a soft brown; sizes phone then desktop. */}
				<div className="relative flex w-full flex-col justify-center gap-1 break-words py-[7%] pl-[18%] pr-[20%] font-grenze">
					<p className="text-[11.5px] font-semibold text-[#7A3E7C] lg:text-[14px]">
						<time dateTime={event.startTime.toISOString()}>
							{formatTimeRange(
								event.startTime,
								event.endTime,
								timezone,
							)}
						</time>
					</p>
					<h3 className="text-[17px] font-semibold leading-tight text-cq-ink lg:text-[21px]">
						{event.title}
					</h3>
					{event.location && (
						<p className="text-[11px] text-[#8A6A5A] lg:text-[13.5px]">
							{event.location}
						</p>
					)}
				</div>
			</article>
		</Reveal>
	);
}
