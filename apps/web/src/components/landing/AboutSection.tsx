import Image from "next/image";
import Reveal from "@/components/schedule/sky/Reveal";
import { SCROLL_ART } from "@/components/storybook/assets";
import ChapterHeading from "@/components/storybook/ChapterHeading";
import { SECTION_IDS } from "@/components/storybook/routes";
import { ABOUT_COPY } from "./content";
import PageDragon from "./PageDragon";

// Tri Nguyen: Chapter I on the dusk sky (Figma "About · A Quest Awaits" Dusk v2, desktop 481:118, mobile 486:99).
// One scroll serves both layouts: phones get a vertical scroll (rolls on top and bottom, one column), desktop unrolls it sideways (rolls left and right, tale | line | perks).
// The section is 896px tall on desktop and ends 277px under the scroll on phones, so the meadow and the ridge sit where Figma puts them.
export default function AboutSection() {
	return (
		<section
			id={SECTION_IDS.about}
			aria-labelledby="about-title"
			className="relative overflow-x-clip bg-cq-dusk-2 pb-[277px] pt-10 lg:min-h-[896px] lg:overflow-x-visible lg:pb-0 lg:pt-[66px]"
		>
			<Meadow />

			<ChapterHeading id="about-title" title={ABOUT_COPY.title} dusk />

			<Reveal
				animation="cq-rolling"
				className="group/scroll relative mx-auto mt-2 flex w-[calc(100%-20px)] max-w-[480px] flex-col lg:z-20 lg:mt-[7px] lg:w-[1140px] lg:max-w-none lg:flex-row"
			>
				<ScrollPiece
					src={SCROLL_ART.wideRollLeft}
					className="relative hidden w-[124px] shrink-0 [--cq-roll-x:calc(50%_-_124px)] lg:block"
					sizes="124px"
				/>

				{/* Tri Nguyen: The inner box is what the parchment reveal clips, so the rolls are not cut off. The parchment tucks under the rolls: 3px under the top and bottom rolls on phones, 6px under the side rolls on desktop (the art overlaps by that much).
				    On phones the top and bottom rolls sit inside it (absolute, just outside its edges) so they can slide out from its middle in %, and its margins leave room for them: 20.27% and 20% of the scroll width are the rolls' heights (740:150 and 740:148 art). */}
				<div className="relative mb-[calc(20%_-_3px)] mt-[calc(20.27%_-_3px)] lg:mx-[-6px] lg:my-0 lg:flex-1">
					<div className="relative [--cq-clip:inset(50%_0)] motion-safe:group-[.cq-rolling]/scroll:animate-cq-unroll lg:h-full lg:[--cq-clip:inset(0_50%)]">
						<Image
							src={SCROLL_ART.parchment}
							alt=""
							fill
							sizes="480px"
							className="lg:hidden"
						/>
						<Image
							src={SCROLL_ART.wideParchment}
							alt=""
							fill
							sizes="900px"
							className="hidden lg:block"
						/>
						<ScrollContent />
					</div>
					<ScrollPiece
						src={SCROLL_ART.rollTop}
						className="absolute inset-x-0 top-0 aspect-[740/150] -translate-y-[calc(100%_-_3px)] [--cq-roll-y:50%] lg:hidden"
						sizes="480px"
					/>
					<ScrollPiece
						src={SCROLL_ART.rollBottom}
						className="absolute inset-x-0 top-full aspect-[740/148] -translate-y-[3px] [--cq-roll-y1:100%] [--cq-roll-y:50%] lg:hidden"
						sizes="480px"
					/>
				</div>

				<ScrollPiece
					src={SCROLL_ART.wideRollRight}
					className="relative hidden w-[124px] shrink-0 [--cq-roll-x:calc(124px_-_50%)] lg:block"
					sizes="124px"
				/>
			</Reveal>

			{/* Reading dragon (STORY_DRAGON.book, the design team's reading drawing), top right of the title. Earlier: dragon with a quill, (Figma 494:28 desktop 220x165 at 1150,20; 494:35 phones 104x78 at 282,92). */}
			<PageDragon
				pose="book"
				from="left"
				sizes="200px"
				className="aspect-[1014/926] w-[84px] left-[calc(100%-92px)] top-[122px] lg:left-[1160px] lg:top-[18px] lg:w-[200px]"
			/>
		</section>
	);
}

