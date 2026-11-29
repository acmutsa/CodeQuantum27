"use client";

import { useId, useRef } from "react";
import MagicSparkles from "@/components/storybook/MagicSparkles";
import { LANE_WIDTH, type SkyLayout } from "./sky-layout";
import { useScrollDrawProgress } from "./useScrollDrawProgress";

type WindingPathProps = {
	layout: SkyLayout;
};

// Tri Nguyen: Small gold spiral drawn next to each event marker.
const SWIRL_PATH =
	"M0 0c3-4 9-3 10 2s-4 10-10 9-11-8-8-15 13-11 20-6 10 15 4 21";

// Tri Nguyen: The cream road with two gold rope lines that winds between the clouds. It draws itself as you scroll.
export default function WindingPath({ layout }: WindingPathProps) {
	const svgRef = useRef<SVGSVGElement>(null);
	const progress = useScrollDrawProgress(svgRef);
	const glowId = `sky-road-glow-${useId().replace(/:/g, "")}`;

	// Tri Nguyen: pathLength={1} lets one number control how much is drawn. Offset 1 hides it, 0 shows it all.
	// Tri Nguyen: The gap is 2 (not 1) so no zero length dash is left at the ends, which would show as a round dot before scrolling.
	const drawProps = {
		pathLength: 1,
		strokeDasharray: "1 2",
		strokeDashoffset: 1 - progress,
	};

	return (
		<svg
			ref={svgRef}
			aria-hidden
			className="pointer-events-none absolute left-1/2 top-0 z-0 hidden -translate-x-1/2 lg:block"
			width={LANE_WIDTH}
			height={layout.height}
			viewBox={`0 0 ${LANE_WIDTH} ${layout.height}`}
			fill="none"
			overflow="visible"
		>
			{/* Tri Nguyen: Figma "Magic glow" (organizers Branches frame): gold, opacity 0.25, layer blur 10 (stdDeviation 5). Figma draws it 28 wide under an 18 road, 5px past the rope on each side, so here it is 36 + 10. It draws in with the road. */}
			<filter
				id={glowId}
				filterUnits="userSpaceOnUse"
				x={-40}
				y={-40}
				width={LANE_WIDTH + 80}
				height={layout.height + 80}
			>
				<feGaussianBlur stdDeviation={5} />
			</filter>
			<path
				d={layout.path}
				className="stroke-cq-gold"
				strokeWidth={46}
				strokeLinecap="round"
				opacity={0.25}
				filter={`url(#${glowId})`}
				{...drawProps}
			/>
			<path
				d={layout.path}
				className="stroke-cq-path"
				strokeOpacity={0.9}
				strokeWidth={36}
				strokeLinecap="round"
				{...drawProps}
			/>
			<path
				d={layout.path}
				transform="translate(-10 0)"
				className="stroke-cq-rope"
				strokeWidth={2}
				{...drawProps}
			/>
			<path
				d={layout.path}
				transform="translate(10 0)"
				className="stroke-cq-rope"
				strokeWidth={2}
				{...drawProps}
			/>

			{/* Tri Nguyen: Gold sparkles beside the road that appear as it draws in, kept clear of the event markers and their swirls. */}
			<MagicSparkles
				d={layout.path}
				progress={progress}
				offset={40}
				avoid={layout.markers}
				avoidRadius={60}
			/>

			{layout.markers.map((marker, index) => (
				<g key={`${marker.x}-${marker.y}`}>
					<circle
						cx={marker.x}
						cy={marker.y + 28}
						r={4}
						className="fill-cq-plum/70"
					/>
					<g
						transform={`translate(${marker.x + (index % 2 === 0 ? 38 : -38)} ${marker.y - 12})`}
					>
						<path
							d={SWIRL_PATH}
							className="stroke-cq-gold motion-safe:animate-[spin_14s_linear_infinite]"
							strokeWidth={2}
							strokeLinecap="round"
							style={{
								transformBox: "fill-box",
								transformOrigin: "center",
							}}
						/>
					</g>
				</g>
			))}
		</svg>
	);
}
