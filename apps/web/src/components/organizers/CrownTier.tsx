import Reveal from "@/components/schedule/sky/Reveal";
import CloudBank from "@/components/storybook/CloudBank";
import NightStars, { Constellation } from "@/components/storybook/NightStars";
import NightValley, { MOONLIT_TEXT } from "@/components/storybook/NightValley";
import { DIRECTORS } from "@/components/storybook/order";
import LinkedInCoin from "@/components/storybook/LinkedInCoin";
import { cn } from "@/lib/utils/client/cn";
import { CROWN_COPY, ORGANIZER_IDS } from "./content";
import FluidPortrait from "./FluidPortrait";
import { TierHeading } from "./GoldDivider";

// Tri Nguyen: Tier I · The Crown. The two directors as big arched windows in front of the inked night valley (Figma "Ultimate" mockup), each with a plaque (title, name, role, LinkedIn).
// Columns are 320px apart by 60px on desktop (window centers 190px from the middle) and two halves of a 360px row on phones. OrderRoad's crown pieces assume these positions.
// Tri Nguyen: Desktop: the section flows at its natural height on the one page stage. The magic road to the guilds starts right below it (GuildsTier).
export default function CrownTier() {
	return (
		<section
			id={ORGANIZER_IDS.crown}
			aria-labelledby={`${ORGANIZER_IDS.crown}-title`}
			className="relative"
		>
			{/* Tri Nguyen: Night dusk valley behind the whole section (NightValley), with stars and two inked constellations in the top corners. Its sky starts right under the header's inked edge, with no fade, so the mountains stay in full view.
			The valley runs a little past the plaques and ends at a dark cloud bank instead of a fade (below). */}
			<NightValley className="inset-x-0 -bottom-7 top-0 lg:-bottom-[68px]">
				<NightStars
					count={14}
					seed={7}
					clear={0.6}
					className="inset-x-3 top-[90px] h-[45%] lg:top-[150px]"
				/>
				<Constellation className="left-1 top-8 w-[80px] lg:left-[70px] lg:top-[76px] lg:w-[220px]" />
				<Constellation
					flip
					className="right-1 top-8 w-[80px] lg:right-[70px] lg:top-[76px] lg:w-[220px]"
				/>
			</NightValley>
			{/* Tri Nguyen: Dark cloud bands are the transitions, drawn after the valley and before the text so they sit over the art but under every title and plaque.
			Each seam sits at 56% of its band, inside the solid middle: one on the header's inked edge, one a little above the valley's end so its lower puffs stay clear of the Tier II label. That one is shaded dark to light, from the valley into the parchment. */}
			<CloudBank
				night
				className="bottom-auto top-0 -translate-y-[56%] lg:-translate-y-[56%]"
			/>
			<CloudBank
				night
				shade
				className="bottom-auto top-[calc(100%+22px)] -translate-y-[56%] lg:top-[calc(100%+50px)] lg:-translate-y-[56%]"
			/>

			{/* Tri Nguyen: No wash behind the directors. The plaques are moonlit gold (MOONLIT_TEXT) so they read on the valley. The top padding clears the lower puffs of the header cloud band. */}
			<div className="relative pt-11 lg:pt-[112px]">
				<TierHeading id={`${ORGANIZER_IDS.crown}-title`} tone="night">
					{CROWN_COPY.tier}
				</TierHeading>

				<ul className="relative mx-auto mt-10 grid max-w-[360px] grid-cols-2 lg:mt-14 lg:max-w-none lg:grid-cols-[320px_320px] lg:justify-center lg:gap-x-[60px]">
					{DIRECTORS.map((director, index) => (
						<li key={director.id}>
							<Reveal
								delayMs={index * 120}
								className="flex flex-col items-center px-1 text-center"
							>
								<FluidPortrait
									person={director}
									shape="window"
									sizes={{ base: 150, lg: 260 }}
									priority
								/>
								<p
									className={cn(
										"mt-4 font-grenze text-[11px] font-semibold uppercase tracking-[0.14em] lg:mt-5 lg:text-sm lg:tracking-[0.16em]",
										MOONLIT_TEXT,
									)}
								>
									{director.title}
								</p>
								<h3
									className={cn(
										"font-gotisch text-2xl font-bold lg:text-[34px]",
										MOONLIT_TEXT,
									)}
								>
									{director.name}
								</h3>
								<p
									className={cn(
										"font-grenze text-[15px] italic lg:text-lg",
										MOONLIT_TEXT,
									)}
								>
									{director.role}
								</p>
								{director.linkedIn && (
									<LinkedInCoin
										name={director.name}
										handle={director.linkedIn}
										variant="handle"
										night
										className="mt-1 lg:mt-1.5"
									/>
								)}
							</Reveal>
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
