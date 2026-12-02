import { useId } from "react";

// Tri Nguyen: Outline, stitching, and shadow from Figma "Bookmark · ..." in "Tracks · Book of Tracks" (182:322).
const OUTLINE = "#5A3A22";
const STITCH = "#D7A33D";
// Tri Nguyen: Paths on the Figma 50px tall ribbon with the tip at x = 0. The body runs 1000 units left, longer than any ribbon,
// so the cloth and its stitching are each one path and the tail can never come apart from the body.
const CLOTH = "M-1001 0.75H-0.75L-15 25L-0.75 49.25H-1001Z";
const SEAM = "M-1001 5H-6L-21 25L-6 45H-1001";

// Tri Nguyen: Figma bookmark ribbon. A swallowtail in the track's top to bottom gradient, with a brown outline and gold stitching that follows the notch.
// "xMaxYMid slice" scales the drawing to the ribbon's height and pins the tip to the right edge, so the notch keeps its shape at any width
// and the extra body is cropped on the left. The left border draws the outline the crop removes.
// Place it as the first child of a `relative` element; the label goes on top. On desktop the left end tucks behind the book.
export default function RibbonShape({
	shades,
}: {
	shades: readonly [top: string, middle: string, bottom: string];
}) {
	// Tri Nguyen: useId contains colons, which some browsers reject inside url(#...).
	const fill = `${useId().replace(/:/g, "")}-fill`;

	return (
		<svg
			aria-hidden
			viewBox="-1000 0 1000 50"
			preserveAspectRatio="xMaxYMid slice"
			className="pointer-events-none absolute inset-0 size-full border-l-[1.5px] drop-shadow-[2px_3px_5px_rgba(64,33,15,0.3)]"
			style={{ borderColor: OUTLINE }}
		>
			<defs>
				<linearGradient id={fill} x2="0" y2="1">
					<stop offset="0" stopColor={shades[0]} />
					<stop offset="0.45" stopColor={shades[1]} />
					<stop offset="1" stopColor={shades[2]} />
				</linearGradient>
			</defs>
			<path
				d={CLOTH}
				fill={`url(#${fill})`}
				stroke={OUTLINE}
				strokeWidth={1.5}
			/>
			<path
				d={SEAM}
				fill="none"
				stroke={STITCH}
				strokeWidth={1.2}
				strokeDasharray="4 3"
				opacity={0.85}
			/>
		</svg>
	);
}
