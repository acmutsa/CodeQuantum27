import { KEEPERS_ART } from "@/components/storybook/assets";
import { cn } from "@/lib/utils/client/cn";

// Tri Nguyen: Figma "Leads" and "Organizers" labels (Dusk v2 492:31..34 desktop, 492:42..45 phones): gold text with the flourish art on both sides, the right one mirrored.
// flourish sets the art's width per breakpoint, since Figma draws it narrower on phones and narrower again beside "Organizers".
export default function FlourishLabel({
	label,
	flourish,
	className,
}: {
	label: string;
	flourish: string;
	className?: string;
}) {
	const art = (mirror?: boolean) => (
		<img
			src={KEEPERS_ART.flourish}
			alt=""
			aria-hidden
			className={cn("h-auto shrink-0", flourish, mirror && "-scale-x-100")}
		/>
	);
	return (
		<div
			className={cn(
				"relative z-10 mx-auto flex max-w-full items-center justify-center gap-3 px-5 lg:gap-6",
				className,
			)}
		>
			{art()}
			<p className="font-metamorphous text-[22px] leading-normal text-cq-rolegold lg:text-[30px]">
				{label}
			</p>
			{art(true)}
		</div>
	);
}
