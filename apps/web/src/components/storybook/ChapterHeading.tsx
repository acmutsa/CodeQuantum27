import type { ReactNode } from "react";
import Reveal from "@/components/schedule/sky/Reveal";
import { cn } from "@/lib/utils/client/cn";
import InkText from "./InkText";
import { MOONLIT_TEXT } from "./NightValley";

type ChapterHeadingProps = {
	id: string;
	title: string;
	subtitle?: ReactNode;
	className?: string;
	// Tri Nguyen: night draws the title and subtitle in moonlit gold, for headings that sit on the NightValley sky.
	night?: boolean;
	// Tri Nguyen: Decorative art drawn around the title (the Tracks rose garland). It sits inside the <h2>, which is sized to the title, so it can be placed in % of the title.
	decor?: ReactNode;
	titleClassName?: string;
};

// Tri Nguyen: Section title used by every chapter (blackletter title, short subtitle). id goes on the <h2> so each <section> can point at it with aria-labelledby.
// Tri Nguyen: The title inks in letter by letter the first time it scrolls into view (InkText).
export default function ChapterHeading({
	id,
	title,
	subtitle,
	className,
	night = false,
	decor,
	titleClassName,
}: ChapterHeadingProps) {
	return (
		<Reveal
			className={cn(
				"relative z-10 mx-auto flex max-w-[1180px] flex-col items-center px-5 text-center",
				className,
			)}
		>
			<h2
				id={id}
				className={cn(
					"mt-1 font-gotisch text-[44px] font-bold leading-[1.05] text-cq-title lg:text-[76px]",
					night && MOONLIT_TEXT,
					decor && "relative isolate",
					titleClassName,
				)}
			>
				{decor}
				<InkText text={title} />
			</h2>
			{subtitle && (
				<p
					className={cn(
						"mt-3 font-grenze text-[17px] leading-snug text-cq-ink lg:text-[22px]",
						night && MOONLIT_TEXT,
					)}
				>
					{subtitle}
				</p>
			)}
		</Reveal>
	);
}
