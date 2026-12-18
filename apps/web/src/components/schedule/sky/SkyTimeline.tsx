import type { CSSProperties } from "react";
import PageDragon from "@/components/landing/PageDragon";
import type { EventType } from "@/lib/types/events";
import EventCloud from "./EventCloud";
import FinaleTransition from "./FinaleTransition";
import SkyDecorations from "./SkyDecorations";
import { buildSkyLayout } from "./sky-layout";

type SkyTimelineProps = {
	events: EventType[];
	timezone: string;
};

// Tri Nguyen: The hack day's events. Large screens get the absolute positioned zigzag layout. Small screens get a simple stacked list, centered in the page. Both end in the castle finale.
export default function SkyTimeline({ events, timezone }: SkyTimelineProps) {
	const layout = buildSkyLayout(events.length);

	// Tri Nguyen: z-10 paints the timeline over the faded tail of the hero cloud bank, so the first card is never hidden under it. overflow-x-clip trims wide art at the sides.
	return (
		<div className="relative z-10 overflow-x-clip">
			<div
				className="relative mx-auto max-w-[1440px] lg:h-[var(--sky-height)]"
				style={
					{ "--sky-height": `${layout.height}px` } as CSSProperties
				}
			>
				<SkyDecorations sectionHeight={layout.height} />
				{/* Tri Nguyen: Second schedule dragon, reading the day's plan in the right margin beside the first cards. Large screens only, like the other sky art. */}
				<PageDragon
					pose="book"
					from="right"
					sizes="200px"
					className="right-[1%] top-[250px] z-20 hidden aspect-[374/326] w-[200px] lg:block"
				/>

				<ol className="flex flex-col gap-6 px-8 pt-4 lg:block lg:p-0">
					{events.map((event, index) => (
						<li key={event.id}>
							<EventCloud
								event={event}
								index={index}
								top={layout.cardTops[index]}
								timezone={timezone}
							/>
						</li>
					))}
				</ol>
			</div>

			{/* Tri Nguyen: The finale sits outside the 1440px box so its clouds reach both edges of wide screens. */}
			<FinaleTransition />
		</div>
	);
}
