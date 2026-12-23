"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import Image from "next/image";
import { Accordion, AccordionItem } from "@/components/shadcn/ui/accordion";
import { FAQ_ART } from "@/components/storybook/assets";
import ChapterHeading from "@/components/storybook/ChapterHeading";
import { EXTERNAL_LINKS, SECTION_IDS } from "@/components/storybook/routes";
import InkText from "@/components/storybook/InkText";
import SmartLink from "@/components/storybook/SmartLink";
import { FAQ_COPY, type FaqItem } from "./content";
import PageDragon from "./PageDragon";

const HEADING_ID = "faq-title";

// First half of the questions on the left, the rest on the right.
const SPLIT = Math.ceil(FAQ_COPY.items.length / 2);
const FAQ_COLUMNS = [
	FAQ_COPY.items.slice(0, SPLIT),
	FAQ_COPY.items.slice(SPLIT),
];

// Tri Nguyen: dusk-blue question card with a gold border on the open one.
function FaqCard({ item }: { item: FaqItem }) {
	return (
		<AccordionItem
			value={item.question}
			className="rounded-[14px] border border-cq-rolegold/25 bg-cq-dusk-7/[0.62] data-[state=open]:border-cq-rolegold/80"
		>
			<AccordionPrimitive.Header>
				<AccordionPrimitive.Trigger className="group flex min-h-[62px] w-full items-start justify-between gap-4 rounded-[14px] px-[21px] py-[19px] text-left font-grenze text-base font-semibold text-cq-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-rolegold data-[state=open]:min-h-0 data-[state=open]:pb-0 lg:min-h-[70px] lg:px-[28px] lg:text-[22px]">
					{item.question}
					{/* Tri Nguyen: Gold "+" that becomes "–" when the row is open. */}
					<span
						aria-hidden
						className="shrink-0 text-center text-base leading-none text-cq-rolegold lg:w-[22px] lg:text-[28px]"
					>
						<span className="group-data-[state=open]:hidden">
							+
						</span>
						<span className="hidden group-data-[state=open]:inline">
							–
						</span>
					</span>
				</AccordionPrimitive.Trigger>
			</AccordionPrimitive.Header>
			<AccordionPrimitive.Content className="overflow-hidden motion-safe:data-[state=closed]:animate-accordion-up motion-safe:data-[state=open]:animate-accordion-down">
				<div className="px-[21px] pb-[19px] pt-[13px] font-grenze text-base leading-[1.4] text-[#E4E0EA] lg:px-[28px] lg:pb-[30px] lg:text-[18px]">
					<p>{item.answer}</p>
					{item.link && (
						<SmartLink
							href={item.link.href}
							className="mt-2 inline-block font-semibold text-cq-cream underline decoration-cq-rolegold underline-offset-4 hover:text-cq-rolegold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-rolegold"
						>
							{item.link.label}
						</SmartLink>
					)}
				</div>
			</AccordionPrimitive.Content>
		</AccordionItem>
	);
}

