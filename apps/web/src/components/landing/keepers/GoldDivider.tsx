import GoldStar from "@/components/storybook/GoldStar";
import { MOONLIT_TEXT } from "@/components/storybook/NightValley";
import { cn } from "@/lib/utils/client/cn";

// Tri Nguyen: Figma "Divider · ..." used above the windows and the wheel: thin gold lines, small gold stars, and gold caps text between.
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
			<GoldStar className="size-2.5 text-cq-gold" />
			<p
				className={cn(
					"font-grenze text-[13px] font-semibold uppercase tracking-[0.2em] text-[#B07F22] lg:text-base",
					night && MOONLIT_TEXT,
				)}
			>
				{label}
			</p>
			<GoldStar className="size-2.5 text-cq-gold" />
			<span
				aria-hidden
				className="h-0.5 w-6 shrink-0 bg-cq-gold lg:w-[60px]"
			/>
		</div>
	);
}
