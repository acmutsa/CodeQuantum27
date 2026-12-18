import Image from "next/image";
import { KEEPERS_ART } from "@/components/storybook/assets";
import ChapterHeading from "@/components/storybook/ChapterHeading";
import { SECTION_IDS } from "@/components/storybook/routes";
import ShowAfter from "@/components/storybook/ShowAfter";
import { ORDER_OPENS_AT } from "@/components/storybook/order";
import { KEEPERS_COPY } from "./content";
import PageDragon from "./PageDragon";
import FlourishLabel from "./keepers/FlourishLabel";
import JoinTheOrder from "./keepers/JoinTheOrder";
import LeadWindows from "./keepers/LeadWindows";
import OrderWheel from "./keepers/OrderWheel";

const HEADING_ID = "keepers-heading";

// Tri Nguyen: The Team on the dusk sky (Figma "The Team" Dusk v2, desktop 481:189, phones 486:188), plain dusk with hills and the castle along the bottom.
// The seven lead windows, the turning Order wheel, and the locked "Join the Order" seat, which stays hidden until after the event. /organizers redirects here (next.config.mjs).
export default function KeepersSection() {
	return (
		<section
			id={SECTION_IDS.keepers}
			aria-labelledby={HEADING_ID}
			className="relative isolate overflow-x-clip bg-cq-dusk-5 pb-[221px] pt-8 lg:overflow-x-visible lg:pb-[220px] lg:pt-[79px]"
		>
			<ChapterHeading
				id={HEADING_ID}
				title={KEEPERS_COPY.title}
				dusk
			/>

			<FlourishLabel
				label={KEEPERS_COPY.leadsDivider}
				flourish="w-[115px] lg:w-[299px]"
				className="-mt-[5px] lg:mt-[47px]"
			/>
			<div className="mt-[17px] lg:mt-[41px]">
				<LeadWindows />
			</div>

			<FlourishLabel
				label={KEEPERS_COPY.orderDivider}
				flourish="w-[74px] lg:w-[299px]"
				className="mt-[42px] lg:mt-[98px]"
			/>
			<div className="-mt-1 lg:mt-8">
				<OrderWheel />
			</div>

			{/* Tri Nguyen: Hidden until ORDER_OPENS_AT (after the event). Once shown the section simply grows; the bottom margin on desktop keeps the hills below it, since the hills reach higher than the section padding. */}
			<ShowAfter at={ORDER_OPENS_AT}>
				<div className="mt-16 lg:mb-20 lg:mt-[70px]">
					<JoinTheOrder />
				</div>
			</ShowAfter>

			{/* Tri Nguyen: Hills and the castle along the bottom (483:39 desktop, 486:244 phones: the same art, 910 wide and 260px off the left edge), then the ridge that leads into the next screen (483:40/41, 486:245/246). Both sit 41px lower on desktop (.cq-sink in globals.css), so the snapped screen ends on the ridge. */}
			<Image
				src={KEEPERS_ART.scene}
				alt=""
				aria-hidden
				width={2064}
				height={342}
				sizes="(min-width: 1024px) 100vw, 233vw"
				className="cq-sink pointer-events-none absolute bottom-8 left-[-66.67%] -z-10 [--cq-sink:41px] h-auto w-[233.33%] max-w-none lg:bottom-14 lg:left-0 lg:w-full"
			/>
			<img
				src={KEEPERS_ART.ridgeMobile}
				alt=""
				aria-hidden
				className="pointer-events-none absolute inset-x-0 -bottom-px -z-10 h-[33.7px] w-full lg:hidden"
			/>
			<img
				src={KEEPERS_ART.ridge}
				alt=""
				aria-hidden
				className="cq-sink pointer-events-none absolute inset-x-0 -bottom-px -z-10 hidden h-[120.5px] [--cq-sink:41px] w-full lg:block"
			/>

			{/* Tri Nguyen: Dragon with a lantern, right of the title, at the Figma dragon spot (509:40 desktop, 509:41 phones). The art is centered in the Figma box (168 x 175, 58 x 60 on phones). */}
			<PageDragon
				pose="lantern"
				from="right"
				sizes="170px"
				className="left-[83.59%] top-[13px] aspect-[427/304] w-[14.87%] lg:left-[71.53%] lg:top-[113px] lg:w-[11.67%]"
			/>
		</section>
	);
}
