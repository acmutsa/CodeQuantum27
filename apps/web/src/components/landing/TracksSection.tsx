import Image from "next/image";
import ChapterHeading from "@/components/storybook/ChapterHeading";
import { SCENERY_ART } from "@/components/storybook/assets";
import { SECTION_IDS } from "@/components/storybook/routes";
import { TRACKS_COPY } from "./content";
import PageDragon from "./PageDragon";
import TitleRoses from "./tracks/TitleRoses";
import TracksBook from "./tracks/TracksBook";

const HEADING_ID = "tracks-title";

// Tri Nguyen: The four rose vines around the book, a different one in each corner (Figma 317:2 to 317:5), generated in the style of the design team's rose.png with small roses, then snapped to its four flat colors.
// Each is drawn climbing from the bottom-left corner up the side and along the bottom, so the other corners flip theirs, and each top vine meets its bottom vine halfway up the side.
// width and height are each file's own size, so none of them is stretched.
// Phone sizes first. On desktop each vine is 54% of the screen tall, so top and bottom overlap at mid side on any window,
// and they sit at the window edge (--cq-gutter from Screen), so a stage that fits by height has no bare parchment beside it.
const LEFT = "lg:left-[calc(var(--cq-gutter,0px)*-1)]";
const RIGHT = "lg:right-[calc(var(--cq-gutter,0px)*-1)]";
const VINES = [
	{
		art: 0,
		width: 833,
		height: 1248,
		place: `bottom-0 left-0 w-28 ${LEFT}`,
		flip: "",
	},
	{
		art: 1,
		width: 801,
		height: 1218,
		place: `bottom-0 right-0 w-28 ${RIGHT}`,
		flip: "-scale-x-100",
	},
	{
		art: 2,
		width: 840,
		height: 1243,
		place: `left-0 top-0 w-20 ${LEFT}`,
		flip: "-scale-y-100",
	},
	{
		art: 3,
		width: 773,
		height: 1200,
		place: `right-0 top-0 w-20 ${RIGHT}`,
		flip: "-scale-100",
	},
] as const;

// Tri Nguyen: Chapter II, The Book of Tracks (Figma 182:322 desktop, 182:519 mobile). The interactive book lives in tracks/TracksBook.
// It has no cloud bank of its own (too many clouds on the page), so it ends on plain parchment that runs straight into the Patrons chapter.
export default function TracksSection() {
	return (
		<section
			id={SECTION_IDS.tracks}
			aria-labelledby={HEADING_ID}
			className="relative isolate overflow-x-clip pb-16 pt-14 lg:flex lg:min-h-[var(--cq-screen-h)] lg:flex-col lg:justify-center lg:overflow-x-visible lg:pb-6 lg:pt-6"
		>
			{/* Tri Nguyen: Vines sit behind the book and never take clicks. */}
			<div
				aria-hidden
				className="pointer-events-none absolute inset-0 -z-10"
			>
				{VINES.map(({ art, width, height, place, flip }) => (
					<Image
						key={place}
						src={SCENERY_ART.roseVines[art]}
						alt=""
						width={width}
						height={height}
						sizes="(min-width: 1024px) 360px, 112px"
						className={`absolute h-auto lg:h-[54%] lg:w-auto ${place} ${flip}`}
					/>
				))}
			</div>
			<ChapterHeading
				id={HEADING_ID}
				title={TRACKS_COPY.title}
				decor={<TitleRoses />}
				// Tri Nguyen: Extra room above and below the title so the garland clears the section edge and what follows.
				titleClassName="cq-title-gold mt-12 mb-6 lg:mb-8 lg:mt-[60px]"
				// Tri Nguyen: Desktop has no subtitle (the ribbons and arrows explain themselves), phones keep the swipe hint.
				subtitle={
					<span className="lg:hidden">
						{TRACKS_COPY.subtitleMobile}
					</span>
				}
				className="lg:[&>p]:hidden"
			/>
			<div className="relative z-20">
				<TracksBook />
			</div>
			{/* Tri Nguyen: Dragon reading a book, in the margin left of the book (desktop). */}
			<PageDragon
				pose="book"
				from="left"
				sizes="190px"
				className="hidden aspect-[374/326] w-[190px] lg:left-[20px] lg:top-[380px] lg:block"
			/>
		</section>
	);
}
