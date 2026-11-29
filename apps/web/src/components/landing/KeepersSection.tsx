import Reveal from "@/components/schedule/sky/Reveal";
import ChapterHeading from "@/components/storybook/ChapterHeading";
import NightStars, { Constellation } from "@/components/storybook/NightStars";
import NightValley from "@/components/storybook/NightValley";
import { ROUTES, SECTION_IDS } from "@/components/storybook/routes";
import ScrollButton from "@/components/storybook/ScrollButton";
import { KEEPERS_COPY } from "./content";
import GoldDivider from "./keepers/GoldDivider";
import JoinTheOrder from "./keepers/JoinTheOrder";
import LeadWindows from "./keepers/LeadWindows";
import OrderWheel from "./keepers/OrderWheel";

const HEADING_ID = "keepers-heading";

// Tri Nguyen: Chapter V, Figma "Organizers · Keepers of the Cathedral" (desktop 183:332, mobile 184:336), now under the /organizers night sky instead of the cathedral.
// The six lead windows, the turning Order wheel, a link to /organizers, and the locked "Join the Order" seat.
export default function KeepersSection() {
	return (
		<section
			id={SECTION_IDS.keepers}
			aria-labelledby={HEADING_ID}
			className="relative overflow-x-clip bg-cq-parchment pb-24 pt-16 lg:overflow-x-visible lg:pb-[120px] lg:pt-[90px]"
		>
			{/* Tri Nguyen: The title and the lead windows sit under the same inked night sky as the /organizers Crown. The sky melts in from the parchment above and back out before the Order wheel, which stays on parchment. */}
			<div className="relative">
				<NightValley
					className="inset-x-0 -bottom-12 -top-16 lg:-bottom-16 lg:-top-[90px]"
					fades={
						<>
							<div className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(to_bottom,theme(colors.cq.parchment)_15%,transparent)] lg:h-[220px]" />
							<div className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(to_bottom,transparent,theme(colors.cq.parchment)_85%)] lg:h-[220px]" />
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
				{/* Tri Nguyen: Moonlit glow behind the title and a parchment wash behind the windows and plaques, so the plum names and roles read over the dark hills. */}
				<div
					aria-hidden
					className="pointer-events-none absolute -top-6 left-1/2 h-[340px] w-[min(100%,560px)] -translate-x-1/2 bg-[radial-gradient(closest-side,theme(colors.cq.parchment)_45%,transparent)] lg:-top-10 lg:h-[320px] lg:w-[1100px]"
				/>
				<div
					aria-hidden
					className="pointer-events-none absolute inset-x-0 bottom-0 top-[22%] mx-auto w-[400px] max-w-full rounded-[45%] bg-cq-parchment/85 blur-3xl lg:top-[40%] lg:w-[1300px]"
				/>

				<ChapterHeading
					id={HEADING_ID}
					title={KEEPERS_COPY.title}
					subtitle={
						<span className="text-cq-muted">
							{KEEPERS_COPY.subtitle}
						</span>
					}
				/>

				<GoldDivider
					label={KEEPERS_COPY.leadsDivider}
					className="mt-8 lg:mt-14"
				/>
				<div className="mt-12 lg:mt-[68px]">
					<LeadWindows />
				</div>
			</div>

			<GoldDivider
				label={KEEPERS_COPY.orderDivider}
				className="mt-14 lg:mt-20"
			/>
			<div className="mt-6 lg:mt-10">
				<OrderWheel />
			</div>

			<Reveal className="relative z-10 mt-7 flex justify-center px-5 lg:mt-8">
				<ScrollButton href={ROUTES.organizers} size="lg">
					{KEEPERS_COPY.cta}
				</ScrollButton>
			</Reveal>

			<div className="mt-16 lg:mt-[70px]">
				<JoinTheOrder />
			</div>
		</section>
	);
}
