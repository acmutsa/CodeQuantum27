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

type TierId = (typeof PATRONS_COPY.tiers)[number]["id"];

// Tri Nguyen: Per tier layout (Figma "Sponsors · concept v5"); the frame art itself is SPONSOR_FRAMES in storybook/assets.ts.
// width is phones first, then the 1440 desktop stage. A row wraps on its own when a tier outgrows one line: the 1180px list fits Diamond 2, Platinum 3, Gold 4, Silver 5 per line.
// mark and rule draw the small gem and the lines beside the row title.
const TIER_STYLE: Record<
	TierId,
	{
		width: string;
		sizes: string;
		gap: string;
		text: string;
		rule: string;
		mark: string;
	}
> = {
	diamond: {
		width: "w-[80%] lg:w-[400px]",
		sizes: "(min-width: 1024px) 400px, 80vw",
		gap: "lg:gap-x-14",
		text: "text-xl lg:text-2xl",
		rule: "bg-[#6E9DB4]",
		mark: "size-3.5 rotate-45 border border-white bg-[linear-gradient(135deg,#FFFFFF,#BFE3F2,#7FB3CC)] shadow-[0_0_8px_#9CC6DA]",
	},
	platinum: {
		width: "w-[46%] lg:w-[320px]",
		sizes: "(min-width: 1024px) 320px, 46vw",
		gap: "lg:gap-x-12",
		text: "text-base lg:text-[21px]",
		rule: "bg-[#8C8478]",
		mark: "size-4 rounded-full border border-[#8C8478] bg-[radial-gradient(circle_at_35%_30%,#FFFFFF,#CFC8BC)]",
	},
	gold: {
		width: "w-[46%] lg:w-[250px]",
		sizes: "(min-width: 1024px) 250px, 46vw",
		gap: "lg:gap-x-10",
		text: "text-sm lg:text-lg",
		rule: "bg-[#8A5E1A]",
		mark: "size-4 bg-[linear-gradient(135deg,#FFF1C2,#B9862C,#6B4510)] [clip-path:polygon(50%_0,61%_35%,98%_35%,68%_57%,79%_91%,50%_70%,21%_91%,32%_57%,2%_35%,39%_35%)]",
	},
	silver: {
		width: "w-[46%] lg:w-[190px]",
		sizes: "(min-width: 1024px) 190px, 46vw",
		gap: "lg:gap-x-8",
		text: "text-sm lg:text-[15px]",
		rule: "bg-[#74767B]",
		mark: "size-3 rounded-full border border-[#74767B] bg-[linear-gradient(135deg,#F4F4F2,#C9CACC,#8E9095)]",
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

// Tri Nguyen: Our Sponsors (Figma calls it "Our Partners") (Figma 182:406 desktop, 182:611 mobile; painting gallery is "Sponsors · concept v5" on the "Dragon · per-page fly-out (concept v2)" page). A pennant garland strung across the top, a warm sand band, and a gallery of framed paintings, one row per sponsor tier (PATRONS_COPY.tiers).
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
					const rule = cn("h-px w-12 lg:w-[150px]", style.rule);
					return (
						<div key={tier.id}>
							<h3
								id={`patrons-${tier.id}`}
								className="flex items-center justify-center gap-3 font-gotisch text-[26px] font-bold text-cq-title lg:gap-3.5 lg:text-[34px]"
							>
								<span aria-hidden className={rule} />
								<span aria-hidden className={style.mark} />
								{tier.name}
								<span aria-hidden className={style.mark} />
								<span aria-hidden className={rule} />
							</h3>
							{/* Tri Nguyen: Named by its row title, so screen readers hear "Gold, list of 3" instead of a run of identical paintings. */}
							<ul
								aria-labelledby={`patrons-${tier.id}`}
								className={cn(
									"mt-4 flex flex-wrap justify-center gap-x-[4%] gap-y-5 lg:gap-y-7",
									style.gap,
								)}
							>
								{Array.from(
									{ length: tier.slots },
									(_, index) => (
										<li key={index} className={style.width}>
											<Reveal delayMs={index * 80}>
												<Painting tier={tier.id} />
											</Reveal>
										</li>
									),
								)}
							</ul>
						</div>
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
