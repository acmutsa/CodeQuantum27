import Image from "next/image";
import {
	DRAGON_ART,
	HERO_TITLE_ART,
	SHARED_ART,
} from "@/components/storybook/assets";
import TreeLine, { type Tree } from "@/components/storybook/TreeLine";
import { CTA_CLOUDS, HERO_COPY } from "./content";
import Countdown from "./hero/Countdown";
import CtaCloud from "./hero/CtaCloud";

// Tri Nguyen: Tree line along the bottom of the hero, a mix of all six clusters so no two neighbors match. Thick and tall at the sides; the middle uses low hedges and small trees so the CTA clouds stay clear.
const HERO_TREES: readonly Tree[] = [
	{ art: "firs", x: -10, w: 10, y: 26, back: true },
	{ art: "right", x: -14, w: 12, y: 18, flip: true, back: true },
	{ art: "oak", x: 2, w: 9, y: 30, back: true },
	{ art: "left", x: 6, w: 10, y: 22, back: true },
	{ art: "birches", x: 18, w: 8, y: 20, back: true },
	{ art: "right", x: 27, w: 6, y: 10, back: true },
	{ art: "firs", x: 31, w: 5, y: 14, back: true },
	{ art: "left", x: 36, w: 5, y: 6, flip: true, back: true },
	{ art: "hedge", x: 40, w: 9, y: 4, back: true },
	{ art: "hedge", x: 51, w: 9, y: 4, flip: true, back: true },
	{ art: "right", x: 59, w: 5, y: 6, flip: true, back: true },
	{ art: "firs", x: 64, w: 5, y: 14, flip: true, back: true },
	{ art: "left", x: 68, w: 6, y: 10, back: true },
	{ art: "birches", x: 74, w: 8, y: 20, flip: true, back: true },
	{ art: "left", x: 84, w: 10, y: 22, flip: true, back: true },
	{ art: "oak", x: 89, w: 9, y: 30, flip: true, back: true },
	{ art: "right", x: 102, w: 12, y: 18, back: true },
	{ art: "firs", x: 100, w: 10, y: 26, flip: true, back: true },
	{ art: "left", x: -24, w: 14 },
	{ art: "firs", x: -16, w: 11, y: 2 },
	{ art: "left", x: -6, w: 15 },
	{ art: "right", x: 7, w: 12, flip: true },
	{ art: "hedge", x: 12, w: 12 },
	{ art: "left", x: 16, w: 9, y: 4, flip: true },
	{ art: "oak", x: 22, w: 7, y: 2 },
	{ art: "hedge", x: 30, w: 10 },
	{ art: "hedge", x: 60, w: 10, flip: true },
	{ art: "oak", x: 71, w: 7, y: 2, flip: true },
	{ art: "left", x: 75, w: 9, y: 4 },
	{ art: "hedge", x: 77, w: 12, flip: true },
	{ art: "right", x: 81, w: 12 },
	{ art: "left", x: 91, w: 15, flip: true },
	{ art: "firs", x: 98, w: 11, y: 2, flip: true },
	{ art: "right", x: 110, w: 14, flip: true },
];

// Tri Nguyen: Mask that fades the bottom of an image to transparent so its edge never shows as a hard line.
const fadeOut = (from: string) => ({
	maskImage: `linear-gradient(to bottom, black ${from}, transparent)`,
	WebkitMaskImage: `linear-gradient(to bottom, black ${from}, transparent)`,
});

