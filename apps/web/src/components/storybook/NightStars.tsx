import type { CSSProperties } from "react";
import { cn } from "@/lib/utils/client/cn";
import { placeSkyStars, sparklePointsAttr } from "./sparkle-math";

// Tri Nguyen: Night sky pieces for /organizers (Figma "Ultimate" mockup): hand-inked gold stars, a constellation, and the crescent moon. All decorative.
const INK = "#5A3A22";
const GLOW = "[filter:drop-shadow(0_0_4px_rgba(242,199,92,0.75))]";
const OUTER = sparklePointsAttr(8);
const INNER = sparklePointsAttr(3.5);

// Tri Nguyen: One 4 point star, gold with a light center and an ink outline, on a 16 unit box. Works on its own or inside another svg (x, y = center).
// The outline scales with the star, so big stars get a bolder ink line and tiny ones (phone constellations) almost none.
function InkStar({
	x = 0,
	y = 0,
	size = 16,
	className,
	style,
}: {
	x?: number;
	y?: number;
	size?: number;
	className?: string;
	style?: CSSProperties;
}) {
	return (
		<svg
			x={x - size / 2}
			y={y - size / 2}
			width={size}
			height={size}
			viewBox="0 0 16 16"
			overflow="visible"
			className={className}
			style={style}
		>
			<polygon
				points={OUTER}
				fill="#F2C75C"
				stroke={INK}
				strokeWidth={0.8}
				strokeLinejoin="round"
			/>
			<polygon
				points={INNER}
				transform="translate(4.5 4.5)"
				fill="#FFF1C2"
			/>
		</svg>
	);
}

type NightStarsProps = {
	count: number;
	seed: number;
	className?: string;
	// Tri Nguyen: Night is bright over the dark sky, day is softer over parchment.
	tone?: "night" | "day";
	// Tri Nguyen: Share of the width kept empty in the middle (for titles), 0 to 1.
	clear?: number;
	// Tri Nguyen: Biggest star in px, lower it for narrow layers so no star pokes out.
	maxSize?: number;
	// Tri Nguyen: Share of the stars phones keep (the rest hide below lg). Use 1 on layers that are already lg:hidden so they are not thinned twice.
	phoneShare?: number;
};

// Tri Nguyen: A layer of seeded stars plus small dot stars. Place and size the layer with className (it is absolute). Positions never change between server and client.
export default function NightStars({
	count,
	seed,
	className,
	tone = "night",
	clear = 0,
	maxSize = 34,
	phoneShare = 0.6,
}: NightStarsProps) {
	const stars = placeSkyStars(count, seed, { clear, max: maxSize });
	const phoneStars = Math.round(count * phoneShare);
	const dots = placeSkyStars(phoneStars, seed + 50, {
		min: 2,
		max: 4,
		clear,
	});
	const phoneDots = Math.round(dots.length * phoneShare);

	return (
		<div
			aria-hidden
			className={cn(
				"pointer-events-none absolute",
				tone === "night" ? "opacity-95" : "opacity-[0.55]",
				className,
			)}
		>
			{stars.map((star, i) => (
				<InkStar
					key={`s${i}`}
					size={star.size}
					className={cn(
						"absolute motion-safe:animate-cq-twinkle",
						GLOW,
						i >= phoneStars && "hidden lg:block",
					)}
					style={{
						left: `${star.x}%`,
						top: `${star.y}%`,
						margin: -star.size / 2,
						animationDelay: `${star.delay}s`,
					}}
				/>
			))}
			{dots.map((dot, i) => (
				<span
					key={`d${i}`}
					className={cn(
						"absolute rounded-full bg-[#FFF1C2] shadow-[0_0_4px_1px_rgba(242,199,92,0.8)] motion-safe:animate-cq-twinkle",
						i >= phoneDots && "hidden lg:block",
					)}
					style={{
						left: `${dot.x}%`,
						top: `${dot.y}%`,
						width: dot.size,
						height: dot.size,
						animationDelay: `${dot.delay}s`,
					}}
				/>
			))}
		</div>
	);
}

// Tri Nguyen: Joints of the inked constellation on a 160 x 56 box.
const CONSTELLATION: [number, number][] = [
	[8, 40],
	[44, 14],
	[82, 30],
	[118, 8],
	[150, 36],
	[104, 50],
];

// Tri Nguyen: A thin gold line joining a few stars, like a star chart inked in the margin. flip mirrors it for the opposite corner.
export function Constellation({
	className,
	flip,
}: {
	className?: string;
	flip?: boolean;
}) {
	return (
		<svg
			aria-hidden
			viewBox="0 0 160 56"
			overflow="visible"
			className={cn(
				"pointer-events-none absolute",
				GLOW,
				flip && "-scale-x-100",
				className,
			)}
		>
			<polyline
				points={CONSTELLATION.join(" ")}
				fill="none"
				stroke="#F2C75C"
				strokeWidth={1}
				strokeDasharray="3 3"
				vectorEffect="non-scaling-stroke"
			/>
			{CONSTELLATION.map(([x, y], i) => (
				<InkStar key={i} x={x} y={y} size={i % 2 ? 10 : 14} />
			))}
		</svg>
	);
}

// Tri Nguyen: Gold crescent moon with an ink outline and a soft gold glow. Size and place it with className.
export function Moon({ className }: { className?: string }) {
	return (
		<svg
			aria-hidden
			viewBox="0 0 64 64"
			className={cn(
				"pointer-events-none absolute [filter:drop-shadow(0_0_14px_rgba(241,213,138,0.7))]",
				className,
			)}
		>
			<path
				d="M40 7.3A26 26 0 1 0 55.6 43A21 21 0 0 1 40 7.3Z"
				fill="#F1D58A"
				stroke={INK}
				strokeWidth={1.5}
				strokeLinejoin="round"
				vectorEffect="non-scaling-stroke"
			/>
		</svg>
	);
}
