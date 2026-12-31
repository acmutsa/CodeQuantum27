import Image from "next/image";
import { HERO_DUSK, HERO_TITLE_ART } from "@/components/storybook/assets";
import PageDragon from "./PageDragon";
import { CTA_CLOUDS, HERO_COPY } from "./content";
import Countdown from "./hero/Countdown";
import CtaCloud from "./hero/CtaCloud";

// Tri Nguyen: Top of the landing page on the Dusk v2 design (Figma "Hero", desktop 481:30, mobile 486:15). Starts right under StoryNav, which scrolls away with the page.
// The flat dusk sky with the castle (HERO_DUSK.backdrop), the cream title, the countdown cards, the flying dragon, the four CTA clouds, then the dusk hill along the bottom edge.
// Keep every z-index at z-30 or below so the nav (z-40) and the MLH badge hanging from it stay on top.

export default function HeroSection() {
	return (
		<section
			aria-labelledby="hero-title"
			className="relative overflow-x-clip bg-cq-dusk-1 pb-[60px] lg:overflow-x-visible lg:bg-[#9291B0] lg:pb-[116px]"
		>
			{/* On desktop the sky below sits 21px under the section top (pulled up 35px, then sunk 56px by .cq-sink), so the section color shows in a band under the nav. lg:bg-[#9291B0] is the flat sky color along the top edge of the backdrop art, so that band blends into the sky. Change it if the backdrop art changes. */}
			{/* Tri Nguyen: The sky starts at the very top of the frame, under the nav, so it is pulled up by the nav height. On desktop it is widened by the stage gutter (--cq-gutter, set by Screen) on both sides so it reaches the window edges; object-right keeps the castle in view like Figma (backdrop at left -161 of the 1440 stage). Phones show the part of the art around the castle (Figma 486:16). Sky and hill both sit 56px lower on desktop (.cq-sink in globals.css), so the snapped screen ends on the hill. */}
			<div
				aria-hidden
				className="cq-sink absolute left-0 top-[-64px] h-[790px] w-full overflow-hidden lg:left-[calc(var(--cq-gutter)*-1)] lg:top-[-35px] lg:h-[900px] lg:w-[calc(100%+var(--cq-gutter)*2)]"
			>
				<Image
					src={HERO_DUSK.backdrop}
					alt=""
					fill
					priority
					unoptimized
					className="object-cover object-[66%_0] lg:object-right-top"
				/>
			</div>
			{/* Tri Nguyen: The cloud behind the flying dragon (hero/HeroCloudscape.tsx) is turned off for now. To bring it back, import HeroCloudscape and render <HeroCloudscape /> here. */}
			{/* Tri Nguyen: Dusk hill edge and crest line along the bottom: Figma 481:32 and 481:33 on desktop (126px tall), 486:97 and 486:98 on phones (37px tall). Each is one SVG that stretches to the stage width. Like every section's bottom ridge it hangs 1px past the section, so its soft bottom edge hides under the next screen and the seam stays solid. */}
			<div
				aria-hidden
				className="cq-sink absolute -bottom-px left-0 h-[37px] w-full lg:left-[calc(var(--cq-gutter)*-1)] lg:h-[126px] lg:w-[calc(100%+var(--cq-gutter)*2)]"
			>
				<Image
					src={HERO_DUSK.hillMobile}
					alt=""
					fill
					unoptimized
					className="object-fill lg:hidden"
				/>
				<Image
					src={HERO_DUSK.hill}
					alt=""
					fill
					unoptimized
					className="hidden object-fill lg:block"
				/>
			</div>

			{/* Tri Nguyen: Hero dragon in its flying pose (one still image, no wing frames), at the Figma spot (481:117 desktop, 486:92 phone). On desktop it rises from the castle on load and ends up left of the title. On phones it sits right of the countdown and the same offset brings it in from the right edge. */}
			<PageDragon
				pose="fly"
				from="castle"
				flip
				sizes="(min-width: 1024px) 262px, 150px"
				className="right-[2px] top-[204px] aspect-[480/440] w-[150px] lg:left-[57px] lg:right-auto lg:top-[35px] lg:w-[262px]"
			/>

			<div className="relative z-10 flex flex-col items-center px-4 pt-10 text-center lg:pt-14">
				{/* Tri Nguyen: Cream lettered title art (HERO_TITLE_ART, Figma 481:98 / 486:77). It inks in on load with the same blur-and-rise as InkText. On phones it starts at x30 like Figma and is 292px wide, narrowed on screens under about 400px so it always ends 6px before the MLH badge (72px wide, hung 16px in from the right: 30 + 74 + 6 = 110), half the stage on desktop (720 at 1440). */}
				<h1 id="hero-title" className="ml-3.5 self-start lg:ml-0 lg:self-center">
					<Image
						src={HERO_TITLE_ART.src}
						alt={HERO_COPY.title}
						width={HERO_TITLE_ART.width}
						height={HERO_TITLE_ART.height}
						priority
						unoptimized
						className="mx-auto h-auto w-[min(292px,calc(100vw-110px))] motion-safe:animate-cq-ink lg:w-[min(50cqw,720px)]"
					/>
				</h1>
				<div
					className="mt-[15px] w-full max-w-[320px] motion-safe:animate-cq-rise-quick lg:mt-[22px] lg:max-w-[520px]"
					style={{ animationDelay: "400ms" }}
				>
					<Countdown />
				</div>
			</div>

			{/* Tri Nguyen: The four CTA clouds, laid out like Figma. Phones: Apply, then Mentor and Judges side by side (Judges 14px lower), then Volunteer centered. Desktop: Apply, then a row of three that overlaps a little and tucks 56px under Apply. */}
			<div className="relative z-20 mt-[101px] flex flex-col items-center px-3 lg:mt-6 lg:px-0">
				<CtaCloud
					cloud={CTA_CLOUDS.apply}
					width={960}
					height={517}
					sizes="(min-width: 1024px) 460px, 280px"
					bobDelayMs={0}
					priority
					className="w-[min(72%,280px)] lg:w-[clamp(380px,32cqw,460px)]"
				/>
				<div className="-mt-[9px] flex w-full flex-wrap justify-center gap-x-[10px] lg:-mt-[56px] lg:w-auto lg:flex-nowrap lg:gap-x-0">
					<CtaCloud
						cloud={CTA_CLOUDS.mentor}
						width={720}
						height={388}
						sizes="(min-width: 1024px) 300px, 176px"
						bobDelayMs={1500}
						className="w-[min(45%,176px)] lg:-mx-[1.15cqw] lg:w-[clamp(240px,20.8cqw,300px)]"
					/>
					<CtaCloud
						cloud={CTA_CLOUDS.judge}
						width={720}
						height={387}
						sizes="(min-width: 1024px) 300px, 176px"
						bobDelayMs={3000}
						className="mt-3.5 w-[min(45%,176px)] lg:-mx-[1.15cqw] lg:mt-0 lg:w-[clamp(240px,20.8cqw,300px)]"
					/>
					<CtaCloud
						cloud={CTA_CLOUDS.volunteer}
						width={720}
						height={390}
						sizes="(min-width: 1024px) 300px, 176px"
						bobDelayMs={4500}
						className="w-[min(45%,176px)] lg:-mx-[1.15cqw] lg:mt-0 lg:w-[clamp(240px,20.8cqw,300px)]"
					/>
				</div>
			</div>
		</section>
	);
}
