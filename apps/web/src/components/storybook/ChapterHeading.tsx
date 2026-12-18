import type { ReactNode } from "react";
import Reveal from "@/components/schedule/sky/Reveal";
import { cn } from "@/lib/utils/client/cn";
import { HEADING_ART } from "./assets";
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
	// Tri Nguyen: dusk draws the title and subtitle in cream and puts the Figma "Divider (simple)" art under the title (Figma 481:301 desktop, 486:99 mobile). The title gap to the divider is 24px on phones and 13px on desktop, measured from Figma. The dusk divider replaces the decor art, so decor is not drawn when dusk is set. Opt in only, so headings that do not pass it render as before.
	dusk?: boolean;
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
	dusk = false,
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
					dusk && "font-metamorphous text-[40px] font-normal leading-normal text-cq-cream lg:text-[60px]",
					night && MOONLIT_TEXT,
					decor && "relative isolate",
					titleClassName,
				)}
			>
				{!dusk && decor}
				<InkText text={title} />
			</h2>
			{dusk && (
				<img
					src={HEADING_ART.divider}
					alt=""
					aria-hidden
					className="mt-6 h-[15px] w-[210px] lg:mt-[13px] lg:h-[25px] lg:w-[340px]"
				/>
			)}
			{subtitle && (
				<p
					className={cn(
						"mt-3 font-grenze text-[17px] leading-snug text-cq-ink lg:text-[22px]",
						night && MOONLIT_TEXT,
						dusk && "text-cq-cream/85",
					)}
				>
					{subtitle}
				</p>
			)}
		</Reveal>
	);
}
