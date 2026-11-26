import Image from "next/image";
import { GUILD_BANNER_ART } from "@/components/storybook/assets";
import type { Guild } from "@/components/storybook/order";
import { cn } from "@/lib/utils/client/cn";

type GuildBannerProps = {
	guild: Guild;
	// Tri Nguyen: Set the width here (for example "w-[82px] lg:w-[116px]"). The height and label size follow it.
	className?: string;
	// Tri Nguyen: Rendered width range for next/image, like "116px".
	sizes: string;
	priority?: boolean;
};

// Tri Nguyen: Figma "Team Banner (illustrated)". The hanging banner art has a blank band at the top, and the guild label sits in it as live text.
// The label is sized in container units (cqw) so it scales with the banner at every width.
export default function GuildBanner({
	guild,
	className,
	sizes,
	priority,
}: GuildBannerProps) {
	const isLong = guild.label.length > 8;

	return (
		<div
			className={cn(
				"relative aspect-[300/570] shrink-0 [container-type:inline-size]",
				className,
			)}
		>
			<Image
				src={GUILD_BANNER_ART[guild.banner]}
				alt=""
				aria-hidden
				fill
				sizes={sizes}
				priority={priority}
				className="object-contain"
			/>
			<span
				className={cn(
					"absolute inset-x-[11%] top-[12.4%] flex h-[9.6%] items-center justify-center whitespace-nowrap text-center font-gotisch font-bold leading-none text-[#FFF7E5] [text-shadow:0_1px_1px_rgba(51,26,13,0.55)]",
					isLong ? "text-[length:10.8cqw]" : "text-[length:12.5cqw]",
				)}
			>
				{guild.label}
			</span>
		</div>
	);
}
