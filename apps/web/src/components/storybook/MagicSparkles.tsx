"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
	type PlaceOptions,
	type SparklePlacement,
	placeSparkles,
	sparklePointsAttr,
} from "./sparkle-math";

type MagicSparklesProps = PlaceOptions & {
	// Tri Nguyen: The road's path, in the coordinates of the SVG this is drawn inside.
	d: string;
	// Tri Nguyen: How much of the road is drawn (0 to 1). Each sparkle fades in once the draw-in passes it.
	progress?: number;
	// Tri Nguyen: Multiplies the Figma sizes (10 to 16). Use it when the road's viewBox draws smaller than the screen, so the stars stay noticeable.
	sizeScale?: number;
};

// Tri Nguyen: Gold sparkles scattered beside a magic road (Figma "Sparkle" in the organizers Branches frame). Render it inside the road's SVG so it shares the viewBox and scaling.
// Positions are measured once after mount from a hidden copy of the path, with seeded jitter, so every visit looks the same. Only CSS animates them.
export default function MagicSparkles({
	d,
	progress = 1,
	sizeScale = 1,
	spacing,
	offset,
	max,
	avoid,
	avoidRadius,
}: MagicSparklesProps) {
	const pathRef = useRef<SVGPathElement>(null);
	const [sparkles, setSparkles] = useState<SparklePlacement[]>([]);
	const glowId = `sparkle-glow-${useId().replace(/:/g, "")}`;
	// Tri Nguyen: avoid is usually a fresh array each render, so compare by value.
	const avoidKey = JSON.stringify(avoid ?? []);

	useEffect(() => {
		const path = pathRef.current;
		if (!path) return;
		setSparkles(
			placeSparkles(
				path.getTotalLength(),
				(distance) => path.getPointAtLength(distance),
				{
					spacing,
					offset,
					max,
					avoid: JSON.parse(avoidKey),
					avoidRadius,
				},
			),
		);
	}, [d, spacing, offset, max, avoidKey, avoidRadius]);

	return (
		<g aria-hidden className="pointer-events-none">
			<path ref={pathRef} d={d} fill="none" stroke="none" />
			{/* Tri Nguyen: SVG drop shadow instead of CSS filter, since Safari ignores CSS filters on shapes inside an SVG. Same look as drop-shadow(0 0 3px rgba(215,163,61,0.7)). */}
			<filter id={glowId} x="-50%" y="-50%" width="200%" height="200%">
				<feDropShadow
					dx={0}
					dy={0}
					stdDeviation={1.5}
					floodColor="#D7A33D"
					floodOpacity={0.7}
				/>
			</filter>
			<g filter={`url(#${glowId})`} className="fill-cq-gold">
				{sparkles.map((sparkle, index) => {
					const r = (sparkle.size * sizeScale) / 2;
					return (
						<g
							key={index}
							transform={`translate(${sparkle.x - r} ${sparkle.y - r})`}
							opacity={progress >= sparkle.at ? 1 : 0}
							className="transition-opacity duration-500"
						>
							<polygon
								points={sparklePointsAttr(r)}
								className="motion-safe:animate-cq-twinkle"
								style={{
									transformBox: "fill-box",
									transformOrigin: "center",
									animationDelay: `${-((index * 0.37) % 2.4)}s`,
								}}
							/>
						</g>
					);
				})}
			</g>
		</g>
	);
}
