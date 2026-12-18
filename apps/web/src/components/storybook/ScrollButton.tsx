import type { ReactNode } from "react";
import { cn } from "@/lib/utils/client/cn";
import { SCROLL_BUTTON_ART } from "./assets";
import type { Href } from "./routes";
import SmartLink from "./SmartLink";

type ScrollButtonProps = {
	href: Href;
	children: ReactNode;
	size?: "md" | "lg";
	className?: string;
	ariaCurrent?: "page";
};

// Tri Nguyen: Figma "Button / Scroll" (483:31). A cream parchment scroll with rolled ends that replaces boxed buttons on the storybook pages.
// On hover the ends slide out a little and the paper slides out under them so no gap opens, and the label turns gold.
// The paper grows on a layer behind the label, so the button keeps its width and nearby items do not shift.
// Reduced motion keeps the color change only.
export default function ScrollButton({
	href,
	children,
	size = "md",
	className,
	ariaCurrent,
}: ScrollButtonProps) {
	return (
		<SmartLink
			href={href}
			ariaCurrent={ariaCurrent}
			className={cn(
				"group inline-flex items-stretch drop-shadow-[0_5px_5px_rgba(61,36,64,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cq-parchment",
				size === "md" ? "h-[52px]" : "h-[66px]",
				href === null && "cursor-not-allowed opacity-70",
				className,
			)}
		>
			<ScrollFace size={size}>{children}</ScrollFace>
		</SmartLink>
	);
}

// Tri Nguyen: The rolls and paper of the scroll, shared by ScrollButton and the book's page turn buttons.
// It needs a parent with the "group" class so hover reaches it.
export function ScrollFace({
	size = "md",
	children,
}: {
	size?: "md" | "lg";
	children: ReactNode;
}) {
	const roll = cn(
		"relative z-10 h-full w-5 shrink-0 bg-contain bg-no-repeat transition-transform duration-300",
		size === "lg" && "w-[25px]",
	);

	return (
		<>
			<span
				aria-hidden
				className={cn(roll, "motion-safe:group-hover:-translate-x-1.5")}
				style={{
					backgroundImage: `url(${SCROLL_BUTTON_ART.rollLeft})`,
				}}
			/>
			<span
				className={cn(
					"relative isolate flex items-center whitespace-nowrap px-[22px] font-grenze font-semibold text-cq-dusk-7 transition-colors duration-300 group-hover:text-[#B07F22]",
					size === "md" ? "text-lg" : "px-7 text-xl",
				)}
			>
				{/* Tri Nguyen: The paper tucks 1.5 under each roll (the Figma paper overlaps the rolls) and reaches out another 1.5 on hover, the distance the rolls travel. It repeats sideways like the Figma tiled fill instead of stretching, so the torn edges never smear. */}
				<span
					aria-hidden
					className="absolute inset-y-0 -left-1.5 -right-1.5 -z-10 bg-[length:auto_100%] bg-repeat-x bg-left transition-[left,right] duration-300 motion-safe:group-hover:-left-3 motion-safe:group-hover:-right-3"
					style={{
						backgroundImage: `url(${SCROLL_BUTTON_ART.parchment})`,
					}}
				/>
				{children}
			</span>
			<span
				aria-hidden
				className={cn(roll, "motion-safe:group-hover:translate-x-1.5")}
				style={{
					backgroundImage: `url(${SCROLL_BUTTON_ART.rollRight})`,
				}}
			/>
		</>
	);
}
