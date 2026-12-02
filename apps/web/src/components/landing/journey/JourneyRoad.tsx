"use client";

import { useId, useRef } from "react";
import { useScrollDrawProgress } from "@/components/schedule/sky/useScrollDrawProgress";
import MagicSparkles from "@/components/storybook/MagicSparkles";
import { cn } from "@/lib/utils/client/cn";
import { ROAD } from "./layout";

type JourneyRoadProps = {
	className?: string;
};

// Tri Nguyen: Desktop "magic road" for Chapter III. Same look as the schedule page WindingPath: a cream road with rope edges.
// The viewBox makes it scale with the stage. It draws itself as you scroll (reduced motion shows it whole right away).
export default function JourneyRoad({ className }: JourneyRoadProps) {
	const svgRef = useRef<SVGSVGElement>(null);
	const progress = useScrollDrawProgress(svgRef);
	// Tri Nguyen: useId gives colons, which break url(#id) in some browsers, so strip them.
	const id = useId().replace(/:/g, "");
	const maskId = `journey-road-${id}`;
	const glowId = `journey-glow-${id}`;

	return (
		<svg
			ref={svgRef}
			aria-hidden
			viewBox={`0 0 ${ROAD.width} ${ROAD.height}`}
			fill="none"
			className={cn("pointer-events-none", className)}
		>
			{/* Tri Nguyen: One wide stroke in a mask reveals both layers together, so the rope edges draw in step with the road. pathLength={1} lets one number control how much is shown. */}
			<mask
				id={maskId}
				maskUnits="userSpaceOnUse"
				x={0}
				y={0}
				width={ROAD.width}
				height={ROAD.height}
			>
				{/* Tri Nguyen: 64 wide so the blurred glow edges are not cut off. */}
				<path
					d={ROAD.path}
					stroke="white"
					strokeWidth={64}
					strokeLinecap="round"
					pathLength={1}
					strokeDasharray="1 2"
					strokeDashoffset={1 - progress}
				/>
			</mask>
			{/* Tri Nguyen: Figma "Magic glow" (organizers Branches frame): gold, opacity 0.25, layer blur 10 (stdDeviation 5). Figma draws it 28 wide under an 18 road, 5px past the rope on each side, so here it is 22 + 10. */}
			<filter
				id={glowId}
				filterUnits="userSpaceOnUse"
				x={-40}
				y={-40}
				width={ROAD.width + 80}
				height={ROAD.height + 80}
			>
				<feGaussianBlur stdDeviation={5} />
			</filter>
			<g mask={`url(#${maskId})`} strokeLinecap="round">
				<path
					d={ROAD.path}
					className="stroke-cq-gold"
					strokeWidth={32}
					opacity={0.25}
					filter={`url(#${glowId})`}
				/>
				{/* Tri Nguyen: The rope is a slightly wider stroke under the cream road, so 2px of it shows on both edges. */}
				<path
					d={ROAD.path}
					className="stroke-cq-rope"
					strokeWidth={26}
				/>
				<path
					d={ROAD.path}
					className="stroke-cq-path"
					strokeWidth={22}
				/>
			</g>
			{/* Tri Nguyen: Outside the mask (it would clip them), so each sparkle fades in once the draw-in reaches it instead. */}
			<MagicSparkles
				d={ROAD.path}
				progress={progress}
				offset={36}
				spacing={150}
				sizeScale={1.6}
				avoid={[...ROAD.markers]}
				avoidRadius={48}
			/>
		</svg>
	);
}
