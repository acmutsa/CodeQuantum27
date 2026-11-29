import type { CSSProperties } from "react";
import { MOONLIT_TEXT } from "@/components/storybook/NightValley";
import { cn } from "@/lib/utils/client/cn";

// Tri Nguyen: Figma "Divider · ..." used above the windows and the wheel: thin gold lines, small gold stars, and gold caps text between.
// Kept generic so the /organizers page can reuse it for its tier headings.
export default function GoldDivider({
	label,
	className,
	night = false,
}: {
	label: string;
	className?: string;
	// Tri Nguyen: night is the moonlit gold label for dividers on the NightValley sky.
	night?: boolean;
}) {
	return (
		<div
			className={cn(
				"relative z-10 mx-auto flex max-w-full items-center justify-center gap-2 px-5 lg:gap-3",
				className,
			)}
		>
			<span
				aria-hidden
				className="h-0.5 w-6 shrink-0 bg-cq-gold lg:w-[60px]"
			/>
			<GoldStar />
			<p
				className={cn(
					"font-grenze text-[13px] font-semibold uppercase tracking-[0.2em] text-[#B07F22] lg:text-base",
					night && MOONLIT_TEXT,
				)}
			>
				{label}
			</p>
			<GoldStar />
			<span
				aria-hidden
				className="h-0.5 w-6 shrink-0 bg-cq-gold lg:w-[60px]"
			/>
		</div>
	);
}

// Tri Nguyen: Small four point star, also used for the sparkles around the wheel.
export function GoldStar({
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
			className={cn("size-2.5 shrink-0 text-cq-gold", className)}
			style={style}
		>
			<path
				d="M5 0 6.1 3.9 10 5 6.1 6.1 5 10 3.9 6.1 0 5 3.9 3.9z"
				fill="currentColor"
			/>
		</svg>
	);
}
