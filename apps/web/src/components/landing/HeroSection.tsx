import Image from "next/image";
import { DRAGON_ART, SHARED_ART } from "@/components/storybook/assets";
import InkText from "@/components/storybook/InkText";
import TreeLine, { type Tree } from "@/components/storybook/TreeLine";
import { CTA_CLOUDS, HERO_COPY } from "./content";
import CtaCloud from "./hero/CtaCloud";

// Tri Nguyen: Tree line along the bottom of the hero. Thick at the sides, a few small trees in the middle so the CTA clouds and the scroll hint stay clear.
const HERO_TREES: readonly Tree[] = [
	{ art: "right", x: -14, w: 12, y: 18, flip: true, back: true },
	{ art: "left", x: 6, w: 10, y: 22, back: true },
	{ art: "right", x: 27, w: 6, y: 10, back: true },
	{ art: "left", x: 36, w: 5, y: 6, flip: true, back: true },
	{ art: "right", x: 59, w: 5, y: 6, flip: true, back: true },
	{ art: "left", x: 68, w: 6, y: 10, back: true },
	{ art: "left", x: 84, w: 10, y: 22, flip: true, back: true },
	{ art: "right", x: 102, w: 12, y: 18, back: true },
	{ art: "left", x: -24, w: 14 },
	{ art: "left", x: -6, w: 15 },
	{ art: "right", x: 7, w: 12, flip: true },
	{ art: "left", x: 16, w: 9, y: 4, flip: true },
	{ art: "left", x: 75, w: 9, y: 4 },
	{ art: "right", x: 81, w: 12 },
	{ art: "left", x: 91, w: 15, flip: true },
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
				{/* Tri Nguyen: The title inks in letter by letter on load (about 0.7s), and the tagline and date fade up while the last letters land. */}
				<h1
					id="hero-title"
					className="font-gotisch text-[60px] font-bold leading-none text-cq-title sm:text-[96px] lg:text-[clamp(120px,11.7cqw,168px)]"
				>
					<InkText text={HERO_COPY.title} play="load" />
				</h1>
				<p
					className="mt-3 max-w-[320px] font-grenze text-[19px] font-medium leading-[1.35] text-cq-ink motion-safe:animate-cq-rise-quick sm:max-w-none lg:mt-[18px] lg:text-[26px]"
					style={{ animationDelay: "400ms" }}
				>
					{HERO_COPY.tagline}
				</p>
				<p
					className="mt-[29px] flex items-center gap-2.5 whitespace-nowrap font-grenze text-lg font-bold text-cq-title motion-safe:animate-cq-rise-quick lg:mt-[22px] lg:gap-3.5 lg:text-2xl"
					style={{ animationDelay: "480ms" }}
				>
					<span className="lg:hidden">{HERO_COPY.dateShort}</span>
					<span className="hidden lg:inline">{HERO_COPY.date}</span>
					<span
						aria-hidden
						className="text-sm font-semibold text-cq-gold lg:text-lg"
					>
						✦
					</span>
					<span>{HERO_COPY.place}</span>
				</p>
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
			<p className="absolute inset-x-0 bottom-[48px] z-20 hidden text-center font-grenze text-lg italic text-cq-muted lg:block">
				{HERO_COPY.scrollHint}
			</p>
		</section>
	);
}
