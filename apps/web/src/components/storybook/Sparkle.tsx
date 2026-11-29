import type { CSSProperties } from "react";
import { cn } from "@/lib/utils/client/cn";
import { sparklePointsAttr } from "./sparkle-math";

export {
	SPARKLE_INNER_RATIO,
	SPARKLE_SIZES,
	sparklePoints,
	sparklePointsAttr,
} from "./sparkle-math";

type SparkleProps = {
	// Tri Nguyen: Width and height in px. Figma uses 10, 12, 14, and 16.
	size?: number;
	className?: string;
	style?: CSSProperties;
};

// Tri Nguyen: Figma "Sparkle" from the organizers Branches frame: a 4 point star (inner radius 0.32) in cq-gold with no stroke.
// It twinkles with motion-safe only and has a soft gold glow, so with reduced motion it stays still but visible.
export default function Sparkle({ size = 14, className, style }: SparkleProps) {
	return (
		<svg
			aria-hidden
			width={size}
			height={size}
			viewBox={`0 0 ${size} ${size}`}
			overflow="visible"
			className={cn(
				"pointer-events-none shrink-0 fill-cq-gold [filter:drop-shadow(0_0_3px_rgba(215,163,61,0.7))] motion-safe:animate-cq-twinkle",
				className,
			)}
			style={style}
		>
			<polygon points={sparklePointsAttr(size / 2)} />
		</svg>
	);
}
