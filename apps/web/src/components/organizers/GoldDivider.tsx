import type { CSSProperties } from "react";
import { cn } from "@/lib/utils/client/cn";

// Tri Nguyen: Four point gold star from the Figma tier labels and the road sparkles.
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
			style={style}
			viewBox="0 0 16 16"
			className={cn("shrink-0 fill-cq-gold", className)}
		>
			<path d="M8 0l1.8 6.2L16 8l-6.2 1.8L8 16l-1.8-6.2L0 8l6.2-1.8z" />
		</svg>
	);
}

type TierHeadingProps = {
	id: string;
	children: string;
	className?: string;
};

// Tri Nguyen: Figma "Tier" label ("— ✦ TIER I · THE CROWN ✦ —"). It is the <h2> of each tier. The parchment pill hides the magic road where they cross.
export function TierHeading({ id, children, className }: TierHeadingProps) {
	return (
		<div
			className={cn(
				"relative z-10 mx-auto flex w-fit max-w-full items-center gap-2 rounded-lg bg-cq-parchment px-3.5 py-1.5 lg:gap-3",
				className,
			)}
		>
			<span
				aria-hidden
				className="h-0.5 w-6 shrink-0 bg-cq-gold sm:w-12"
			/>
			<GoldStar className="size-2 lg:size-2.5" />
			<h2
				id={id}
				className="whitespace-nowrap font-grenze text-sm font-semibold uppercase tracking-[0.2em] text-[#B07F22] lg:text-[17px]"
			>
				{children}
			</h2>
			<GoldStar className="size-2 lg:size-2.5" />
			<span
				aria-hidden
				className="h-0.5 w-6 shrink-0 bg-cq-gold sm:w-12"
			/>
		</div>
	);
}

// Tri Nguyen: Small "— MEMBERS —" label inside each guild card.
export function MembersRule({ children }: { children: string }) {
	return (
		<div aria-hidden className="flex items-center gap-2">
			<span className="h-0.5 w-11 bg-cq-gold" />
			<span className="font-grenze text-xs font-semibold uppercase tracking-[0.18em] text-[#B07F22]">
				{children}
			</span>
			<span className="h-0.5 w-11 bg-cq-gold" />
		</div>
	);
}