// Tri Nguyen: FAQ on the dusk sky (Figma "FAQ" Dusk v2, desktop 481:253, phones 486:247): dusk-blue question cards with a gold border on the open one, a Discord line, then the ground with the sleeping dragon and the sword in the stone, ending in the ridge into the footer.
// Client component because the Radix accordion handles open state, keyboard arrows, and aria-expanded for us.
export default function FaqSection() {
	return (
		<section
			id={SECTION_IDS.faq}
			aria-labelledby={HEADING_ID}
			className="relative overflow-x-clip bg-cq-dusk-6 pt-8 lg:pt-10"
		>
			{/* Tri Nguyen: One heading for both sizes: desktop shows "FAQ" and phones the long title, as in Figma (481:255, 486:248). The hidden part is display:none, so the section label matches what is on screen. */}
			<ChapterHeading
				id={HEADING_ID}
				title={
					<>
						<span className="lg:hidden">
							<InkText text={FAQ_COPY.title} />
						</span>
						<span className="hidden lg:inline">
							<InkText text={FAQ_COPY.shortTitle} />
						</span>
					</>
				}
				dusk
				titleClassName="-mb-[12px] text-[34px] leading-[1.15] lg:mb-[5px] lg:text-[56px]"
			/>

			{/* Two independent columns inside one accordion, so only one question is open at a time and opening one never stretches the card beside it. Phones and narrow tablets stack the columns into one list (left half first). */}
			<Accordion
				type="single"
				collapsible
				className="relative z-10 mx-auto mt-[14px] grid max-w-[1040px] grid-cols-1 items-start gap-2.5 px-5 md:grid-cols-2 md:gap-4 lg:mt-[29px] lg:gap-5 lg:px-10"
			>
				{FAQ_COLUMNS.map((column, columnIndex) => (
					<div
						key={columnIndex}
						className="flex flex-col gap-2.5 md:gap-4 lg:gap-5"
					>
						{column.map((item) => (
							<FaqCard key={item.question} item={item} />
						))}
					</div>
				))}
			</Accordion>

			<p className="relative z-10 mt-5 px-6 text-center font-grenze text-[15px] text-cq-cream lg:mt-10 lg:text-[21px]">
				{FAQ_COPY.footer}{" "}
				<SmartLink
					href={EXTERNAL_LINKS.discord}
					className="underline decoration-cq-rolegold underline-offset-4 hover:text-cq-rolegold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-rolegold"
				>
					{FAQ_COPY.footerLink}
				</SmartLink>
				.
			</p>

			{/* Tri Nguyen: The ground scene, sized and placed in % of its own box so it scales with the screen (Figma 483:42 to 483:45 desktop, 486:273 to 486:276 phones). The box runs from the top of the sword to the section bottom; the ground is wider than the screen and trimmed by the section. The whole scene sits 51px lower on desktop (.cq-sink in globals.css), so the snapped screen ends on the ridge. */}
			<div
				aria-hidden
				className="cq-sink pointer-events-none relative -mt-8 aspect-[390/188] w-full [--cq-sink:51px] lg:mt-1.5 lg:aspect-[1440/372]"
			>
				<Image
					src={FAQ_ART.ground}
					alt=""
					width={2560}
					height={520}
					unoptimized
					className="absolute left-[-46.15%] top-[24.47%] h-[82.12%] w-[194.87%] max-w-none object-contain lg:left-[-2.78%] lg:top-[8.06%] lg:h-[83%] lg:w-[105.56%]"
				/>
				<Image
					src={FAQ_ART.dragon}
					alt=""
					width={1465}
					height={1055}
					unoptimized
					className="absolute left-[2.56%] top-[21.54%] h-[42.55%] w-[28.46%] max-w-none object-contain lg:left-[6%] lg:top-[16.13%] lg:h-[56.45%] lg:w-[20.26%]"
				/>
				<Image
					src={FAQ_ART.sword}
					alt=""
					width={1129}
					height={1047}
					unoptimized
					className="absolute left-[71.79%] top-[7.71%] h-[47.34%] w-[24.62%] max-w-none object-contain lg:left-[73.61%] lg:top-[10.92%] lg:h-[67.31%] lg:w-[18.75%]"
				/>
				<img
					src={FAQ_ART.ridgeMobile}
					alt=""
					className="absolute inset-x-0 -bottom-px h-[14.86%] w-full lg:hidden"
				/>
				<img
					src={FAQ_ART.ridge}
					alt=""
					className="absolute inset-x-0 -bottom-px hidden h-[27.72%] w-full lg:block"
				/>
				{/* Tri Nguyen: Curious dragon above the ground on phones (Figma 494:39, 78 x 70 box, the art centered in it). */}
				<PageDragon
					pose="curious"
					from="right"
					sizes="80px"
					className="left-[47.69%] top-[22%] aspect-[457/394] w-[20%] lg:hidden"
				/>
			</div>

			{/* Tri Nguyen: Curious dragon right of the title on desktop (Figma 494:32, 180 x 160 at 1205, 100, the art centered in the box). */}
			<PageDragon
				pose="curious"
				from="right"
				sizes="180px"
				className="left-[83.68%] top-[102px] hidden aspect-[457/394] w-[12.5%] lg:block"
			/>
		</section>
	);
}
