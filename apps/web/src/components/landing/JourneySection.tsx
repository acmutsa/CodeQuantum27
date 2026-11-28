import Image from "next/image";
import type { CSSProperties } from "react";
import Reveal from "@/components/schedule/sky/Reveal";
import { DRAGON_ART, SCENERY_ART } from "@/components/storybook/assets";
import ChapterHeading from "@/components/storybook/ChapterHeading";
import CloudBank from "@/components/storybook/CloudBank";
import { ROUTES, SECTION_IDS } from "@/components/storybook/routes";
import ScrollButton from "@/components/storybook/ScrollButton";
import { JOURNEY_COPY } from "./content";
import JourneyRoad from "./journey/JourneyRoad";
import { STOP_PLACEMENTS } from "./journey/layout";

const HEADING_ID = "journey-title";

// Tri Nguyen: Chapter III (Figma 182:365 desktop, 182:574 mobile). A dusk valley painting, a winding magic road with three numbered stops, and an event cloud at each stop.
// Phones stack the clouds down a straight road. From lg up the clouds alternate sides of the winding road on a 1440 x 540 stage (see journey/layout.ts), so the chapter fits one screen.
export default function JourneySection() {
	return (
		<section
			id={SECTION_IDS.journey}
			aria-labelledby={HEADING_ID}
			className="relative isolate scroll-mt-16 overflow-x-clip bg-cq-parchment pb-[25cqw] pt-[50px] lg:scroll-mt-[72px] lg:overflow-x-visible lg:pb-8 lg:pt-6"
		>
			{/* Tri Nguyen: Dusk valley painting, faded into parchment at the top and bottom like the Figma "Valley fade". On desktop it is 140% of the stage wide so it still fills the window when a short window shrinks the stage. */}
			<div
				aria-hidden
				className="absolute left-1/2 top-[140px] h-[619px] w-[1100px] -translate-x-1/2 opacity-55 lg:top-[40px] lg:h-[760px] lg:w-[140cqw]"
				style={{
					maskImage:
						"linear-gradient(to bottom, transparent, black 28%, black 70%, transparent)",
					WebkitMaskImage:
						"linear-gradient(to bottom, transparent, black 28%, black 70%, transparent)",
				}}
			>
				<Image
					src={SCENERY_ART.duskValley}
					alt=""
					fill
					sizes="140vw"
					className="object-cover"
				/>
			</div>

			<ChapterHeading
				id={HEADING_ID}
				chapter={JOURNEY_COPY.chapter}
				title={JOURNEY_COPY.title}
				subtitle={JOURNEY_COPY.subtitle}
			/>

			<div className="relative z-10 mx-auto mt-5 w-full max-w-[1440px] lg:z-20 lg:mt-2 lg:aspect-[1440/540]">
				<StageDecorations />
				{/* Tri Nguyen: Phone road. A straight cream lane behind the stacked clouds, as in Figma mobile. */}
				<div
					aria-hidden
					className="absolute bottom-12 left-1/2 top-0 w-[18px] -translate-x-1/2 rounded-full border-x-2 border-cq-rope bg-cq-path lg:hidden"
				>
					<span className="absolute inset-y-2 left-1/2 -translate-x-1/2 border-l-[3px] border-dashed border-cq-gold" />
				</div>
				{/* Tri Nguyen: Desktop road. It keeps its own 1440 x 520 shape at the top of the 1440 x 540 stage. */}
				<JourneyRoad className="absolute inset-x-0 top-0 hidden aspect-[1440/520] w-full lg:block" />
				<ol className="relative flex flex-col items-center pt-[18px] lg:static lg:block lg:pt-0">
					{JOURNEY_COPY.stops.map((stop, index) => (
						<JourneyStop
							key={stop.title}
							stop={stop}
							index={index}
						/>
					))}
				</ol>
			</div>

			<div className="relative z-20 mt-14 flex justify-center lg:mt-0">
				<ScrollButton href={ROUTES.schedule} size="lg">
					{JOURNEY_COPY.cta}
				</ScrollButton>
			</div>

			<CloudBank
				withTrees
				className="h-[41cqw] max-h-[303px] translate-y-0 lg:h-[16cqw]"
			/>
		</section>
	);
}

type Stop = (typeof JOURNEY_COPY.stops)[number];

