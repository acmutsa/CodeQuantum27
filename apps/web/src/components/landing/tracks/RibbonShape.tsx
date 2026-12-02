import { useId } from "react";

// Tri Nguyen: Vertical shading on the ribbon cloth, lighter on top and darker underneath (same stops in CSS and SVG).
const SHADE =
	"linear-gradient(to bottom, rgba(255,255,255,0.2), rgba(255,255,255,0) 45%, rgba(0,0,0,0.24))";
const OUTLINE = "#4A2A1C";
const STITCH = "#E9C46A";
// Tri Nguyen: The notched tail on the 18 x 40 grid.
const TAIL = "M0 0H18L7 20L18 40H0Z";

// Tri Nguyen: Figma "Bookmark · ..." ribbon cloth. A swallowtail ribbon in the track color with a dark outline and gold stitching that follows the notch.
// It stretches to any width: the body is a CSS box and only the notched tail is an SVG (drawn at 18 x 40, scaled to the ribbon height).
// Place it as the first child of a `relative` element; the label goes on top. On desktop the left end tucks behind the book.
export default function RibbonShape({ color }: { color: string }) {
	// Tri Nguyen: useId contains colons, which some browsers reject inside url(#...).
	const id = useId().replace(/:/g, "");
	const clip = `${id}-clip`;
	const shade = `${id}-shade`;

	return (
		<span
			aria-hidden
			className="pointer-events-none absolute inset-0 flex drop-shadow-[0_2px_2px_rgba(61,36,64,0.3)]"
		>
			<span
				className="relative flex-1 border-y-2 border-l-2"
				style={{
					borderColor: OUTLINE,
					background: `${SHADE}, ${color}`,
				}}
			>
				{/* Tri Nguyen: Stitch line centers sit 10% in from the ribbon's outer edge to meet the tail stitch (y 4 and 36 of 40).
				    Percentages here are of the box inside the 2px border, so 10% - 2.1px = (10% of full height) - 2px border - 0.5px half line. */}
				<span
					className="absolute inset-y-[calc(10%-2.1px)] left-[4px] right-0 border-y border-l border-dashed"
					style={{ borderColor: STITCH }}
				/>
			</span>
			<svg
				viewBox="0 0 18 40"
				preserveAspectRatio="none"
				className="-ml-px aspect-[18/40] h-full shrink-0"
			>
				<defs>
					<clipPath id={clip}>
						<path d={TAIL} />
					</clipPath>
					<linearGradient id={shade} x1="0" y1="0" x2="0" y2="1">
						<stop offset="0" stopColor="#fff" stopOpacity="0.2" />
						<stop offset="0.45" stopColor="#fff" stopOpacity="0" />
						<stop offset="1" stopColor="#000" stopOpacity="0.24" />
					</linearGradient>
				</defs>
				<g clipPath={`url(#${clip})`}>
					<path d={TAIL} fill={color} />
					<path d={TAIL} fill={`url(#${shade})`} />
					{/* Tri Nguyen: Stroke is twice the outline width and clipped to the shape, so only the inner half shows, matching the 2px CSS border. */}
					<path
						d="M0 0H18L7 20L18 40H0"
						fill="none"
						stroke={OUTLINE}
						strokeWidth={4}
						vectorEffect="non-scaling-stroke"
					/>
				</g>
				<path
					d="M0 4H11.2L2.4 20L11.2 36H0"
					fill="none"
					stroke={STITCH}
					strokeWidth={1}
					strokeDasharray="3 2"
					vectorEffect="non-scaling-stroke"
				/>
			</svg>
		</span>
	);
}
