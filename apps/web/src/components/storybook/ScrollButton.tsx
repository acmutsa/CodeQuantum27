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

// Tri Nguyen: Figma "Scroll Button". A parchment scroll with rolled ends that replaces boxed buttons on the storybook pages.
// On hover the ends slide out a little and the label turns gold. Reduced motion keeps the color change only.
export default function ScrollButton({
	href,
	children,
	size = "md",
	className,
	ariaCurrent,
}: ScrollButtonProps) {
	const roll = cn(
		"h-full w-[13px] shrink-0 bg-contain bg-no-repeat transition-transform duration-300",
		size === "lg" && "w-[16px]",
	);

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
			<span
				aria-hidden
				className={cn(roll, "motion-safe:group-hover:-translate-x-1.5")}
				style={{
					backgroundImage: `url(${SCROLL_BUTTON_ART.rollLeft})`,
				}}
			/>
			<span
				className={cn(
					"flex items-center whitespace-nowrap bg-[length:100%_100%] px-[22px] font-grenze font-semibold text-cq-title transition-colors duration-300 group-hover:text-[#B07F22]",
					size === "md" ? "text-lg" : "px-7 text-[21px]",
				)}
				style={{
					backgroundImage: `url(${SCROLL_BUTTON_ART.parchment})`,
				}}
			>
				{children}
			</span>
			<span
				aria-hidden
				className={cn(roll, "motion-safe:group-hover:translate-x-1.5")}
				style={{
					backgroundImage: `url(${SCROLL_BUTTON_ART.rollRight})`,
				}}
			/>
		</SmartLink>
	);
}