// Tri Nguyen: Background scenery behind the scroll: the dusk meadow with its winding path (Figma 481:300, 486:100) and the ridge along the bottom edge that leads into the next screen (481:320, 486:119).
// It is clipped to the section so the meadow's overhang never spills into the next screen. Decorative only. On desktop the art inside sits 56px lower (.cq-sink in globals.css), so the snapped screen ends on the ridge. Only the inner layer moves: moving the box itself put its filled top edge mid-screen, where it showed as a thin line in the side gutters.
// On desktop the box (and its dusk fill) reaches out by the stage gutter (--cq-gutter, set by Screen) on both sides, like the hero backdrop, so a short window that shrinks the stage shows no lighter strips at the sides. The meadow keeps the stage center at 47.55% of its width (where Figma puts it: 756 of 1590) and grows past its Figma 110.4cqw once the box is wider than that allows, so its edges never show inside a wide window. It is pinned by its bottom (Figma top 516 + its 490 height = 110 past the 896 section), so any growth goes up behind the scroll and the hills and path keep their place.
function Meadow() {
	return (
		<div
			aria-hidden
			className="pointer-events-none absolute inset-0 overflow-hidden lg:-inset-x-[var(--cq-gutter,0px)] lg:bg-cq-dusk-2"
		>
			<div className="cq-sink absolute inset-0">
				<Image
					src={SCROLL_ART.meadow}
					alt=""
					width={1584}
					height={488}
					sizes="(min-width: 1024px) 110cqw, 1298px"
					className="absolute bottom-[22px] left-[calc(50%-665px)] h-[400px] w-[1298px] max-w-none lg:bottom-[-110px] lg:left-[calc(50%-max(110.4cqw,105.2%)*0.4755)] lg:h-auto lg:w-[max(110.4cqw,105.2%)]"
				/>
				<img
					src={SCROLL_ART.ridgeMobile}
					alt=""
					className="absolute inset-x-0 -bottom-px h-auto w-full lg:hidden"
				/>
				<img
					src={SCROLL_ART.ridge}
					alt=""
					className="absolute inset-x-0 -bottom-px hidden h-auto w-full lg:block"
				/>
			</div>
		</div>
	);
}

// Tri Nguyen: One stretched piece of the scroll art. Rolls sit above the parchment so its edges tuck under them. When the scroll scrolls into view (Reveal adds cq-rolling) each roll slides out from the middle, see cq-roll-in in tailwind.config.js.
function ScrollPiece({
	src,
	className,
	sizes,
}: {
	src: string;
	className: string;
	sizes: string;
}) {
	return (
		<div
			aria-hidden
			className={`z-[1] motion-safe:group-[.cq-rolling]/scroll:animate-cq-roll-in ${className}`}
		>
			<Image src={src} alt="" fill sizes={sizes} />
		</div>
	);
}

// Tri Nguyen: The words on the scroll (they fade in as the scroll finishes opening), colors and sizes from Figma. Phones stack everything in one column (19% side padding keeps the words inside the paper's inked border) with a drop cap O; desktop uses tale | gold line | perks, and the O is drawn as the first letter of the Metamorphous heading line.
// Each perk has a plum diamond instead of the old wax seals, as in the Dusk v2 design.
function ScrollContent() {
	return (
		<div className="relative flex flex-col gap-7 motion-safe:group-[.cq-rolling]/scroll:animate-cq-words-in px-[19%] pb-[17px] pt-3.5 text-cq-dusk-7 lg:grid lg:min-h-[489px] lg:grid-cols-[430px_auto_1fr] lg:items-center lg:gap-x-10 lg:py-0 lg:pl-[19px] lg:pr-9">
			<div className="flex flex-col gap-[18px] lg:gap-4">
				<p className="flex items-center gap-1.5 lg:gap-0">
					<span
						aria-hidden
						className="font-gotisch text-[64px] font-bold leading-none text-[#6E2A3A] lg:font-metamorphous lg:text-[28px] lg:font-normal lg:text-cq-dusk-7"
					>
						{ABOUT_COPY.dropCap}
					</span>
					{/* Tri Nguyen: Screen readers get the whole word instead of a lone "O". */}
					<span className="sr-only">
						{ABOUT_COPY.dropCap}
						{ABOUT_COPY.lead}
					</span>
					<span
						aria-hidden
						className="font-metamorphous text-[20px] leading-tight lg:text-[28px]"
					>
						{ABOUT_COPY.lead}
					</span>
				</p>
				<p className="font-grenze text-[15px] leading-[1.4] lg:text-[20px]">
					{ABOUT_COPY.body}
				</p>
				<p className="font-grenze text-[15px] leading-[1.4] lg:text-[18px]">
					{ABOUT_COPY.mission}
				</p>
				<p className="font-grenze text-[14px] italic text-[#6E2A3A] lg:text-[17px]">
					{ABOUT_COPY.callout}
				</p>
			</div>

			<div
				aria-hidden
				className="hidden h-[260px] w-[1.5px] bg-[#C9A86A] lg:block"
			/>

			<ul className="flex flex-col gap-[18px] lg:gap-3">
				{ABOUT_COPY.features.map((feature) => (
					<li key={feature.title} className="flex gap-1 lg:gap-2">
						<span
							aria-hidden
							className="mt-[3px] flex size-[18px] shrink-0 items-center justify-center lg:mt-1.5 lg:size-[22.6px]"
						>
							<span className="size-[12.8px] rotate-45 bg-[#6E2A3A] lg:size-4" />
						</span>
						<div className="min-w-0">
							<h3 className="font-grenze text-lg font-semibold leading-normal lg:text-[24px]">
								{feature.title}
							</h3>
							<p className="mt-1 font-grenze text-[14px] leading-[1.3] lg:max-w-[300px] lg:text-[17px]">
								{feature.text}
							</p>
						</div>
					</li>
				))}
			</ul>
		</div>
	);
}
