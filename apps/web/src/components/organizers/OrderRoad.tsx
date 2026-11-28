import { type CSSProperties, useId } from "react";
import { cn } from "@/lib/utils/client/cn";
import { GoldStar } from "./GoldDivider";

// Tri Nguyen: The "magic road" from Figma "Branches": a cream road (#FFFDF3) with rope edges (#E2CC9C), gold rune dashes, and a soft gold glow, like the schedule page's WindingPath.
// Each piece is an inline SVG with a viewBox. Stretchy pieces use preserveAspectRatio="none" and non-scaling strokes, so the road keeps its width while the curves follow the layout.

type RoadSvgProps = {
	width: number;
	height: number;
	paths: string[];
	// Tri Nguyen: true = fill the parent box and stretch the curves with it. false = draw at the viewBox size.
	stretch?: boolean;
	// Tri Nguyen: Width of the cream road in px (Figma: 18 on desktop, 13 on phones). The rope shows 2.5px on each side and the glow 5px past that.
	road?: number;
	className?: string;
};

function RoadSvg({
	width,
	height,
	paths,
	stretch = false,
	road = 18,
	className,
}: RoadSvgProps) {
	// Tri Nguyen: Unique per piece, since the phone road repeats between every card.
	const glowId = `road-glow-${useId().replace(/:/g, "")}`;
	// Tri Nguyen: Every layer shares these. non-scaling-stroke keeps px widths even when the SVG is stretched.
	const line = {
		fill: "none",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		vectorEffect: "non-scaling-stroke",
	} as const;
	const layer = (stroke: string, strokeWidth: number, extra = {}) =>
		paths.map((d) => (
			<path
				key={d}
				d={d}
				stroke={stroke}
				strokeWidth={strokeWidth}
				{...line}
				{...extra}
			/>
		));

	return (
		<svg
			aria-hidden
			viewBox={`0 0 ${width} ${height}`}
			preserveAspectRatio={stretch ? "none" : undefined}
			width={stretch ? undefined : width}
			height={stretch ? undefined : height}
			overflow="visible"
			className={cn("pointer-events-none block", className)}
		>
			{/* Tri Nguyen: userSpaceOnUse so the blur still works on perfectly straight pieces (their bounding box has no width). */}
			<filter
				id={glowId}
				filterUnits="userSpaceOnUse"
				x={-40}
				y={-40}
				width={width + 80}
				height={height + 80}
			>
				<feGaussianBlur stdDeviation="4" />
			</filter>
			<g
				filter={`url(#${glowId})`}
				opacity={0.25}
				className="motion-safe:animate-pulse"
			>
				{layer("#D7A33D", road + 10)}
			</g>
			{layer("#E2CC9C", road + 5)}
			{layer("#FFFDF3", road)}
			{layer("#D7A33D", 1.5, { strokeDasharray: "2 9", opacity: 0.8 })}
		</svg>
	);
}

// Tri Nguyen: Tiny twinkling star placed on top of a road piece. left and top are CSS lengths (px or %).
function Sparkle({
	style,
	className,
}: {
	style: CSSProperties;
	className?: string;
}) {
	return (
		<GoldStar
			className={cn(
				"absolute size-3.5 -translate-x-1/2 -translate-y-1/2 motion-safe:animate-pulse lg:size-4",
				className,
			)}
			style={style}
		/>
	);
}

// Tri Nguyen: Small gold spiral from the schedule page, drawn on both sides of the meeting point.
const SWIRL_PATH =
	"M0 0c3-4 9-3 10 2s-4 10-10 9-11-8-8-15 13-11 20-6 10 15 4 21";

function Swirl({ className }: { className?: string }) {
	return (
		<svg
			aria-hidden
			viewBox="-12 -12 36 36"
			className={cn("pointer-events-none absolute size-7", className)}
		>
			<path
				d={SWIRL_PATH}
				fill="none"
				className="stroke-cq-gold motion-safe:animate-[spin_14s_linear_infinite]"
				strokeWidth={2}
				strokeLinecap="round"
				style={{ transformBox: "fill-box", transformOrigin: "center" }}
			/>
		</svg>
	);
}

// Tri Nguyen: Desktop, end of the Tier I screen. The two roads leave the directors (190px each side of center) and run down off the screen. CrownTier fades them out.
export function CrownRoadStart() {
	return (
		<RoadSvg
			width={420}
			height={80}
			paths={["M20 0V80", "M400 0V80"]}
			className="mx-auto"
		/>
	);
}

// Tri Nguyen: Desktop, top of the Tier II screen. The roads come in from the top (fading in, since Tier I is its own screen above), meet under the Tier II label, and continue straight down.
// Figma coordinates shifted so the left director sits at x=20. The label is laid on top by the parent at y=73.
export function CrownRoadDesktop() {
	return (
		<div className="relative mx-auto h-[101px] w-[420px] [mask-image:linear-gradient(transparent,black_36px)]">
			<RoadSvg
				width={420}
				height={101}
				paths={[
					"M20 0C20 40 210 23 210 73",
					"M400 0C400 40 210 23 210 73",
					"M210 73V101",
				]}
			/>
			<Sparkle style={{ left: 50, top: 33 }} />
			<Sparkle style={{ left: 380, top: 43 }} className="lg:size-3" />
		</div>
	);
}

// Tri Nguyen: Phones. Same join, but the directors sit at 25% and 75% of the row, so this piece stretches with it, then the road wiggles down to the first card.
export function CrownRoadMobile() {
	return (
		<div className="relative h-[138px] w-full">
			<RoadSvg
				stretch
				road={13}
				width={360}
				height={138}
				paths={[
					"M90 0C90 30 180 26 180 60",
					"M270 0C270 30 180 26 180 60",
					"M180 60C180 90 140 106 180 138",
				]}
				className="size-full"
			/>
		</div>
	);
}

// Tri Nguyen: Card centers as a fraction of the 4 column grid (Figma: 316px cards, 20px gaps, 1324px row).
const FAN_ENDS = [158, 494, 830, 1166];

// Tri Nguyen: Desktop. From under the Tier II label the road fans out to the top of each guild card. Stretches with the card row.
export function GuildFan() {
	return (
		<div className="relative h-[112px] w-full">
			<RoadSvg
				stretch
				width={1324}
				height={112}
				paths={FAN_ENDS.map((x) => `M662 0C662 60 ${x} 30 ${x} 112`)}
				className="size-full"
			/>
			{/* Tri Nguyen: Plum marker where the road splits, with a swirl on each side. */}
			<span
				aria-hidden
				className="absolute left-1/2 top-3.5 size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cq-plum/75"
			/>
			<Swirl className="-top-2 left-[calc(50%-72px)]" />
			<Swirl className="-top-2 left-[calc(50%+44px)]" />
			{FAN_ENDS.map((x) => (
				<Sparkle
					key={x}
					style={{
						left: `calc(${(x / 1324) * 100}% + 26px)`,
						top: 80,
					}}
				/>
			))}
		</div>
	);
}

// Tri Nguyen: Phones. Short S shaped road between two stacked guild cards. `flip` mirrors it so the road wiggles left, then right.
export function CardLink({ flip }: { flip: boolean }) {
	return (
		<div className="relative mx-auto h-[74px] w-[92px]">
			<RoadSvg
				road={13}
				width={92}
				height={74}
				paths={[
					flip ? "M46 0C0 25 92 49 46 74" : "M46 0C92 25 0 49 46 74",
				]}
			/>
			<Sparkle style={{ left: flip ? 80 : 12, top: 37 }} />
		</div>
	);
}
