import GoldStar from "@/components/storybook/GoldStar";
import { MOONLIT_TEXT } from "@/components/storybook/NightValley";
import { cn } from "@/lib/utils/client/cn";

type TierHeadingProps = {
	id: string;
	children: string;
	className?: string;
	// Tri Nguyen: night is moonlit gold (MOONLIT_TEXT) for labels over the dark sky (Tier I), day is the old gold on parchment.
	tone?: "day" | "night";
};

// Tri Nguyen: Figma "Tier" label ("— ✦ TIER I · THE CROWN ✦ —"). It is the <h2> of each tier. No pill: the night sky and magic road show around it.
export function TierHeading({
	id,
	children,
	className,
	tone = "day",
}: TierHeadingProps) {
	const night = tone === "night";
	const line = cn(
		"h-0.5 w-6 shrink-0 sm:w-12",
		night ? "bg-cq-moon" : "bg-cq-gold",
	);
	const star = cn(
		"size-2 lg:size-2.5",
		night ? "text-cq-moon" : "text-cq-gold",
	);

	return (
		<div
			className={cn(
				"relative z-10 mx-auto flex w-fit max-w-full items-center gap-2 lg:gap-3",
				// Tri Nguyen: Day labels sit on the magic road in Tier II, so a soft parchment glow fades the road out under the words.
				!night &&
					"bg-[radial-gradient(closest-side,rgba(246,236,214,1)_60%,rgba(246,236,214,0))] px-6 py-4",
				className,
			)}
		>
			<span aria-hidden className={line} />
			<GoldStar className={star} />
			<h2
				id={id}
				className={cn(
					"whitespace-nowrap font-grenze text-sm font-semibold uppercase tracking-[0.2em] lg:text-[17px]",
					night ? MOONLIT_TEXT : "text-[#B07F22]",
				)}
			>
				{children}
			</h2>
			<GoldStar className={star} />
			<span aria-hidden className={line} />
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
