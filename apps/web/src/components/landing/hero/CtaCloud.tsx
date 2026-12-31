import Image from "next/image";
import SmartLink from "@/components/storybook/SmartLink";
import { cn } from "@/lib/utils/client/cn";
import type { CtaCloud as CtaCloudData } from "../content";

type CtaCloudProps = {
	cloud: CtaCloudData;
	// Tri Nguyen: Natural size of the art, so next/image can reserve the right box before it loads.
	width: number;
	height: number;
	// Tri Nguyen: Rendered size hint for next/image (the box itself is sized by className).
	sizes: string;
	// Tri Nguyen: Offsets the idle bob so the four clouds never move in sync.
	bobDelayMs: number;
	priority?: boolean;
	className?: string;
};

// Tri Nguyen: One hero cloud (Figma "CTA Cloud"). The lettering is painted into the art, so the image is decorative and the label lives on the link.
// The outer box bobs, the link inside lifts and grows on hover or focus. They are split because both use transform.
// Clouds with href null cannot be clicked (SmartLink renders a span). On hover or focus they crossfade to the same cloud reading "Coming Soon" (cloud.soonArt). Both files have the same pixel size, so the soon art sits exactly on top of the original.
export default function CtaCloud({
	cloud,
	width,
	height,
	sizes,
	bobDelayMs,
	priority,
	className,
}: CtaCloudProps) {
	const isComingSoon = cloud.href === null;

	return (
		<div
			className={cn(
				"group relative motion-safe:animate-cq-bob",
				className,
			)}
			style={{ animationDelay: `${bobDelayMs}ms` }}
		>
			<SmartLink
				href={cloud.href}
				ariaLabel={cloud.label}
				className={cn(
					"block rounded-[40%] drop-shadow-[0_12px_22px_rgba(105,56,107,0.18)] transition-transform duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-gold focus-visible:ring-offset-4 focus-visible:ring-offset-cq-parchment motion-safe:group-focus-within:-translate-y-1.5 motion-safe:group-focus-within:scale-[1.04] motion-safe:group-hover:-translate-y-1.5 motion-safe:group-hover:scale-[1.04]",
					isComingSoon && "relative cursor-not-allowed",
				)}
			>
				<Image
					src={cloud.art}
					alt=""
					width={width}
					height={height}
					sizes={sizes}
					unoptimized
					priority={priority}
					className={cn(
						"h-auto w-full",
						isComingSoon &&
							"transition-opacity duration-500 ease-out group-focus-within:opacity-0 group-hover:opacity-0",
					)}
				/>
				{isComingSoon && (
					<Image
						src={cloud.soonArt}
						alt=""
						width={width}
						height={height}
						sizes={sizes}
						unoptimized
						className="pointer-events-none absolute inset-0 h-auto w-full opacity-0 transition-opacity duration-500 ease-out group-focus-within:opacity-100 group-hover:opacity-100"
					/>
				)}
			</SmartLink>
		</div>
	);
}
