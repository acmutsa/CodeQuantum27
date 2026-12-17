import Image from "next/image";
import Reveal from "@/components/schedule/sky/Reveal";
import { SCENERY_ART, SPONSOR_FRAMES } from "@/components/storybook/assets";
import ChapterHeading from "@/components/storybook/ChapterHeading";
import { ROUTES, SECTION_IDS } from "@/components/storybook/routes";
import ScrollButton from "@/components/storybook/ScrollButton";
import { cn } from "@/lib/utils/client/cn";
import { PATRONS_COPY } from "./content";
import PageDragon from "./PageDragon";

const HEADING_ID = "patrons-title";
const SAND_BAND =
	"bg-[linear-gradient(180deg,#F6ECD6_0%,#EDDBB8_25%,#EDDBB8_80%,#F6ECD6_100%)]";
// Tri Nguyen: The canvas reaches this many % past the frame's opening on each side, so no gap shows at the frame's inner edge.
const BLEED = 1;
// Tri Nguyen: Gap between paintings popping in along one row.
const POP_STAGGER_MS = 120;

type TierId = (typeof PATRONS_COPY.tiers)[number]["id"];

// Tri Nguyen: Per tier layout (Figma "Sponsors · option B"); the frame art itself is SPONSOR_FRAMES in storybook/assets.ts.
// width is phones first, then the 1440 desktop stage. A row wraps on its own when a tier outgrows one line: the 1180px list fits Diamond 2, Platinum 3, Gold 4, Silver 5 per line.
const TIER_STYLE: Record<
	TierId,
	{
		width: string;
		sizes: string;
		gap: string;
		text: string;
	}
> = {
	diamond: {
		width: "w-[80%] lg:w-[400px]",
		sizes: "(min-width: 1024px) 400px, 80vw",
		gap: "lg:gap-x-14",
		text: "text-xl lg:text-2xl",
	},
	platinum: {
		width: "w-[46%] lg:w-[320px]",
		sizes: "(min-width: 1024px) 320px, 46vw",
		gap: "lg:gap-x-12",
		text: "text-base lg:text-[21px]",
	},
	gold: {
		width: "w-[46%] lg:w-[250px]",
		sizes: "(min-width: 1024px) 250px, 46vw",
		gap: "lg:gap-x-10",
		text: "text-sm lg:text-lg",
	},
	silver: {
		width: "w-[46%] lg:w-[190px]",
		sizes: "(min-width: 1024px) 190px, 46vw",
		gap: "lg:gap-x-8",
		text: "text-sm lg:text-[15px]",
	},
};

// Tri Nguyen: One sponsor painting: a cream canvas sitting in the opening of the tier's frame art. The canvas will hold the sponsor's logo once sponsors are confirmed.
function Painting({ tier }: { tier: TierId }) {
	const {
		src,
		width,
		height,
		open: [left, top, w, h],
	} = SPONSOR_FRAMES[tier];
	return (
		<div
			className="relative"
			style={{ aspectRatio: `${width} / ${height}` }}
		>
			<div
				className={cn(
					"absolute flex items-center justify-center bg-[#FFF8E9] px-2 text-center font-grenze font-medium leading-tight text-cq-muted shadow-[inset_0_3px_8px_rgba(61,35,64,0.2)]",
					TIER_STYLE[tier].text,
				)}
				style={{
					left: `${left - BLEED}%`,
					top: `${top - BLEED}%`,
					width: `${w + BLEED * 2}%`,
					height: `${h + BLEED * 2}%`,
				}}
			>
				{PATRONS_COPY.slotLabel}
			</div>
			<Image
				src={src}
				alt=""
				fill
				sizes={TIER_STYLE[tier].sizes}
				className="pointer-events-none object-contain"
			/>
		</div>
	);
}

// Tri Nguyen: Our Sponsors (Figma calls it "Our Partners") (Figma 182:406 desktop, 182:611 mobile; painting gallery is "Sponsors · option B" on the "Dragon · per-page fly-out (concept v2)" page). A pennant garland strung across the top, a warm sand band, and a gallery of framed paintings, one row per sponsor tier (PATRONS_COPY.tiers).
// Desktop: about two screens tall, so LandingPage wraps it in a flow Screen and it scrolls. Phones: the rows wrap two paintings across.
export default function PatronsSection() {
	return (
		<section
			id={SECTION_IDS.patrons}
			aria-labelledby={HEADING_ID}
			className={`relative isolate overflow-x-clip pb-10 pt-[150px] lg:overflow-x-visible lg:bg-none lg:pt-[260px] ${SAND_BAND}`}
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

			{/* Tri Nguyen: One row per tier, biggest first. To add a sponsor, raise its tier's slots in content.ts; the row wraps by itself. */}
			<div className="relative z-10 mx-auto mt-8 flex w-full max-w-[1180px] flex-col gap-8 px-6 lg:gap-10">
				{PATRONS_COPY.tiers.map((tier) => {
					const style = TIER_STYLE[tier.id];
					return (
						// Tri Nguyen: The rows have no visible title (the frames show the tier), so each list carries its tier name for screen readers, e.g. "Gold sponsors, list of 3".
						<ul
							key={tier.id}
							aria-label={`${tier.name} sponsors`}
							className={cn(
								"flex flex-wrap justify-center gap-x-[4%] gap-y-5 lg:gap-y-7",
								style.gap,
							)}
						>
							{Array.from({ length: tier.slots }, (_, index) => (
								<li key={index} className={style.width}>
									{/* Tri Nguyen: Each painting pops in when it scrolls into view, one after another along the row. */}
									<Reveal
										delayMs={index * POP_STAGGER_MS}
										animation="motion-safe:animate-cq-pop-in"
										className="origin-[50%_70%]"
									>
										<Painting tier={tier.id} />
									</Reveal>
								</li>
							))}
						</ul>
					);
				})}
			</div>

			<div className="relative z-10 mt-8 flex justify-center lg:mt-10">
				<ScrollButton href={ROUTES.contact} size="lg">
					{PATRONS_COPY.cta}
				</ScrollButton>
			</div>
			{/* Tri Nguyen: Dragon with a pennant, just below the left end banner and left of the paintings (desktop). Mirrored so it faces the page. */}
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
