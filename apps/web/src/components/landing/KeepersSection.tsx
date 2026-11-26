import Image from "next/image";
import Reveal from "@/components/schedule/sky/Reveal";
import { SCENERY_ART } from "@/components/storybook/assets";
import ChapterHeading from "@/components/storybook/ChapterHeading";
import { ROUTES, SECTION_IDS } from "@/components/storybook/routes";
import ScrollButton from "@/components/storybook/ScrollButton";
import { KEEPERS_COPY } from "./content";
import GoldDivider from "./keepers/GoldDivider";
import JoinTheOrder from "./keepers/JoinTheOrder";
import LeadWindows from "./keepers/LeadWindows";
import OrderWheel from "./keepers/OrderWheel";

const HEADING_ID = "keepers-heading";

// Tri Nguyen: Chapter V, Figma "Organizers · Keepers of the Cathedral" (desktop 183:332, mobile 184:336).
// A faded cathedral behind everything, the six lead windows, the turning Order wheel, a link to /organizers, and the locked "Join the Order" seat.
export default function KeepersSection() {
	return (
		<section
			id={SECTION_IDS.keepers}
			aria-labelledby={HEADING_ID}
			className="relative scroll-mt-16 overflow-x-clip bg-cq-parchment pb-24 pt-16 lg:scroll-mt-[72px] lg:pb-[120px] lg:pt-[90px]"
		>
			{/* Tri Nguyen: Backdrop. Cathedral at 22% under a parchment wash that fades it out at the top and bottom, plus a warm glow behind the windows. */}
			<div
				aria-hidden
				className="pointer-events-none absolute left-1/2 top-[250px] aspect-[900/1242] w-[min(100%,900px)] -translate-x-1/2 opacity-[0.22] lg:top-[150px]"
			>
				<Image
					src={SCENERY_ART.cathedral}
					alt=""
					fill
					sizes="(min-width: 900px) 900px, 100vw"
					className="object-contain"
				/>
			</div>
			<div
				aria-hidden
				className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,#F6ECD6_0%,rgba(246,236,214,0.2)_18%,rgba(246,236,214,0.2)_80%,#F6ECD6_100%)]"
			/>
			<div
				aria-hidden
				className="pointer-events-none absolute left-1/2 top-[300px] h-[360px] w-[min(100%,620px)] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,224,150,0.45),transparent)] lg:top-[374px] lg:h-[460px]"
			/>

			<ChapterHeading
				id={HEADING_ID}
				chapter={KEEPERS_COPY.chapter}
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
