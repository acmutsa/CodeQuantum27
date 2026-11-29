import Reveal from "@/components/schedule/sky/Reveal";
import NightStars, { Constellation } from "@/components/storybook/NightStars";
import NightValley from "@/components/storybook/NightValley";
import { DIRECTORS } from "@/components/storybook/order";
import { CROWN_COPY, ORGANIZER_IDS } from "./content";
import FluidPortrait from "./FluidPortrait";
import { TierHeading } from "./GoldDivider";
import LinkedInCoin from "@/components/storybook/LinkedInCoin";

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
			{/* Tri Nguyen: Night dusk valley behind the whole section (NightValley), with stars and two inked constellations in the top corners.
			It starts from the header lavender at the top (one continuous sky) and melts into parchment at the bottom for the guild cards, and a parchment wash behind the windows and plaques (with the content below) keeps the names readable over the dark hills. */}
			<NightValley
				className="inset-0"
				fades={
					<>
						<div className="absolute inset-x-0 top-0 h-20 bg-[linear-gradient(to_bottom,theme(colors.cq.night)_25%,transparent)] lg:h-[160px]" />
						{/* Tri Nguyen: The last stretch is solid parchment, so the sky melts into the guild cards with no edge. */}
						<div className="absolute inset-x-0 bottom-0 h-[160px] bg-[linear-gradient(to_bottom,transparent,theme(colors.cq.parchment/90%)_65%,theme(colors.cq.parchment)_85%)] lg:h-[260px]" />
					</>
				}
			>
				<NightStars
					count={14}
					seed={7}
					clear={0.6}
					className="inset-x-3 top-[90px] h-[45%] lg:top-[150px]"
				/>
				<Constellation className="left-1 top-2 w-[80px] lg:left-[70px] lg:top-[40px] lg:w-[220px]" />
				<Constellation
					flip
					className="right-1 top-2 w-[80px] lg:right-[70px] lg:top-[40px] lg:w-[220px]"
				/>
			</NightValley>

			<div className="relative pt-3 lg:pt-8">
				{/* Tri Nguyen: Parchment wash behind the windows and plaques so the gold titles, roles and handles read over the dark valley. */}
				<div
					aria-hidden
					className="pointer-events-none absolute inset-x-0 bottom-6 top-16 mx-auto w-[400px] max-w-full rounded-[45%] bg-cq-parchment/85 blur-3xl lg:bottom-10 lg:top-24 lg:w-[880px]"
				/>
				{/* Tri Nguyen: Warm gold glow behind the directors. */}
				<div
					aria-hidden
					className="pointer-events-none absolute left-1/2 top-10 h-[340px] w-[380px] max-w-full -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(247,209,115,0.4),rgba(247,209,115,0))] lg:top-[60px] lg:h-[520px] lg:w-[760px]"
				/>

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
								<p className="mt-4 font-grenze text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B07F22] lg:mt-5 lg:text-sm lg:tracking-[0.16em]">
									{director.title}
								</p>
								<h3 className="font-gotisch text-2xl font-bold text-cq-title lg:text-[34px]">
									{director.name}
								</h3>
								<p className="font-grenze text-[15px] italic text-cq-muted lg:text-lg">
									{director.role}
								</p>
								{director.linkedIn && (
									<LinkedInCoin
										name={director.name}
										handle={director.linkedIn}
										variant="handle"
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
