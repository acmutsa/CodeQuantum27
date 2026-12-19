import Reveal from "./Reveal";

type DayHeaderProps = {
	headingId: string;
	title: string;
	label: string;
};

// Tri Nguyen: "Hack Day" title with the date line under it, centered (Figma 483:118/119 desktop, 487:108/109 phones).
// The fixed line heights keep its desktop height at HEADER_HEIGHT in sky-layout.ts (40 + 62 + 12 + 27 = 141px), which the card and art positions count from. Change both together.
export default function DayHeader({ headingId, title, label }: DayHeaderProps) {
	return (
		<header className="relative z-20 px-6 pt-9 text-center lg:pt-10">
			<Reveal>
				<h2
					id={headingId}
					className="font-metamorphous text-[36px] leading-[43px] text-cq-rolegold lg:text-[52px] lg:leading-[62px]"
				>
					{title}
				</h2>
				<p className="mt-2.5 font-grenze text-base font-medium leading-[19px] text-cq-cream lg:mt-3 lg:text-[22px] lg:leading-[27px]">
					{label}
				</p>
			</Reveal>
		</header>
	);
}
