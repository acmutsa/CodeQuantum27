import Image from "next/image";
import SmartLink from "@/components/storybook/SmartLink";
import { cn } from "@/lib/utils/client/cn";
import { type CtaCloud as CtaCloudData, HERO_COPY } from "../content";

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
// Clouds with href null cannot be clicked (SmartLink renders a span) and show a "Coming soon" caption on hover.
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
					isComingSoon && "cursor-not-allowed",
				)}
			>
				<Image
					src={cloud.art}
					alt=""
					width={width}
					height={height}
					sizes={sizes}
					priority={priority}
					className="h-auto w-full"
				/>
				{/* Tri Nguyen: Readable name for screen readers on the placeholder span, which has no role to carry its aria-label. */}
				{isComingSoon && <span className="sr-only">{cloud.label}</span>}
			</SmartLink>
			{isComingSoon && (
				<p className="pointer-events-none absolute inset-x-0 top-full -mt-2 text-center font-grenze text-[15px] italic text-cq-muted opacity-0 transition-opacity duration-300 group-focus-within:opacity-100 group-hover:opacity-100 lg:text-base">
					{HERO_COPY.comingSoon}
				</p>
			)}
		</div>
	);
}
