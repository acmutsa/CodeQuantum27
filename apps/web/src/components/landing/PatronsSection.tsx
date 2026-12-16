import Image from "next/image";
import Reveal from "@/components/schedule/sky/Reveal";
import { SCENERY_ART } from "@/components/storybook/assets";
import ChapterHeading from "@/components/storybook/ChapterHeading";
import { ROUTES, SECTION_IDS } from "@/components/storybook/routes";
import ScrollButton from "@/components/storybook/ScrollButton";
import { cn } from "@/lib/utils/client/cn";
import { PATRONS_COPY } from "./content";
import PageDragon from "./PageDragon";

const HEADING_ID = "patrons-title";
const SAND_BAND =
	"bg-[linear-gradient(180deg,#F6ECD6_0%,#EDDBB8_25%,#EDDBB8_80%,#F6ECD6_100%)]";
const FRAME_SHADOW = "shadow-[0_8px_18px_rgba(61,35,64,0.22)]";

type TierId = (typeof PATRONS_COPY.tiers)[number]["id"];

// Tri Nguyen: How each tier's paintings look (Figma "Sponsors · concept: gallery of paintings, 4 tiers"). Sizes are phones first, then the 1440 desktop stage.
// metal is the frame and nameplate gradient, edge its outline, border the frame thickness, mark the tier's little gem (top of each frame and beside the row title).
const TIER_STYLE: Record<
	TierId,
	{
		metal: string;
		edge: string;
		rule: string;
		width: string;
		border: string;
		text: string;
		gap: string;
		mark: string;
		shadow: string;
	}
> = {
	diamond: {
		metal: "bg-[linear-gradient(135deg,#FFFFFF,#DDEFF7_25%,#9CC6DA_50%,#F2FAFF_75%,#B7D8E8)]",
		edge: "border-[#6E9DB4]",
		rule: "bg-[#6E9DB4]",
		width: "w-[80%] lg:w-[340px]",
		border: "p-3.5 lg:p-6",
		text: "text-xl lg:text-[28px]",
		gap: "",
		mark: "size-4 rotate-45 border border-white bg-[linear-gradient(135deg,#FFFFFF,#BFE3F2,#7FB3CC)] shadow-[0_0_8px_#9CC6DA] lg:size-[22px]",
		// Tri Nguyen: The top tier also glows icy blue.
		shadow: "shadow-[0_10px_22px_rgba(61,35,64,0.22),0_0_34px_6px_rgba(191,227,242,0.8)]",
	},
	platinum: {
		metal: "bg-[linear-gradient(135deg,#FFF9EE,#EADFCB_25%,#B3A38A_50%,#F6EDDD_75%,#D4C5AC)]",
		edge: "border-[#8C8478]",
		rule: "bg-[#8C8478]",
		width: "w-[46%] lg:w-[270px]",
		border: "p-3 lg:p-5",
		text: "text-base lg:text-2xl",
		gap: "lg:gap-x-14",
		mark: "size-4 rounded-full border border-[#8C8478] bg-[radial-gradient(circle_at_35%_30%,#FFFFFF,#CFC8BC)] lg:size-[30px]",
		shadow: FRAME_SHADOW,
	},
	gold: {
		metal: "bg-[linear-gradient(135deg,#F6DC94,#D7A33D_25%,#9C6B1E_50%,#EBC462_75%,#B9862C)]",
		edge: "border-[#8A5E1A]",
		rule: "bg-[#8A5E1A]",
		width: "w-[46%] lg:w-[220px]",
		border: "p-2.5 lg:p-[17px]",
		text: "text-sm lg:text-xl",
		gap: "lg:gap-x-11",
		mark: "size-4 bg-[linear-gradient(135deg,#FFF1C2,#B9862C,#6B4510)] [clip-path:polygon(50%_0,61%_35%,98%_35%,68%_57%,79%_91%,50%_70%,21%_91%,32%_57%,2%_35%,39%_35%)] lg:size-[26px]",
		shadow: FRAME_SHADOW,
	},
	silver: {
		metal: "bg-[linear-gradient(135deg,#F4F4F2,#C9CACC_25%,#8E9095_50%,#E2E3E5_75%,#A9ABAF)]",
		edge: "border-[#74767B]",
		rule: "bg-[#74767B]",
		width: "w-[46%] lg:w-[170px]",
		border: "p-2 lg:p-[13px]",
		text: "text-sm lg:text-[17px]",
		gap: "lg:gap-x-9",
		mark: "size-3 rounded-full border border-[#74767B] bg-[linear-gradient(135deg,#F4F4F2,#C9CACC,#8E9095)] lg:size-4",
		shadow: FRAME_SHADOW,
	},
};

