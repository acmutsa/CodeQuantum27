import type { CSSProperties, ReactNode } from "react";
import PageDragon from "@/components/landing/PageDragon";
import type { EventType } from "@/lib/types/events";
import EventCloud from "./EventCloud";
import FinaleTransition from "./FinaleTransition";
import SkyDecorations from "./SkyDecorations";
import { buildSkyLayout } from "./sky-layout";

type SkyTimelineProps = {
	events: EventType[];
	timezone: string;
	// Tri Nguyen: The day header (DayHeader), drawn at the top of the 1440 box so the art below shares its coordinates.
	children: ReactNode;
};

// Tri Nguyen: The hack day's events (Figma "Hack Day timeline", desktop 483:117, phones 487:107). Desktop zigzags the clouds in a 1440 box, phones stack them. Both end on the meadow and ground finale.
export default function SkyTimeline({
	events,
	timezone,
	children,
}: SkyTimelineProps) {
	const layout = buildSkyLayout(events.length);

	return (
		<div className="relative overflow-x-clip">
			<div className="relative mx-auto max-w-[1440px]">
				<SkyDecorations />
				{/* Tri Nguyen: Second dragon, banking in the top right margin (Figma "dragon · bank" 494:33, 240 x 137 at 1120, 120). Mirrored so it flies into the page. Desktop only, like Figma. */}
				<PageDragon
					pose="fly"
					from="right"
					flip
					sizes="240px"
					className="right-[5.56%] top-[120px] z-20 hidden aspect-[240/137] w-[16.67%] lg:block"
				/>
				{children}

				{/* Tri Nguyen: Phones: one column, 17.4% / 6.4% side padding puts the cloud art where Figma has it (x 36 to 354 of 390). */}
				<ol
					className="flex flex-col gap-5 pb-8 pl-[17.4%] pr-[6.4%] pt-12 lg:relative lg:block lg:h-[var(--sky-height)] lg:p-0"
					style={
						{
							"--sky-height": `${layout.height}px`,
						} as CSSProperties
					}
				>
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

			<FinaleTransition />
		</div>
	);
}
