import Image from "next/image";
import Reveal from "@/components/schedule/sky/Reveal";
import { SPONSOR_FRAMES, SPONSORS_ART } from "@/components/storybook/assets";
import ChapterHeading from "@/components/storybook/ChapterHeading";
import { EXTERNAL_LINKS, SECTION_IDS } from "@/components/storybook/routes";
import SmartLink from "@/components/storybook/SmartLink";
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
		width: "w-[88%] lg:w-[460px]",
		sizes: "(min-width: 1024px) 460px, 88vw",
		gap: "lg:gap-x-14",
		text: "text-7xl lg:text-8xl",
	},
	platinum: {
		width: "w-[62%] lg:w-[350px]",
		sizes: "(min-width: 1024px) 350px, 62vw",
		gap: "lg:gap-x-12",
		text: "text-6xl lg:text-7xl",
	},
	gold: {
		width: "w-[48%] lg:w-[270px]",
		sizes: "(min-width: 1024px) 270px, 48vw",
		gap: "lg:gap-x-10",
		text: "text-5xl lg:text-6xl",
	},
	silver: {
		width: "w-[46%] lg:w-[210px]",
		sizes: "(min-width: 1024px) 210px, 46vw",
		gap: "lg:gap-x-8",
		text: "text-4xl lg:text-5xl",
	},
};

// Tri Nguyen: One sponsor painting: a cream canvas sitting in the opening of the tier's frame art, showing a big "?" until sponsors are confirmed, then the sponsor's logo.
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
					"absolute flex items-center justify-center bg-[#FFF8E9] px-2 text-center font-metamorphous leading-none text-[#6E5270] shadow-[inset_0_3px_8px_rgba(61,35,64,0.2)]",
					TIER_STYLE[tier].text,
				)}
				style={{
					left: `${left - BLEED}%`,
					top: `${top - BLEED}%`,
					width: `${w + BLEED * 2}%`,
					height: `${h + BLEED * 2}%`,
				}}
			>
				<span aria-hidden>?</span>
				<span className="sr-only">{PATRONS_COPY.slotLabel}</span>
			</div>
			<Image
				src={src}
				alt=""
				fill
				sizes={TIER_STYLE[tier].sizes}
				unoptimized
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

			<div className="relative z-10 mx-5 mt-8 flex justify-center lg:mt-10">
				<PartnerCard />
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

// "Interested in partnering with us?" card under the paintings: the FAQ cards' dusk glass with a gold rim, the heading in Metamorphous, and two outlined buttons (gold for the email, cream for cqhacks.org).
function PartnerCard() {
	const copy = PATRONS_COPY.partner;
	const button =
		"inline-flex min-w-[104px] items-center justify-center rounded-[10px] border px-3 py-2 lg:px-5 font-grenze text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-rolegold/70 lg:min-w-[136px] lg:text-[16px]";
	return (
		<div className="relative w-full max-w-[320px] rounded-[14px] lg:max-w-[400px] border border-cq-rolegold/40 bg-cq-dusk-7/[0.62] px-5 pb-5 pt-4 text-center shadow-[0_10px_30px_rgba(30,26,60,0.35)] lg:px-8 lg:pb-6 lg:pt-5">
			{/* A thin inner rim, like the gilded frames above. */}
			<div
				aria-hidden
				className="pointer-events-none absolute inset-[4px] rounded-[11px] border border-cq-rolegold/15"
			/>
			<h3 className="text-balance font-metamorphous text-[19px] leading-tight text-cq-cream lg:text-[22px]">
				{copy.title}
			</h3>
			<p className="mx-auto mt-2 max-w-[320px] text-balance font-grenze text-[14px] leading-snug text-cq-cream/80 lg:text-[15px]">
				{copy.text}
			</p>
			<div className="mt-4 flex flex-wrap justify-center gap-2.5 lg:mt-5 lg:gap-3">
				<SmartLink
					href={EXTERNAL_LINKS.contactEmail}
					className={`${button} border-cq-rolegold/80 text-cq-rolegold hover:bg-cq-rolegold/10`}
				>
					{copy.contact}
				</SmartLink>
				<SmartLink
					href={EXTERNAL_LINKS.cqhacks}
					className={`${button} border-cq-cream/80 bg-cq-dusk-7/50 text-cq-cream hover:bg-cq-cream/10`}
				>
					{copy.learnMore}
				</SmartLink>
			</div>
		</div>
	);
}
