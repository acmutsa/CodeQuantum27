import type { ReactNode } from "react";
import Reveal from "@/components/schedule/sky/Reveal";
import { cn } from "@/lib/utils/client/cn";
import InkText from "./InkText";

type ChapterHeadingProps = {
	id: string;
	title: string;
	subtitle?: ReactNode;
	className?: string;
};

// Tri Nguyen: Section title used by every chapter (blackletter title, short subtitle). id goes on the <h2> so each <section> can point at it with aria-labelledby.
// Tri Nguyen: The title inks in letter by letter the first time it scrolls into view (InkText).
export default function ChapterHeading({
	id,
	title,
	subtitle,
	className,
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
				className="mt-1 font-gotisch text-[44px] font-bold leading-[1.05] text-cq-title lg:text-[76px]"
			>
				<InkText text={title} />
			</h2>
			{subtitle && (
				<p className="mt-3 font-grenze text-[17px] leading-snug text-cq-ink lg:text-[22px]">
					{subtitle}
				</p>
			)}
		</Reveal>
	);
}
