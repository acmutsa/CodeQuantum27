import Image from "next/image";
import { SCENERY_ART } from "@/components/storybook/assets";
import Sparkle from "@/components/storybook/Sparkle";

// Tri Nguyen: Spots where the stem passes in front of a letter ("k" and "T"), as CSS inset() boxes of the garland. Everywhere else it runs behind the title.
const WEAVE = ["inset(36% 52% 31% 43%)", "inset(32% 38% 35% 57%)"] as const;

// Tri Nguyen: Gold sparkles around the title: left and top in % of the title box, size in px (Figma "Rose Wrap" frame).
const STARS = [
	[10, -52, 20],
	[21, -80, 14],
	[53, -90, 22],
	[63, -48, 14],
	[92, -70, 17],
	[2, 120, 14],
	[100, 118, 17],
] as const;

function Garland({ clip }: { clip?: string }) {
	return (
		<Image
			src={SCENERY_ART.roseGarland}
			alt=""
			width={1600}
			height={354}
			sizes="(min-width: 1024px) 1120px, 420px"
			className="cq-garland absolute left-1/2 top-1/2 h-auto w-[112%] max-w-none -translate-x-1/2 -translate-y-1/2 lg:w-[204%]"
			style={{ clipPath: clip }}
		/>
	);
}

// Tri Nguyen: Rose garland that wraps "The Book of Tracks" (Figma "Tracks · Rose Wrap"), passed to ChapterHeading as decor so it sits inside the <h2>.
// The intro (roses open, then the stem grows inward, then the sparkles fade in) is plain CSS in globals.css (.cq-garland, .cq-title-stars).
// It is keyed to the title's own ink-in, so it plays once when the title first scrolls into view. Without JS or with reduced motion everything just shows.
export default function TitleRoses() {
	return (
		<span aria-hidden className="pointer-events-none">
			<span className="absolute inset-0 -z-10">
				<Garland />
			</span>
			{WEAVE.map((clip) => (
				<span key={clip} className="absolute inset-0 z-10">
					<Garland clip={clip} />
				</span>
			))}
			<span className="cq-title-stars absolute inset-0 z-10">
				{/* Tri Nguyen: The twinkle animates transform, so centering (and the smaller phone size) lives on a wrapper. */}
				{STARS.map(([left, top, size]) => (
					<span
						key={`${left}-${top}`}
						className="absolute flex -translate-x-1/2 -translate-y-1/2 scale-75 lg:scale-100"
						style={{ left: `${left}%`, top: `${top}%` }}
					>
						<Sparkle size={size} />
					</span>
				))}
			</span>
		</span>
	);
}
