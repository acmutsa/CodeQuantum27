import type { CSSProperties } from "react";
import { cn } from "@/lib/utils/client/cn";

// Tri Nguyen: Small four point star from the Figma dividers and tier labels, also the sparkles around the Order wheel.
// It fills with currentColor, so callers set its size and color with className.
export default function GoldStar({
	className,
	style,
}: {
	className?: string;
	style?: CSSProperties;
}) {
	return (
		<svg
			aria-hidden
			viewBox="0 0 10 10"
			className={cn("shrink-0", className)}
			style={style}
		>
			<path
				d="M5 0 6.1 3.9 10 5 6.1 6.1 5 10 3.9 6.1 0 5 3.9 3.9z"
				fill="currentColor"
			/>
		</svg>
	);
}
