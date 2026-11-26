import type { ReactNode } from "react";
import Reveal from "@/components/schedule/sky/Reveal";
import { cn } from "@/lib/utils/client/cn";

type ChapterHeadingProps = {
	id: string;
	chapter?: string;
	title: string;
	subtitle?: ReactNode;
	className?: string;
};

// Tri Nguyen: Section title used by every chapter ("CHAPTER II" in gold, blackletter title, short subtitle). id goes on the <h2> so each <section> can point at it with aria-labelledby.
export default function ChapterHeading({
	id,
	chapter,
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
			{chapter && (
				<p className="font-grenze text-[15px] font-semibold uppercase tracking-[0.2em] text-[#B07F22] lg:text-lg">
					{chapter}
				</p>
			)}
			<h2
				id={id}
				className="mt-1 font-gotisch text-[44px] font-bold leading-[1.05] text-cq-title lg:text-[76px]"
			>
				{title}
			</h2>
			{subtitle && (
				<p className="mt-3 font-grenze text-[17px] leading-snug text-cq-ink lg:text-[22px]">
					{subtitle}
				</p>
			)}
		</Reveal>
	);
}
