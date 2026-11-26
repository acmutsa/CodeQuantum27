import SmartLink from "@/components/storybook/SmartLink";
import { linkedInUrl } from "@/components/storybook/order";
import { cn } from "@/lib/utils/client/cn";

type LinkedInCoinProps = {
	name: string;
	// Tri Nguyen: Straight from order.ts. null renders nothing, so callers do not need their own check.
	handle: string | null;
	// Tri Nguyen: "handle" shows the gold coin plus "/in/handle" (directors and leads). "coin" is the coin alone (members).
	variant?: "handle" | "coin";
	className?: string;
};

// Tri Nguyen: Figma "LinkedIn icon". A small gold coin with "in" on it, linking to the person's LinkedIn in a new tab (SmartLink adds noopener).
// Shared by the landing Keepers wheel and the /organizers page.
export default function LinkedInCoin({
	name,
	handle,
	variant = "handle",
	className,
}: LinkedInCoinProps) {
	if (!handle) return null;
	const isCoin = variant === "coin";

	return (
		<SmartLink
			href={linkedInUrl(handle)}
			ariaLabel={`${name} on LinkedIn (opens in a new tab)`}
			className={cn(
				"group inline-flex items-center gap-1.5 rounded-full py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-gold lg:gap-2",
				className,
			)}
		>
			<span
				aria-hidden
				className={cn(
					"flex shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#5A3A22] bg-gradient-to-b from-[#F7D473] to-[#C78F2B] pb-px font-grenze font-semibold leading-none text-cq-title transition-transform group-hover:scale-110 motion-reduce:transition-none",
					isCoin
						? "size-[26px] text-base"
						: "size-[22px] text-[13.5px] lg:size-6 lg:text-[15px]",
				)}
			>
				in
			</span>
			{!isCoin && (
				<span
					aria-hidden
					className="whitespace-nowrap font-grenze text-sm font-semibold text-[#9E6E1A] underline underline-offset-2 group-hover:text-cq-plum lg:text-[15px]"
				>
					/in/{handle}
				</span>
			)}
		</SmartLink>
	);
}
