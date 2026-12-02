import Reveal from "@/components/schedule/sky/Reveal";
import SmartLink from "@/components/storybook/SmartLink";
import { cn } from "@/lib/utils/client/cn";
import { CTA_COPY, ORGANIZER_IDS } from "./content";

// Tri Nguyen: Figma "CTA · Take a seat in the Order". An empty plum pane with a "?" (the seat waiting for you), the title, and the organizer button.
export default function JoinCta() {
	const titleId = `${ORGANIZER_IDS.cta}-title`;
	// Tri Nguyen: CTA_COPY.href is null until an organizer page exists. SmartLink then renders a plain span with a "Coming soon" tooltip that cannot be clicked.
	const isPlaceholder = CTA_COPY.href === null;

	return (
		<section
			id={ORGANIZER_IDS.cta}
			aria-labelledby={titleId}
			className="px-5 pb-6 pt-16 lg:pb-10 lg:pt-24"
		>
			<Reveal className="flex flex-col items-center text-center">
				{/* Tri Nguyen: Stone ring, plum glass ring, then a cream center with the "?". */}
				<div
					aria-hidden
					className="flex size-[120px] items-center justify-center rounded-full border-[3px] border-[#5A3A22] bg-[#E3C99E] lg:size-[150px]"
				>
					<div className="flex size-[86%] items-center justify-center rounded-full border-[2.5px] border-[#5A3A22] bg-[#854D87]">
						<div className="flex size-[77%] items-center justify-center rounded-full border-[2.5px] border-[#5A3A22] bg-[#FFF7E5] font-gotisch text-[44px] font-bold text-cq-plum lg:text-[54px]">
							?
						</div>
					</div>
				</div>
				<h2
					id={titleId}
					className="mt-7 font-gotisch text-[38px] font-bold leading-tight text-cq-title lg:mt-9 lg:text-[56px]"
				>
					{CTA_COPY.title}
				</h2>
				<SmartLink
					href={CTA_COPY.href}
					ariaLabel={CTA_COPY.button}
					className={cn(
						"mt-8 inline-block rounded-xl border-[2.5px] border-cq-gold bg-cq-plum px-10 py-[15px] font-grenze text-lg font-semibold text-[#FFF7E5] shadow-[0_3px_0_rgba(90,58,34,0.35)] lg:mt-11 lg:text-xl",
						isPlaceholder
							? "cursor-not-allowed opacity-80"
							: "transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cq-parchment",
					)}
				>
					{CTA_COPY.button}
				</SmartLink>
			</Reveal>
		</section>
	);
}
