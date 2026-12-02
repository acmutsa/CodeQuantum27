import Image from "next/image";
import Reveal from "@/components/schedule/sky/Reveal";
import {
	DRAGON_ART,
	SCENERY_ART,
	SCROLL_ART,
} from "@/components/storybook/assets";
import ChapterHeading from "@/components/storybook/ChapterHeading";
import CloudBank from "@/components/storybook/CloudBank";
import { SECTION_IDS } from "@/components/storybook/routes";
import { ABOUT_COPY } from "./content";

// Tri Nguyen: Chapter I (Figma "About · A Quest Awaits", desktop 182:281, mobile 182:481).
// One scroll serves both layouts: phones get a vertical scroll (rolls on top and bottom, one column), desktop unrolls it sideways (rolls left and right, tale | divider | perks).
export default function AboutSection() {
	return (
		<section
			id={SECTION_IDS.about}
			aria-labelledby="about-title"
			className="relative overflow-x-clip pb-[120px] pt-14 lg:overflow-x-visible lg:pb-[130px] lg:pt-[40px]"
		>
			<Decorations />

			<ChapterHeading id="about-title" title={ABOUT_COPY.title} />

			<Reveal className="relative mx-auto mt-[50px] flex w-[calc(100%-40px)] max-w-[480px] flex-col drop-shadow-[0_12px_11px_rgba(61,35,64,0.14)] lg:z-20 lg:mt-[24px] lg:w-[calc(100%-64px)] lg:max-w-[1180px] lg:flex-row lg:drop-shadow-[0_14px_13px_rgba(61,36,64,0.12)]">
				<ScrollPiece
					src={SCROLL_ART.rollTop}
					className="aspect-[732/177] w-full lg:hidden"
					sizes="480px"
				/>
				<ScrollPiece
					src={SCROLL_ART.wideRollLeft}
					className="hidden w-[clamp(118px,10.8cqw,155px)] shrink-0 lg:block"
					sizes="155px"
				/>

				{/* Tri Nguyen: The parchment tucks 6px under the top and bottom rolls on phones, and 4px under the side rolls on desktop.
				    Phones: full width, because mobile-parchment.webp's paper (10% to 89% of the image) then lines up with the roll body (10% to 90%). */}
				<div className="relative -my-[6px] lg:mx-[-4px] lg:my-0 lg:flex-1">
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
					src={SCROLL_ART.wideRollRight}
					className="hidden w-[clamp(118px,10.8cqw,155px)] shrink-0 lg:block"
					sizes="155px"
				/>
				<ScrollPiece
					src={SCROLL_ART.rollBottom}
					className="aspect-[732/177] w-full lg:hidden"
					sizes="480px"
				/>

				{/* Tri Nguyen: Chestnut dragon perched on the top right of the scroll (the top roll on phones, the right roll on desktop). */}
				<div
					aria-hidden
					className="absolute right-[-0.6%] top-0 z-[2] aspect-[744/536] w-[31.4%] -translate-y-[51%] lg:right-[-1.7%] lg:w-[19.5%] lg:-translate-y-[71%]"
				>
					<Image
						src={DRAGON_ART.chestnut}
						alt=""
						fill
						sizes="(min-width: 1024px) 230px, 150px"
						className="object-contain"
					/>
				</div>
			</Reveal>

			<CloudBank withTrees className="lg:h-[16cqw]" />
		</section>
	);
}

// Tri Nguyen: One stretched piece of the scroll art. Rolls sit above the parchment so its edges tuck under them.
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
		<div aria-hidden className={`relative z-[1] ${className}`}>
			<Image src={src} alt="" fill sizes={sizes} />
		</div>
	);
}

