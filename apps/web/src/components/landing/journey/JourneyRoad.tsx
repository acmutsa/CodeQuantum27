"use client";

import { useId, useRef } from "react";
import { useScrollDrawProgress } from "@/components/schedule/sky/useScrollDrawProgress";
import { cn } from "@/lib/utils/client/cn";
import { ROAD } from "./layout";

type JourneyRoadProps = {
	className?: string;
};

// Tri Nguyen: Desktop "magic road" for Chapter III. Same look as the schedule page WindingPath: a cream road with rope edges and gold dashed runes down the middle.
// The viewBox makes it scale with the stage. It draws itself as you scroll (reduced motion shows it whole right away).
export default function JourneyRoad({ className }: JourneyRoadProps) {
	const svgRef = useRef<SVGSVGElement>(null);
	const progress = useScrollDrawProgress(svgRef);
	// Tri Nguyen: useId gives colons, which break url(#id) in some browsers, so strip them.
	const maskId = `journey-road-${useId().replace(/:/g, "")}`;

	return (
		<svg
			ref={svgRef}
			aria-hidden
			viewBox={`0 0 ${ROAD.width} ${ROAD.height}`}
			fill="none"
			className={cn("pointer-events-none", className)}
		>
			{/* Tri Nguyen: One wide stroke in a mask reveals all three layers together, so the dashed runes draw in step with the road. pathLength={1} lets one number control how much is shown. */}
			<mask
				id={maskId}
				maskUnits="userSpaceOnUse"
				x={0}
				y={0}
				width={ROAD.width}
				height={ROAD.height}
			>
				<path
					d={ROAD.path}
					stroke="white"
					strokeWidth={40}
					strokeLinecap="round"
					pathLength={1}
					strokeDasharray="1 2"
					strokeDashoffset={1 - progress}
				/>
			</mask>
			<g mask={`url(#${maskId})`} strokeLinecap="round">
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
				<path
					d={ROAD.path}
					className="stroke-cq-gold"
					strokeWidth={3}
					strokeDasharray="3 12"
				/>
			</g>
		</svg>
	);
}
