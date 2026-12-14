import Reveal from "@/components/schedule/sky/Reveal";
import ChapterHeading from "@/components/storybook/ChapterHeading";
import NightStars, { Constellation } from "@/components/storybook/NightStars";
import NightValley from "@/components/storybook/NightValley";
import { ROUTES, SECTION_IDS } from "@/components/storybook/routes";
import ScrollButton from "@/components/storybook/ScrollButton";
import ShowAfter from "@/components/storybook/ShowAfter";
import { ORDER_OPENS_AT } from "@/components/storybook/order";
import { KEEPERS_COPY } from "./content";
import PageDragon from "./PageDragon";
import GoldDivider from "./keepers/GoldDivider";
import JoinTheOrder from "./keepers/JoinTheOrder";
import LeadWindows from "./keepers/LeadWindows";
import OrderWheel from "./keepers/OrderWheel";

const HEADING_ID = "keepers-heading";

// Tri Nguyen: Chapter V, Figma "Organizers · Keepers of the Cathedral" (desktop 183:332, mobile 184:336), now under the /organizers night sky instead of the cathedral.
// The six lead windows, the turning Order wheel, a link to /organizers, and the locked "Join the Order" seat, which stays hidden until after the event.
export default function KeepersSection() {
	return (
		<section
			id={SECTION_IDS.keepers}
			aria-labelledby={HEADING_ID}
			className="relative overflow-x-clip bg-cq-parchment pb-24 pt-16 lg:overflow-x-visible lg:pb-[120px] lg:pt-[90px]"
		>
			{/* Tri Nguyen: The title and the lead windows sit under the same inked night sky as the /organizers Crown. The sky melts in from the parchment above and back out before the Order wheel, which stays on parchment.
				No parchment glow behind the text, so the valley stays visible; the text on the sky is moonlit gold instead (night).
				The fades are short and the sky runs past the plaques, so the gold text never sits on the light fade. */}
			<div className="relative">
				<NightValley
					className="inset-x-0 -bottom-[104px] -top-16 lg:-bottom-[128px] lg:-top-[90px]"
					fades={
						<>
							<div className="absolute inset-x-0 top-0 h-16 bg-[linear-gradient(to_bottom,theme(colors.cq.parchment)_15%,transparent)] lg:h-[100px]" />
							<div className="absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(to_bottom,transparent,theme(colors.cq.parchment)_85%)] lg:h-[120px]" />
						</>
					}
				>
					<NightStars
						count={10}
						seed={27}
						clear={0.6}
						className="inset-x-3 top-[140px] h-[40%] lg:top-[200px]"
					/>
					<Constellation className="left-1 top-6 w-[80px] lg:left-[70px] lg:top-[110px] lg:w-[220px]" />
					<Constellation
						flip
						className="right-1 top-6 w-[80px] lg:right-[70px] lg:top-[110px] lg:w-[220px]"
					/>
				</NightValley>
				<ChapterHeading
					id={HEADING_ID}
					title={KEEPERS_COPY.title}
					subtitle={KEEPERS_COPY.subtitle}
					night
				/>

				<GoldDivider
					label={KEEPERS_COPY.leadsDivider}
					className="mt-8 lg:mt-14"
					night
				/>
				<div className="mt-12 lg:mt-[68px]">
					<LeadWindows />
				</div>
			</div>

			<GoldDivider
				label={KEEPERS_COPY.orderDivider}
				className="mt-24 lg:mt-28"
			/>
			<div className="mt-6 lg:mt-10">
				<OrderWheel />
			</div>

			<Reveal className="relative z-10 mt-7 flex justify-center px-5 lg:mt-8">
				<ScrollButton href={ROUTES.organizers} size="lg">
					{KEEPERS_COPY.cta}
				</ScrollButton>
			</Reveal>

			{/* Tri Nguyen: Hidden until ORDER_OPENS_AT (after the event). */}
			<ShowAfter at={ORDER_OPENS_AT}>
				<div className="mt-16 lg:mt-[70px]">
					<JoinTheOrder />
				</div>
			</ShowAfter>
			{/* Tri Nguyen: Dragon with a lantern in the night sky, right of the title (desktop). */}
			<PageDragon
				pose="lantern"
				from="right"
				sizes="210px"
				className="hidden aspect-[427/304] w-[210px] lg:left-[1180px] lg:top-[175px] lg:block"
			/>
		</section>
	);
}
