import Image from "next/image";
import Reveal from "@/components/schedule/sky/Reveal";
import { SCENERY_ART } from "@/components/storybook/assets";
import ChapterHeading from "@/components/storybook/ChapterHeading";
import { ROUTES, SECTION_IDS } from "@/components/storybook/routes";
import ScrollButton from "@/components/storybook/ScrollButton";
import { PATRONS_COPY } from "./content";
import PageDragon from "./PageDragon";

const HEADING_ID = "patrons-title";
const SAND_BAND =
	"bg-[linear-gradient(180deg,#F6ECD6_0%,#EDDBB8_25%,#EDDBB8_80%,#F6ECD6_100%)]";

// Tri Nguyen: Our Sponsors (Figma calls it "Our Partners") (Figma 182:406 desktop, 182:611 mobile). A pennant garland strung across the top, a warm sand band, and empty crest plates until sponsors are confirmed.
// Desktop: the section is at least one screen tall (--cq-screen-h from Screen) with the plates centered under the garland, so the sand band fills the screen.
export default function PatronsSection() {
	return (
		<section
			id={SECTION_IDS.patrons}
			aria-labelledby={HEADING_ID}
			className={`relative isolate overflow-x-clip pb-10 pt-[150px] lg:flex lg:min-h-[var(--cq-screen-h)] lg:flex-col lg:justify-center lg:overflow-x-visible lg:bg-none lg:pt-[260px] ${SAND_BAND}`}
		>
			{/* Tri Nguyen: Desktop draws the sand band on a layer 20cqw wider than the stage on each side, so it still fills the window when a short window shrinks the stage. */}
			<div
				aria-hidden
				className={`absolute -inset-x-[20cqw] inset-y-0 -z-10 hidden lg:block ${SAND_BAND}`}
			/>
			{/* Tri Nguyen: Pennant garland. Wider than the screen on phones so the end banners hang off the edges, as in Figma mobile. */}
			<div
				aria-hidden
				className="pointer-events-none absolute left-1/2 top-[-10px] aspect-[1899/409] w-[130%] -translate-x-1/2 lg:w-[104.2%]"
			>
				<Image
					src={SCENERY_ART.pennants}
					alt=""
					fill
					sizes="130vw"
					className="object-contain object-top"
				/>
			</div>

			<ChapterHeading
				id={HEADING_ID}
				title={PATRONS_COPY.title}
				subtitle={PATRONS_COPY.subtitle}
			/>

			{/* Tri Nguyen: Crest plates, 2 columns on phones and 4 x 2 on desktop. Swap a plate for a sponsor logo once sponsors are confirmed. */}
			<ul className="relative z-10 mx-auto mt-8 grid max-w-[1032px] grid-cols-2 gap-3.5 px-6 lg:mt-10 lg:w-full lg:grid-cols-4 lg:gap-6">
				{Array.from({ length: PATRONS_COPY.slots }, (_, index) => (
					<li key={index}>
						<Reveal
							delayMs={(index % 4) * 80}
							className="flex h-[88px] items-center justify-center rounded-2xl border-2 border-dashed border-cq-gold/60 bg-[#FFF8E9] font-grenze text-base font-medium text-cq-muted lg:h-[120px] lg:text-lg"
						>
							{PATRONS_COPY.slotLabel}
						</Reveal>
					</li>
				))}
			</ul>

			<div className="relative z-10 mt-8 flex justify-center lg:mt-5">
				<ScrollButton href={ROUTES.contact} size="lg">
					{PATRONS_COPY.cta}
				</ScrollButton>
			</div>
			{/* Tri Nguyen: Dragon with a pennant, just below the left end banner and left of the crests (desktop). Mirrored so it faces the page. */}
			<PageDragon
				pose="pennant"
				from="left"
				flip
				sizes="185px"
				className="hidden aspect-[362/327] w-[185px] lg:left-[10px] lg:top-[320px] lg:block"
			/>
		</section>
	);
}
