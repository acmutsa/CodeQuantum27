import type { CSSProperties } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils/client/cn";
import { SCENERY_ART } from "./assets";

const ART = {
	left: { src: SCENERY_ART.treesLeft, ratio: "448 / 541" },
	right: { src: SCENERY_ART.treesRight, ratio: "426 / 422" },
	oak: { src: SCENERY_ART.treesOak, ratio: "528 / 560" },
	firs: { src: SCENERY_ART.treesFirs, ratio: "441 / 560" },
	birches: { src: SCENERY_ART.treesBirches, ratio: "560 / 553" },
	// Tri Nguyen: Low bushes and saplings, for gaps where a tall tree would cover the content above.
	hedge: { src: SCENERY_ART.treesHedge, ratio: "760 / 308" },
} as const;

// Tri Nguyen: One tree cluster. x is the left edge in % of the stage (below 0 or past 100 reaches into the desktop bleed), w the width in cqw on desktop (2.2x on phones), y the lift in % of the line's height.
export type Tree = {
	art: keyof typeof ART;
	x: number;
	w: number;
	y?: number;
	flip?: boolean;
	back?: boolean;
};

type TreeLineProps = {
	trees: readonly Tree[];
	className?: string;
};

// Tri Nguyen: A line of hand-inked trees along the bottom of a section, built from six tree clusters (two mixed groups, an oak, firs, birches, and a low hedge), mirrored and resized. List back trees first so the front ones draw over them.
// The bottom fades into parchment so the line never ends in a hard edge. Decorative only.
export default function TreeLine({ trees, className }: TreeLineProps) {
	return (
		<div
			aria-hidden
			className={cn("pointer-events-none absolute inset-0", className)}
		>
			{trees.map(({ art, x, w, y = 0, flip, back }, index) => (
				<div
					key={index}
					className={cn(
						"absolute w-[calc(var(--w)*2.2cqw)] lg:w-[calc(var(--w)*1cqw)]",
						flip && "-scale-x-100",
						back && "opacity-75",
					)}
					style={
						{
							"--w": w,
							left: `${x}%`,
							bottom: `${y}%`,
							aspectRatio: ART[art].ratio,
						} as CSSProperties
					}
				>
					<Image
						src={ART[art].src}
						alt=""
						fill
						sizes={`(min-width: 1024px) ${w}vw, ${Math.ceil(w * 2.2)}vw`}
						className="object-contain object-bottom"
					/>
				</div>
			))}
			<div className="absolute inset-x-0 bottom-0 h-[30%] bg-[linear-gradient(to_top,theme(colors.cq.parchment),transparent)] lg:inset-x-[-20cqw]" />
		</div>
	);
}
