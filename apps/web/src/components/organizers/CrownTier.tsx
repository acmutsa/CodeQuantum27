import Image from "next/image";
import Reveal from "@/components/schedule/sky/Reveal";
import { SCENERY_ART } from "@/components/storybook/assets";
import { DIRECTORS } from "@/components/storybook/order";
import { CROWN_COPY, ORGANIZER_IDS } from "./content";
import FluidPortrait from "./FluidPortrait";
import { TierHeading } from "./GoldDivider";
import { CrownRoadStart } from "./OrderRoad";
import LinkedInCoin from "@/components/storybook/LinkedInCoin";

// Tri Nguyen: Tier I · The Crown. The two directors as big arched windows in front of a painted dusk sky, each with a plaque (title, name, role, LinkedIn).
// Columns are 320px apart by 60px on desktop (window centers 190px from the middle) and two halves of a 360px row on phones. OrderRoad's crown pieces assume these positions.
// Tri Nguyen: Desktop: this is its own snap screen, so everything fades out over the last 80px, with the road starts leading on to Tier II.
// The sky sits outside that mask (a mask clips whatever reaches past the box), so it can reach 20cqw past the stage and fades to parchment on its own.
const SKY_SIZES = "(min-width: 1024px) 100vw, 960px";
const SKY_IMAGE = "object-cover object-[50%_30%] opacity-90";

export default function CrownTier() {
	return (
		<section
			id={ORGANIZER_IDS.crown}
			aria-labelledby={`${ORGANIZER_IDS.crown}-title`}
			className="relative scroll-mt-16 lg:flex lg:min-h-[var(--cq-screen-h)] lg:scroll-mt-[72px] lg:flex-col lg:justify-center"
		>
			{/* Tri Nguyen: On desktop the section fills its whole screen (--cq-screen-h from Screen) so the sky reaches the screen edges, with no plain parchment strip and hard line above or below it. */}
			{/* Tri Nguyen: Painted dusk sky (Figma "Starlit Order") behind the whole section, at 90%.
			Desktop: the sky is stage wide so the moon and the castle hills both show, and mirrored copies fill the 20cqw past each side, which only shows when a short window shrinks the stage. Mirroring keeps the seams invisible.
			It melts into parchment at the top (out of the header screen) and the bottom, and a light parchment wash behind the windows and plaques keeps the names readable over the dark hills. */}
			<div
				aria-hidden
				className="pointer-events-none absolute inset-0 overflow-hidden lg:inset-x-[-20cqw]"
			>
				<div className="absolute inset-y-0 left-0 w-full lg:left-[20cqw] lg:w-[100cqw]">
					<Image
						src={SCENERY_ART.starlitDusk}
						alt=""
						fill
						sizes={SKY_SIZES}
						className={SKY_IMAGE}
					/>
				</div>
				<div className="absolute inset-y-0 left-[-80cqw] hidden w-[100cqw] -scale-x-100 lg:block">
					<Image
						src={SCENERY_ART.starlitDusk}
						alt=""
						fill
						sizes={SKY_SIZES}
						className={SKY_IMAGE}
					/>
				</div>
				<div className="absolute inset-y-0 left-[120cqw] hidden w-[100cqw] -scale-x-100 lg:block">
					<Image
						src={SCENERY_ART.starlitDusk}
						alt=""
						fill
						sizes={SKY_SIZES}
						className={SKY_IMAGE}
					/>
				</div>
				<div className="absolute left-1/2 top-12 h-[calc(100%-48px)] w-[460px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(246,236,214,0.8),rgba(246,236,214,0.55)_60%,rgba(246,236,214,0))] lg:top-[110px] lg:h-[680px] lg:w-[1040px]" />
				<div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-cq-parchment to-cq-parchment/0 lg:h-[90px]" />
				<div className="absolute inset-x-0 bottom-0 h-[120px] bg-gradient-to-b from-cq-parchment/0 to-cq-parchment lg:h-[150px]" />
			</div>

			<div className="relative pt-3 lg:pt-8 lg:[mask-image:linear-gradient(to_top,transparent,black_80px)]">
				{/* Tri Nguyen: Warm gold glow behind the directors. */}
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
			</div>
		</section>
	);
}
