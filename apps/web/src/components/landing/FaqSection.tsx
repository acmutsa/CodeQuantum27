"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import Image from "next/image";
import { Accordion, AccordionItem } from "@/components/shadcn/ui/accordion";
import { DRAGON_ART, SCENERY_ART } from "@/components/storybook/assets";
import ChapterHeading from "@/components/storybook/ChapterHeading";
import CloudBank from "@/components/storybook/CloudBank";
import { EXTERNAL_LINKS, SECTION_IDS } from "@/components/storybook/routes";
import SmartLink from "@/components/storybook/SmartLink";
import { FAQ_COPY } from "./content";

const HEADING_ID = "faq-title";

// Tri Nguyen: Questions from the Village (Figma 182:423 desktop, 182:630 mobile). Cream accordion rows, a Discord line, then the village skyline sinking into the cloud bank above the footer.
// Client component because the Radix accordion handles open state, keyboard arrows, and aria-expanded for us.
export default function FaqSection() {
	return (
		<section
			id={SECTION_IDS.faq}
			aria-labelledby={HEADING_ID}
			className="relative scroll-mt-16 overflow-x-clip bg-cq-parchment pt-10 lg:scroll-mt-[72px] lg:pt-[80px]"
		>
			<div className="relative mx-auto max-w-[1440px]">
				{/* Tri Nguyen: Gold dragon perched beside the title. Desktop only, where the 1440 stage leaves room for it next to the long title. */}
				<div
					aria-hidden
					className="pointer-events-none absolute right-[6.25%] top-[10px] hidden aspect-[180/98] w-[180px] opacity-80 motion-safe:animate-cq-float-slow lg:block"
				>
					<Image
						src={DRAGON_ART.gold}
						alt=""
						fill
						sizes="180px"
						className="object-contain"
					/>
				</div>
				<ChapterHeading
					id={HEADING_ID}
					title={FAQ_COPY.title}
					className="max-w-[900px]"
				/>
			</div>

			<Accordion
				type="single"
				collapsible
				className="relative z-10 mx-auto mt-6 flex max-w-[928px] flex-col gap-3.5 px-6 lg:mt-10"
			>
				{FAQ_COPY.items.map((item) => (
					<AccordionItem
						key={item.question}
						value={item.question}
						className="rounded-[14px] border-[1.5px] border-[#D9C49A] bg-[#FFF8E9]"
					>
						<AccordionPrimitive.Header>
							<AccordionPrimitive.Trigger className="group flex min-h-[64px] w-full items-center justify-between gap-4 rounded-[14px] px-5 py-4 text-left font-grenze text-[19px] font-semibold leading-snug text-cq-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-gold lg:min-h-[77px] lg:px-7 lg:text-[22px]">
								{item.question}
								{/* Tri Nguyen: Gold "+" that becomes "−" when the row is open. */}
								<span
									aria-hidden
									className="w-5 shrink-0 text-center font-gotisch text-[28px] font-bold leading-none text-cq-gold lg:text-[32px]"
								>
									<span className="group-data-[state=open]:hidden">
										+
									</span>
									<span className="hidden group-data-[state=open]:inline">
										−
									</span>
								</span>
							</AccordionPrimitive.Trigger>
						</AccordionPrimitive.Header>
						<AccordionPrimitive.Content className="overflow-hidden motion-safe:data-[state=closed]:animate-accordion-up motion-safe:data-[state=open]:animate-accordion-down">
							<p className="px-5 pb-5 font-grenze text-[17px] leading-[1.45] text-cq-muted lg:px-7 lg:pb-6 lg:text-[19px]">
								{item.answer}
							</p>
						</AccordionPrimitive.Content>
					</AccordionItem>
				))}
			</Accordion>

			<p className="relative z-10 mt-5 px-6 text-center font-grenze text-[15px] italic text-cq-plum lg:mt-[22px] lg:text-xl">
				{FAQ_COPY.footer}{" "}
				<SmartLink
					href={EXTERNAL_LINKS.discord}
					className="underline decoration-cq-gold underline-offset-4 hover:text-[#B07F22] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-gold"
				>
					{FAQ_COPY.footerLink}
				</SmartLink>
				.
			</p>

			{/* Tri Nguyen: Village skyline with the cloud bank over its lower half. Both scale with the screen, so the bank always covers the same part of the houses. */}
			<div
				aria-hidden
				className="pointer-events-none relative mt-14 h-[45cqw] lg:h-[30.9cqw]"
			>
				<div className="absolute left-1/2 top-0 aspect-[1920/395] w-[150%] -translate-x-1/2 opacity-90 lg:w-[104%]">
					<Image
						src={SCENERY_ART.village}
						alt=""
						fill
						sizes="150vw"
						className="object-contain object-top"
					/>
				</div>
				<CloudBank className="h-[68%] max-h-none min-h-0 translate-y-0" />
			</div>
		</section>
	);
}