// Tri Nguyen: Twinkling stars around the diamond painting (cq-twinkle, staggered so they never all blink together).
const SPARKLES = [
	"-left-5 top-0 text-xl",
	"-right-4 top-6 text-base [animation-delay:0.8s]",
	"-left-4 bottom-12 text-sm [animation-delay:1.6s]",
	"-right-5 bottom-8 text-lg [animation-delay:1.2s]",
];

// Tri Nguyen: One sponsor painting: hung on a wire from a nail, metal frame, parchment canvas, blank nameplate underneath. Pure decoration around the label, so screen readers only hear the label.
function Painting({ tier }: { tier: TierId }) {
	const style = TIER_STYLE[tier];
	return (
		<div className="relative mt-[30px]">
			<svg
				aria-hidden
				viewBox="0 0 60 26"
				preserveAspectRatio="none"
				className="absolute bottom-full left-[20%] h-[26px] w-[60%]"
			>
				<polyline
					points="0,26 30,1 60,26"
					fill="none"
					stroke="#8A6A3A"
					strokeWidth="1.5"
					vectorEffect="non-scaling-stroke"
				/>
			</svg>
			<span
				aria-hidden
				className="absolute -top-[30px] left-1/2 size-[7px] -translate-x-1/2 rounded-full bg-cq-muted"
			/>
			{tier === "diamond" &&
				SPARKLES.map((place) => (
					<span
						key={place}
						aria-hidden
						className={cn(
							"absolute text-white [text-shadow:0_0_6px_#9CC6DA] motion-safe:animate-cq-twinkle",
							place,
						)}
					>
						✦
					</span>
				))}
			<div
				className={cn(
					"relative rounded-[3px] border",
					style.metal,
					style.edge,
					style.border,
					style.shadow,
				)}
			>
				<span
					aria-hidden
					className={cn(
						"absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2",
						style.mark,
					)}
				/>
				<div
					className={cn(
						"flex aspect-[34/25] items-center justify-center border border-black/15 bg-[#FFF8E9] px-2 text-center font-grenze font-medium leading-tight text-cq-muted shadow-[inset_0_2px_8px_rgba(61,35,64,0.18)]",
						style.text,
					)}
				>
					{PATRONS_COPY.slotLabel}
				</div>
			</div>
			<span
				aria-hidden
				className={cn(
					"mx-auto mt-2.5 block h-5 w-[66%] max-w-[190px] rounded-[3px] border shadow-[0_2px_4px_rgba(61,35,64,0.15)] lg:h-6",
					style.metal,
					style.edge,
				)}
			/>
		</div>
	);
}

// Tri Nguyen: Our Sponsors (Figma calls it "Our Partners") (Figma 182:406 desktop, 182:611 mobile; gallery concept on the "Dragon · per-page fly-out (concept v2)" page). A pennant garland strung across the top, a warm sand band, and a gallery wall of framed paintings, one row per sponsor tier (PATRONS_COPY.tiers).
// Desktop: about two screens tall, so LandingPage wraps it in a flow Screen and it scrolls. Phones: the rows wrap two paintings across.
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

			{/* Tri Nguyen: One row per tier, biggest first. Fill a painting with the sponsor's logo and name once they are confirmed. */}
			<div className="relative z-10 mx-auto mt-8 flex w-full max-w-[1032px] flex-col gap-8 px-6 lg:gap-[30px]">
				{PATRONS_COPY.tiers.map((tier) => {
					const style = TIER_STYLE[tier.id];
					return (
						<div key={tier.id}>
							<h3 className="flex items-center justify-center gap-3 font-gotisch text-[26px] font-bold text-cq-title lg:gap-3.5 lg:text-[34px]">
								<span
									aria-hidden
									className={cn(
										"h-px w-12 lg:w-[150px]",
										style.rule,
									)}
								/>
								<span
									aria-hidden
									className={cn(style.mark, "lg:scale-75")}
								/>
								{tier.name}
								<span
									aria-hidden
									className={cn(style.mark, "lg:scale-75")}
								/>
								<span
									aria-hidden
									className={cn(
										"h-px w-12 lg:w-[150px]",
										style.rule,
									)}
								/>
							</h3>
							<ul
								className={cn(
									"mt-1 flex flex-wrap justify-center gap-x-[4%] gap-y-4",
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

			<div className="relative z-10 mt-8 flex justify-center lg:mt-9">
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
