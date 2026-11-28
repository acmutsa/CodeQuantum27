import Image from "next/image";
import Reveal from "@/components/schedule/sky/Reveal";
import { SCENERY_ART } from "@/components/storybook/assets";
import { DIRECTORS } from "@/components/storybook/order";
import { CROWN_COPY, ORGANIZER_IDS } from "./content";
import FluidPortrait from "./FluidPortrait";
import { TierHeading } from "./GoldDivider";
import { CrownRoadStart } from "./OrderRoad";
import LinkedInCoin from "@/components/storybook/LinkedInCoin";

// Tri Nguyen: Tier I · The Crown. The two directors as big arched windows in front of a faded cathedral, each with a plaque (title, name, role, LinkedIn).
// Columns are 320px apart by 60px on desktop (window centers 190px from the middle) and two halves of a 360px row on phones. OrderRoad's crown pieces assume these positions.
// Tri Nguyen: Desktop: this is its own snap screen, so the cathedral is cut at the bottom and everything fades out over the last 80px, with the road starts leading on to Tier II.
export default function CrownTier() {
	return (
		<section
			id={ORGANIZER_IDS.crown}
			aria-labelledby={`${ORGANIZER_IDS.crown}-title`}
			className="relative scroll-mt-16 pt-3 lg:scroll-mt-[72px] lg:pt-8 lg:[mask-image:linear-gradient(to_top,transparent,black_80px)]"
		>
			{/* Tri Nguyen: Faded cathedral (16%) behind the directors on desktop, and a warm gold glow behind the directors. */}
			<div
				aria-hidden
				className="pointer-events-none absolute left-1/2 top-0 hidden h-[1050px] w-[760px] -translate-x-1/2 opacity-[0.16] lg:block"
			>
				<Image
					src={SCENERY_ART.cathedral}
					alt=""
					fill
					sizes="760px"
					className="object-contain"
				/>
			</div>
			<div
				aria-hidden
				className="pointer-events-none absolute left-1/2 top-10 h-[340px] w-[380px] max-w-full -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(247,209,115,0.4),rgba(247,209,115,0))] lg:top-[60px] lg:h-[520px] lg:w-[760px]"
			/>

			<TierHeading id={`${ORGANIZER_IDS.crown}-title`}>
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
			<div className="mt-2.5 hidden lg:block">
				<CrownRoadStart />
			</div>
		</section>
	);
}
