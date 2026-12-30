import c from "config";
import { getAllEvents } from "db/functions";
import { SCHEDULE_COPY } from "./content";
import DayHeader from "./DayHeader";
import { grenze, grenzeGotisch, metamorphous } from "./fonts";
import ScheduleHero from "./ScheduleHero";
import StoryFooter from "@/components/storybook/StoryFooter";
import StoryNav from "@/components/storybook/StoryNav";
import { ROUTES } from "@/components/storybook/routes";
import { buildHackDay } from "./schedule-data";
import SkyTimeline from "./SkyTimeline";

const HACK_DAY_HEADING_ID = "schedule-hack-day";

// Tri Nguyen: Server entry for the sky schedule. Reads events on the server, so hidden events never reach the browser.
// Tri Nguyen: Rendered by apps/web/src/app/schedule/page.tsx. The storybook nav and the landing page "View the full schedule" button link here.
export default async function SkySchedulePage() {
	const timezone = c.hackathonTimezone;
	// Events are only read once the schedule is published.
	const hackDay = SCHEDULE_COPY.published
		? buildHackDay(await getAllEvents(), timezone)
		: null;

	return (
		<div
			className={`${grenze.variable} ${grenzeGotisch.variable} ${metamorphous.variable} w-full overflow-x-clip bg-cq-dusk-2 font-grenze text-cq-cream motion-safe:animate-cq-page-in`}
		>
			{/* Tri Nguyen: Same dusk storybook nav as the landing page, so visitors can move between them. */}
			<StoryNav current={ROUTES.schedule} mlhBadge dusk />

			<main>
				<ScheduleHero
					title={SCHEDULE_COPY.title}
					headingId="schedule-title"
				/>

				{!SCHEDULE_COPY.published ? (
					// Schedule not confirmed yet: the same timeline with no event clouds, and the "still being written" line in their place.
					<section aria-labelledby={HACK_DAY_HEADING_ID}>
						<SkyTimeline events={[]} timezone={timezone}>
							<DayHeader
								headingId={HACK_DAY_HEADING_ID}
								title={SCHEDULE_COPY.dayTitle}
								label={SCHEDULE_COPY.dayLabel}
							/>
							<p className="relative z-20 px-6 pb-24 pt-16 text-center text-lg text-cq-cream/80 lg:pb-40 lg:pt-24 lg:text-[22px]">
								{SCHEDULE_COPY.emptyState}
							</p>
						</SkyTimeline>
					</section>
				) : hackDay ? (
					<section aria-labelledby={HACK_DAY_HEADING_ID}>
						<SkyTimeline
							events={hackDay.events}
							timezone={timezone}
						>
							<DayHeader
								headingId={HACK_DAY_HEADING_ID}
								title={SCHEDULE_COPY.dayTitle}
								label={SCHEDULE_COPY.dayLabel}
							/>
						</SkyTimeline>
					</section>
				) : (
					<p className="relative z-20 px-6 pb-24 pt-28 text-center text-lg text-cq-cream/80">
						{SCHEDULE_COPY.emptyState}
					</p>
				)}
			</main>

			{/* Tri Nguyen: The landing page's dusk footer (Figma "Footer (plain)", 483:167 desktop, 487:162 phones). The page already ends on the ground scene and the ridge into it. */}
			<StoryFooter />
		</div>
	);
}
