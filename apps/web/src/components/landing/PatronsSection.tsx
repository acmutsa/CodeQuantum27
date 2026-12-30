import Image from "next/image";
import Reveal from "@/components/schedule/sky/Reveal";
import { SPONSOR_FRAMES, SPONSORS_ART } from "@/components/storybook/assets";
import ChapterHeading from "@/components/storybook/ChapterHeading";
import { ROUTES, SECTION_IDS } from "@/components/storybook/routes";
import ScrollButton from "@/components/storybook/ScrollButton";
import { cn } from "@/lib/utils/client/cn";
import { PATRONS_COPY } from "./content";
import PageDragon from "./PageDragon";

const HEADING_ID = "patrons-title";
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
					"absolute flex items-center justify-center bg-[#FFF8E9] px-2 text-center font-grenze font-medium italic leading-tight text-[#6E5270] shadow-[inset_0_3px_8px_rgba(61,35,64,0.2)]",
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

// Tri Nguyen: Sponsors (Figma calls it "Our Partners"; Dusk v2 "Sponsors" desktop 481:158, phones 486:154). A banner strung across the top, a gallery of framed paintings, one row per sponsor tier (PATRONS_COPY.tiers), and the castle wall and ridge at the bottom.
// Desktop: about two screens tall, so LandingPage wraps it in a flow Screen and it scrolls. Phones: the rows wrap two paintings across.
// blendTop: set while the Quests screen is hidden (TRACKS_COPY.published false), so this section follows About directly. About's ridge fills with dusk-3 (the Quests color), so the top fades from dusk-3 into this section's dusk-4 instead of meeting it at a hard line.
export default function PatronsSection({
	blendTop = false,
}: {
	blendTop?: boolean;
}) {
	return (
		<section
			id={SECTION_IDS.patrons}
			aria-labelledby={HEADING_ID}
			className={`relative isolate overflow-x-clip ${blendTop ? "bg-[linear-gradient(to_bottom,#726FA2,#67649A_320px)]" : "bg-cq-dusk-4"} pb-[218px] pt-[136px] lg:overflow-x-visible lg:pb-[323px] lg:pt-[246px]`}
		>
			{/* Tri Nguyen: The banner, wider than the stage so its end flags hang off the edges, as in Figma: the long one on desktop (483:6, 1520px at -40,-12), the regular one on phones (486:155, 430px at -20,-6). */}
			<div
				aria-hidden
				className="pointer-events-none absolute left-1/2 top-[-6px] -z-10 aspect-[430/120] w-[110.26%] -translate-x-1/2 lg:top-[-12px] lg:aspect-[1520/235] lg:w-[105.56%]"
			>
				<Image
					src={SPONSORS_ART.banner}
					alt=""
					fill
					sizes="110vw"
					className="object-contain lg:hidden"
				/>
				<Image
					src={SPONSORS_ART.bannerLong}
					alt=""
					fill
					sizes="106vw"
					className="hidden object-contain lg:block"
				/>
			</div>

			<ChapterHeading id={HEADING_ID} title={PATRONS_COPY.title} dusk />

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
			{/* Tri Nguyen: Castle wall and ridge along the bottom (483:36/37/38 desktop, 486:185/186/187 phones). The wall is centered and wider than the stage; the ridge is the next section's color, with its crest line. Both sit 51px lower on desktop (.cq-sink in globals.css), so the snapped screen ends on the ridge. */}
			<Image
				src={SPONSORS_ART.wall}
				alt=""
				aria-hidden
				width={2064}
				height={365}
				sizes="(min-width: 1024px) 106vw, 182vw"
				className="cq-sink pointer-events-none absolute bottom-[62px] left-1/2 -z-10 h-auto w-[182%] max-w-none -translate-x-1/2 [--cq-sink:51px] lg:bottom-[66px] lg:w-[105.56%]"
			/>
			<img
				src={SPONSORS_ART.ridgeMobile}
				alt=""
				aria-hidden
				className="pointer-events-none absolute inset-x-0 -bottom-px -z-10 h-[31.63px] w-full lg:hidden"
			/>
			<img
				src={SPONSORS_ART.ridge}
				alt=""
				aria-hidden
				className="cq-sink pointer-events-none absolute inset-x-0 -bottom-px -z-10 hidden h-[114px] w-full [--cq-sink:51px] lg:block"
			/>
			{/* Tri Nguyen: Dragon with a pennant, at the Figma dragon spot (494:30 desktop, 494:37 phones), by the top right of the title. Mirrored so it faces the page. */}
			<PageDragon
				pose="pennant"
				from="right"
				flip
				sizes="190px"
				className="left-[75.9%] top-[122px] aspect-[362/327] w-[22.05%] lg:left-[79.86%] lg:top-[258px] lg:w-[13.19%]"
			/>
		</section>
	);
}