// Tri Nguyen: Top of the landing page (Figma "Hero", desktop 182:247, mobile 182:452). Starts right under StoryNav, which scrolls away with the page.
// Castle art with a parchment wash, the title, two dragons, the four CTA clouds, then a line of trees.
// Keep every z-index at z-30 or below so the nav (z-40) and the MLH badge (z-50) stay on top.
export default function HeroSection() {
	return (
		<section
			aria-labelledby="hero-title"
			className="relative overflow-x-clip lg:overflow-x-visible"
		>
			{/* Tri Nguyen: Figma draws the castle from the very top of the frame, under the nav, so it is pulled up by the nav height and clipped. Phones keep it 1040px wide and centered like Figma.
			The art itself fades out at the bottom (mask), so it melts into the parchment on any screen width instead of ending in a hard line. On desktop its sides fade too, so a stage narrower than the window shows no hard edge. */}
			<div
				aria-hidden
				className="absolute left-1/2 top-[-60px] h-[460px] w-[max(100%,1040px)] -translate-x-1/2 overflow-hidden lg:top-[-72px] lg:h-[640px] lg:w-full"
				style={fadeOut("55%")}
			>
				<Image
					src={SHARED_ART.castle}
					alt=""
					fill
					priority
					sizes="(min-width: 1024px) 100vw, 1040px"
					className="object-cover"
				/>
				<div className="absolute inset-0 bg-cq-parchment/25 lg:bg-[linear-gradient(to_right,theme(colors.cq.parchment),transparent_6%,transparent_94%,theme(colors.cq.parchment))]" />
			</div>
			{/* Tri Nguyen: Soft glow behind the title, same radial fade as Figma. */}
			<div
				aria-hidden
				className="absolute left-1/2 top-[40px] h-[260px] w-full -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(246,236,214,0.85),rgba(246,236,214,0))] lg:top-[27px] lg:h-[340px] lg:w-[920px]"
			/>

			{/* Tri Nguyen: Hero dragon on the left (desktop) or right (phone), and the small gold dragon far away on the other side. */}
			<div
				aria-hidden
				className="absolute right-[-3%] top-[296px] aspect-[800/503] w-[64%] max-w-[340px] motion-safe:animate-cq-float lg:left-[1.4%] lg:right-auto lg:top-[201px] lg:w-[27%] lg:max-w-none"
			>
				<Image
					src={DRAGON_ART.hero}
					alt=""
					fill
					priority
					sizes="(min-width: 1024px) 27vw, 340px"
					className="object-contain"
				/>
			</div>
			<div
				aria-hidden
				className="absolute left-[4.6%] top-[320px] aspect-[748/404] w-[28%] max-w-[150px] opacity-[0.85] motion-safe:animate-cq-float-slow lg:left-[77%] lg:top-[207px] lg:w-[13.2%] lg:max-w-none"
			>
				<Image
					src={DRAGON_ART.gold}
					alt=""
					fill
					sizes="(min-width: 1024px) 14vw, 150px"
					className="object-contain"
				/>
			</div>

			{/* Tri Nguyen: On phones the top padding also covers the space the old "ACM UTSA Presents" line used. Desktop spacing is tighter than Figma so the whole hero fits one screen (about 830px on the 1440 stage). */}
			<div className="relative z-10 flex flex-col items-center px-4 pt-[103px] text-center lg:pt-[60px]">
				{/* Tri Nguyen: Lettered title art (HERO_TITLE_ART). Its width is in em, so the h1's font sizes still set how big it is. It inks in on load with the same blur-and-rise as InkText. */}
				<h1
					id="hero-title"
					className="font-gotisch text-[60px] font-bold leading-none text-cq-title sm:text-[96px] lg:text-[clamp(120px,11.7cqw,168px)]"
				>
					<Image
						src={HERO_TITLE_ART.src}
						alt={HERO_COPY.title}
						width={HERO_TITLE_ART.width}
						height={HERO_TITLE_ART.height}
						priority
						unoptimized
						className="mx-auto h-auto w-[4.7em] max-w-full motion-safe:animate-cq-ink"
					/>
				</h1>
				<div
					className="mt-8 motion-safe:animate-cq-rise-quick lg:mt-7"
					style={{ animationDelay: "400ms" }}
				>
					<Countdown />
				</div>
			</div>

			{/* Tri Nguyen: The four CTA clouds. Phones: Apply, then Mentor and Judges side by side, then Volunteer. Desktop: Apply, then a row of three that arcs (Judges sits 24px lower) and tucks 80px under Apply. */}
			<div className="relative z-20 mt-[152px] flex flex-col items-center px-3 lg:mt-6 lg:px-0">
				<CtaCloud
					cloud={CTA_CLOUDS.apply}
					width={960}
					height={517}
					sizes="(min-width: 1024px) 460px, 340px"
					bobDelayMs={0}
					priority
					className="w-[min(77cqw,340px)] lg:w-[clamp(380px,32cqw,460px)]"
				/>
				<div className="flex w-full flex-wrap justify-center gap-x-[3%] lg:-mt-[80px] lg:w-auto lg:flex-nowrap lg:gap-x-[2.8cqw]">
					<CtaCloud
						cloud={CTA_CLOUDS.mentor}
						width={720}
						height={388}
						sizes="(min-width: 1024px) 300px, 220px"
						bobDelayMs={1500}
						className="w-[min(46%,220px)] lg:w-[clamp(240px,20.8cqw,300px)]"
					/>
					<CtaCloud
						cloud={CTA_CLOUDS.judge}
						width={720}
						height={387}
						sizes="(min-width: 1024px) 300px, 220px"
						bobDelayMs={3000}
						className="w-[min(46%,220px)] lg:mt-6 lg:w-[clamp(240px,20.8cqw,300px)]"
					/>
					<CtaCloud
						cloud={CTA_CLOUDS.volunteer}
						width={720}
						height={390}
						sizes="(min-width: 1024px) 300px, 220px"
						bobDelayMs={4500}
						className="mt-1.5 w-[min(46%,220px)] lg:mt-0 lg:w-[clamp(240px,20.8cqw,300px)]"
					/>
				</div>
			</div>

			{/* Tri Nguyen: Tree line as the bottom edge of the first screen. Phones: below the CTA clouds. Desktop: 250px tall, tucked 140px behind the CTA row. */}
			<div className="pointer-events-none relative z-10 -mt-6 h-[52cqw] lg:-mt-[140px] lg:h-[250px]">
				<TreeLine trees={HERO_TREES} />
			</div>
		</section>
	);
}
