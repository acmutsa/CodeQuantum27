import Image from "next/image";
import {
	DRAGON_ART,
	SCENERY_ART,
	SHARED_ART,
} from "@/components/storybook/assets";
import InkText from "@/components/storybook/InkText";
import { CTA_CLOUDS, HERO_COPY } from "./content";
import CtaCloud from "./hero/CtaCloud";

// Tri Nguyen: Figma stacks three copies of the gold cloud bank (two on top of each other, one shifted right) so the puffs look thick and uneven. Values are left offsets in cqw of the 1440 stage.
// Tri Nguyen: The two full width copies are repeated mirrored just left and right of the stage, so the bank keeps its thickness, without a seam, in the gap beside a stage that a short window has shrunk.
const BANK_LAYERS = [
	...[-2.8, 11.8, -2.8].map((left) => ({ left, mirror: false })),
	...[-110.8, -110.8, 105.2, 105.2].map((left) => ({ left, mirror: true })),
];
// Tri Nguyen: How far desktop backdrops reach past each side of the stage. The stage is never narrower than 72% of the window, so 20cqw covers the gap.
const BLEED = 20;

// Tri Nguyen: Mask that fades the bottom of an image to transparent so its edge never shows as a hard line.
const fadeOut = (from: string) => ({
	maskImage: `linear-gradient(to bottom, black ${from}, transparent)`,
	WebkitMaskImage: `linear-gradient(to bottom, black ${from}, transparent)`,
});

// Tri Nguyen: Top of the landing page (Figma "Hero", desktop 182:247, mobile 182:452). Starts right under the sticky StoryNav.
// Castle art with a parchment wash, the title, two dragons, the four CTA clouds, then the gold cloud bank with trees.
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

			{/* Tri Nguyen: Gold cloud bank across the bottom with the tree clusters peeking out behind it. Phones: the art (2880 x 560) at 210% of the screen.
			Desktop: 108% of the stage, cut to its top 210px so the bank is the bottom edge of the first screen, and overlapping the CTA row by 100px. */}
			<div
				aria-hidden
				className="pointer-events-none relative z-10 mt-9 h-[41cqw] lg:-mt-[100px] lg:h-[210px]"
			>
				<div className="absolute bottom-[48%] left-[-3.6%] aspect-[448/541] w-[42%] lg:bottom-[50px] lg:left-[-0.7%] lg:w-[15.5%]">
					<Image
						src={SCENERY_ART.treesLeft}
						alt=""
						fill
						sizes="(min-width: 1024px) 16vw, 42vw"
						className="object-contain object-bottom"
					/>
				</div>
				<div className="absolute bottom-[47%] right-[-5.9%] aspect-[426/422] w-[33.6%] lg:bottom-[77px] lg:right-[-0.8%] lg:w-[13.4%]">
					<Image
						src={SCENERY_ART.treesRight}
						alt=""
						fill
						sizes="(min-width: 1024px) 15vw, 34vw"
						className="object-contain object-bottom"
					/>
				</div>
				{/* Tri Nguyen: One mask over all the layers. Masking each layer on its own made the spots where they overlap fade less, which showed as a box at the bottom. */}
				<div
					className="absolute inset-y-0 hidden lg:block"
					style={{
						...fadeOut("62%"),
						left: `-${BLEED}cqw`,
						right: `-${BLEED}cqw`,
					}}
				>
					{BANK_LAYERS.map(({ left, mirror }, index) => (
						<div
							key={index}
							className={`absolute inset-y-0 w-[108cqw] ${mirror ? "-scale-x-100" : ""}`}
							style={{ left: `${BLEED + left}cqw` }}
						>
							<Image
								src={SHARED_ART.cloudBank}
								alt=""
								fill
								sizes="108vw"
								className="object-cover object-top"
							/>
						</div>
					))}
				</div>
				{/* Tri Nguyen: Phones use a single, larger layer like the mobile frame. */}
				<div
					className="absolute left-[-60%] top-0 aspect-[2880/560] w-[210%] lg:hidden"
					style={fadeOut("62%")}
				>
					<Image
						src={SHARED_ART.cloudBank}
						alt=""
						fill
						sizes="210vw"
						className="object-cover"
					/>
				</div>
			</div>
			<p className="absolute inset-x-0 bottom-[48px] z-20 hidden text-center font-grenze text-lg italic text-cq-muted lg:block">
				{HERO_COPY.scrollHint}
			</p>
		</section>
	);
}