// Tri Nguyen: The words on the scroll. Phones stack everything in one column with a short gold divider; desktop uses three columns with a tall divider in the middle.
// Phones pad 16% so the words clear the paper's ragged inked border (it starts about 12% in).
function ScrollContent() {
	return (
		<div className="relative flex flex-col gap-[18px] px-[16%] pb-[34px] pt-[30px] lg:grid lg:min-h-[520px] lg:grid-cols-[minmax(0,390fr)_auto_minmax(0,370fr)] lg:items-center lg:gap-x-8 lg:py-[60px] lg:pl-[17px] lg:pr-[35px]">
			<div className="flex flex-col gap-[18px] lg:gap-3">
				<p className="flex items-center gap-2 lg:gap-2.5">
					<span
						aria-hidden
						className="font-gotisch text-[62px] font-bold leading-none text-[#B07F22] lg:text-[92px]"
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
						className="font-grenze text-[22px] italic leading-tight text-cq-plum lg:text-[28px]"
					>
						{ABOUT_COPY.lead}
					</span>
				</p>
				<p className="font-grenze text-[17px] leading-[1.5] text-cq-ink lg:text-[21px] lg:leading-[1.52]">
					{ABOUT_COPY.body}
				</p>
				<p className="font-grenze text-[17px] font-semibold leading-[1.4] text-cq-plum lg:text-[21px]">
					{ABOUT_COPY.callout}
				</p>
			</div>

			<div
				aria-hidden
				className="flex items-center gap-2 text-base font-semibold text-cq-gold lg:flex-col lg:text-[22px]"
			>
				<span className="h-[1.5px] w-[100px] max-w-[38%] bg-cq-gold lg:h-[120px] lg:w-0.5 lg:max-w-none lg:bg-cq-gold/70" />
				✦
				<span className="h-[1.5px] w-[100px] max-w-[38%] bg-cq-gold lg:h-[120px] lg:w-0.5 lg:max-w-none lg:bg-cq-gold/70" />
			</div>

			<ul className="flex flex-col gap-[18px] lg:gap-[22px]">
				{ABOUT_COPY.features.map((feature) => (
					<li
						key={feature.title}
						className="flex items-center gap-3 lg:gap-4"
					>
						<Image
							src={feature.seal}
							alt=""
							width={68}
							height={68}
							className="size-[52px] shrink-0 lg:size-[68px]"
						/>
						<div className="min-w-0">
							<h3 className="font-gotisch text-[22px] font-bold leading-tight text-cq-title lg:text-[28px]">
								{feature.title}
							</h3>
							<p className="font-grenze text-[15px] font-medium leading-[1.3] text-cq-muted lg:max-w-[286px] lg:text-lg lg:leading-[1.35]">
								<span className="lg:hidden">
									{feature.textShort}
								</span>
								<span className="hidden lg:inline">
									{feature.text}
								</span>
							</p>
						</div>
					</li>
				))}
			</ul>
		</div>
	);
}

// Tri Nguyen: Background art around the heading: ice dragon top left, two drifting clouds. Phones use the small Figma mobile positions.
function Decorations() {
	return (
		<div aria-hidden className="pointer-events-none">
			<div className="absolute left-3 top-3 aspect-[676/536] w-[84px] opacity-90 motion-safe:animate-cq-float-slow lg:left-[10.4%] lg:top-[20px] lg:w-[13.9%]">
				<Image
					src={DRAGON_ART.ice}
					alt=""
					fill
					sizes="(min-width: 1024px) 14vw, 84px"
					className="object-contain"
				/>
			</div>
			<div className="absolute left-[69%] top-20 aspect-[440/213] w-[110px] opacity-80 motion-safe:animate-cq-drift lg:left-[79.9%] lg:top-0 lg:w-[15.3%]">
				<Image
					src={SCENERY_ART.driftCloudA}
					alt=""
					fill
					sizes="(min-width: 1024px) 16vw, 110px"
					className="object-contain"
				/>
			</div>
			<div className="absolute left-[-20px] top-[300px] aspect-[360/178] w-[90px] opacity-70 motion-safe:animate-cq-drift lg:left-[6.25%] lg:top-[200px] lg:w-[12.5%]">
				<Image
					src={SCENERY_ART.driftCloudB}
					alt=""
					fill
					sizes="(min-width: 1024px) 13vw, 90px"
					className="object-contain"
				/>
			</div>
		</div>
	);
}
