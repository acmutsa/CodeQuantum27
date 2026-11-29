import Image from "next/image";
import ChapterHeading from "@/components/storybook/ChapterHeading";
import { SCENERY_ART } from "@/components/storybook/assets";
import { SECTION_IDS } from "@/components/storybook/routes";
import { TRACKS_COPY } from "./content";
import TracksBook from "./tracks/TracksBook";

const HEADING_ID = "tracks-title";

// Tri Nguyen: The four thorn-rose corners (Figma 254:814 desktop, 254:894 phone). The art grows from the bottom-left, so the other corners are mirrored copies. Phone sizes first, lg: is the 1440 stage.
const VINES = [
	{
		place: "bottom-6 left-[-18px] w-28 lg:bottom-[30px] lg:left-[-24px] lg:w-[280px]",
		flip: "",
	},
	{
		place: "bottom-6 right-[-18px] w-28 lg:bottom-0 lg:right-[-28px] lg:w-[240px]",
		flip: "-scale-x-100",
	},
	{
		place: "left-[-14px] top-[-20px] w-20 lg:left-[-20px] lg:top-[-30px] lg:w-[170px]",
		flip: "-scale-y-100",
	},
	{
		place: "right-[-14px] top-[-20px] w-20 lg:right-[-20px] lg:top-[-30px] lg:w-[170px]",
		flip: "-scale-100",
	},
] as const;

// Tri Nguyen: Chapter II, The Book of Tracks (Figma 182:322 desktop, 182:519 mobile). The interactive book lives in tracks/TracksBook.
// It has no cloud bank of its own (too many clouds on the page), so it ends on plain parchment that runs straight into the Journey chapter.
export default function TracksSection() {
	return (
		<section
			id={SECTION_IDS.tracks}
			aria-labelledby={HEADING_ID}
			className="relative isolate scroll-mt-16 overflow-x-clip pb-16 pt-14 lg:scroll-mt-[72px] lg:overflow-x-visible lg:pb-6 lg:pt-6"
		>
			{/* Tri Nguyen: Vines sit behind the book and never take clicks. */}
			<div
				aria-hidden
				className="pointer-events-none absolute inset-0 -z-10"
			>
				{VINES.map(({ place, flip }) => (
					<Image
						key={place}
						src={SCENERY_ART.thornRoses}
						alt=""
						width={600}
						height={943}
						sizes="(min-width: 1024px) 280px, 112px"
						className={`absolute h-auto ${place} ${flip}`}
					/>
				))}
			</div>
			<ChapterHeading
				id={HEADING_ID}
				title={TRACKS_COPY.title}
				subtitle={
					<>
						<span className="hidden lg:inline">
							{TRACKS_COPY.subtitle}
						</span>
						<span className="lg:hidden">
							{TRACKS_COPY.subtitleMobile}
						</span>
					</>
				}
			/>
			<div className="relative z-20">
				<TracksBook />
			</div>
		</section>
	);
}