// Tri Nguyen: One event cloud with its roman numeral marker. Phones: marker above the cloud on the road. lg: the cloud is placed on the stage and the marker sits on the road at the cloud's inner edge.
function JourneyStop({ stop, index }: { stop: Stop; index: number }) {
	const placement = STOP_PLACEMENTS[index];

	return (
		<li
			className="relative z-10 -mt-4 first-of-type:mt-0 lg:absolute lg:left-[var(--left)] lg:top-[var(--top)] lg:mt-0 lg:w-[32.64%]"
			style={
				{
					"--left": placement.left,
					"--top": placement.top,
					"--marker-x": placement.markerX,
				} as CSSProperties
			}
		>
			<Reveal
				delayMs={index * 150}
				className="flex flex-col items-center lg:block"
			>
				<span
					aria-hidden
					className="relative z-10 flex size-11 items-center justify-center rounded-full border-[3px] border-cq-gold bg-cq-plum font-gotisch text-lg font-bold text-[#FFF1D8] shadow-[0_4px_8px_rgba(61,35,64,0.25)] lg:absolute lg:left-[var(--marker-x)] lg:top-1/2 lg:aspect-square lg:size-auto lg:w-[11.06%] lg:-translate-x-1/2 lg:-translate-y-1/2 lg:text-[clamp(16px,1.53cqw,22px)]"
				>
					{stop.numeral}
				</span>
				<div className="relative mt-1 aspect-[470/232] w-[87cqw] max-w-[420px] lg:mt-0 lg:w-full lg:max-w-none">
					<div
						aria-hidden
						className="absolute inset-0 motion-safe:animate-cq-bob"
						style={{ animationDelay: `${index * -2}s` }}
					>
						<Image
							src={stop.cloud}
							alt=""
							fill
							sizes="(min-width: 1024px) 33vw, 87vw"
							className="object-contain"
						/>
					</div>
					<div className="relative flex flex-col items-center gap-0.5 px-[20%] pt-[14.5%] text-center lg:gap-1">
						<p className="font-grenze text-[13px] font-semibold uppercase tracking-[0.18em] text-[#B07F22] lg:text-[clamp(11px,1.04cqw,15px)] lg:tracking-[0.2em]">
							{stop.time}
						</p>
						<h3 className="font-gotisch text-[26px] font-bold leading-tight text-cq-title lg:text-[clamp(20px,2.22cqw,32px)]">
							{stop.title}
						</h3>
						<p className="font-grenze text-[15px] font-medium leading-[1.3] text-cq-muted lg:text-[clamp(12px,1.18cqw,17px)]">
							<span className="lg:hidden">{stop.textShort}</span>
							<span className="hidden lg:inline">
								{stop.text}
							</span>
						</p>
					</div>
				</div>
			</Reveal>
		</li>
	);
}

// Tri Nguyen: Floating art around the road. Only the plum dragon shows on phones (top right, as in Figma mobile).
function StageDecorations() {
	return (
		<div aria-hidden className="pointer-events-none">
			<div className="absolute left-[4.17%] top-[-16.67%] hidden aspect-[236/112] w-[16.39%] opacity-60 motion-safe:animate-cq-drift lg:block">
				<Image
					src={SCENERY_ART.driftCloudA}
					alt=""
					fill
					sizes="17vw"
					className="object-contain"
				/>
			</div>
			<div className="absolute left-[80.56%] top-[2%] hidden aspect-[206/96] w-[14.31%] opacity-60 [animation-delay:-9s] motion-safe:animate-cq-drift lg:block">
				<Image
					src={SCENERY_ART.driftCloudB}
					alt=""
					fill
					sizes="15vw"
					className="object-contain"
				/>
			</div>
			<div className="absolute right-[10px] top-[-14px] z-10 aspect-[240/143] w-[110px] motion-safe:animate-cq-float lg:left-[64.58%] lg:right-auto lg:top-0 lg:w-[16.67%]">
				<Image
					src={DRAGON_ART.plum}
					alt=""
					fill
					sizes="(min-width: 1024px) 17vw, 110px"
					className="object-contain"
				/>
			</div>
			<div className="absolute left-[73.61%] top-[77.8%] hidden aspect-[150/81] w-[10.42%] opacity-80 motion-safe:animate-cq-float-slow lg:block">
				<Image
					src={DRAGON_ART.gold}
					alt=""
					fill
					sizes="11vw"
					className="object-contain"
				/>
			</div>
		</div>
	);
}
