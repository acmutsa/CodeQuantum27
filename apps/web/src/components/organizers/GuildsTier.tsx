import Reveal from "@/components/schedule/sky/Reveal";
import NightStars from "@/components/storybook/NightStars";
import { GUILDS } from "@/components/storybook/order";
import { GUILDS_COPY, ORGANIZER_IDS } from "./content";
import { TierHeading } from "./GoldDivider";
import GuildCard from "./GuildCard";
import {
	CardLink,
	CrownRoadDesktop,
	CrownRoadMobile,
	GuildFan,
} from "./OrderRoad";

// Tri Nguyen: Tier II · The Guilds. The magic road leaves the directors (drawn from the top of this section, right under the Tier I plaques), passes under the Tier II label, then fans out to four guild cards on desktop.
// On phones the cards stack and a short winding road links each card to the next.
export default function GuildsTier() {
	const titleId = `${ORGANIZER_IDS.guilds}-title`;

	return (
		<section
			id={ORGANIZER_IDS.guilds}
			aria-labelledby={titleId}
			className="relative mt-2.5 scroll-mt-16 lg:scroll-mt-[72px]"
		>
			{/* Tri Nguyen: A soft sprinkle of day stars in the desktop side gutters (outside the 1324px card row). The 28px boxes and 22px star cap keep every star clear of the cards. */}
			<NightStars
				count={5}
				seed={11}
				tone="day"
				maxSize={22}
				className="inset-y-24 left-3 hidden w-[28px] lg:block"
			/>
			<NightStars
				count={5}
				seed={12}
				tone="day"
				maxSize={22}
				className="inset-y-24 right-3 hidden w-[28px] lg:block"
			/>
			{/* Tri Nguyen: The road is drawn first, the label sits on top of it where the two director roads meet (y=153 desktop, y=60 phones). */}
			<div className="relative mx-auto max-w-[360px] lg:max-w-none">
				<div className="lg:hidden">
					<CrownRoadMobile />
				</div>
				<div className="hidden lg:block">
					<CrownRoadDesktop />
				</div>
				<TierHeading
					id={titleId}
					className="absolute left-1/2 top-[60px] -translate-x-1/2 -translate-y-1/2 lg:top-[153px]"
				>
					{GUILDS_COPY.tier}
				</TierHeading>
			</div>

			<div className="mx-auto max-w-[1324px] px-4 lg:px-0">
				<div className="hidden lg:block">
					<GuildFan />
				</div>
				<ul className="mx-auto grid max-w-[400px] grid-cols-1 lg:max-w-none lg:grid-cols-4 lg:gap-x-5">
					{GUILDS.map((guild, index) => (
						<li key={guild.id} className="flex flex-col">
							{index > 0 && (
								<div className="lg:hidden">
									<CardLink flip={index % 2 === 0} />
								</div>
							)}
							<Reveal
								delayMs={(index % 4) * 100}
								className="flex-1"
							>
								<GuildCard guild={guild} />
							</Reveal>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
