import Image from "next/image";
import Reveal from "@/components/schedule/sky/Reveal";
import { QUEST_BOARD_ART } from "@/components/storybook/assets";
import ChapterHeading from "@/components/storybook/ChapterHeading";
import { SECTION_IDS } from "@/components/storybook/routes";
import { TRACKS_COPY } from "./content";
import PageDragon from "./PageDragon";

const HEADING_ID = "tracks-title";

// Tri Nguyen: The board drops out of the sky (cq-board-drop), then every note inside it pops in with cq-pop-in. The arbitrary variant reaches the notes from the board's Reveal, which can only take one animation class. Both are motion-safe, so reduced motion shows everything at once.
const BOARD_DROP =
	"motion-safe:animate-cq-board-drop motion-safe:[&_[data-note]]:animate-cq-pop-in";
// Tri Nguyen: Notes wait for the board to land (about 550ms), then pop in 110ms apart like the HackTX sponsor pillows.
const NOTE_DELAY_MS = (i: number) => 550 + i * 110;

// The board art's own size. The board keeps this shape at every width, so the notes (placed in % of it) stay where the mockup puts them.
const BOARD_W = 2056;
const BOARD_H = 1557;

// Each paper's art size, used for its box's aspect ratio.
const PAPER = {
	seal: { src: QUEST_BOARD_ART.paperSeal, width: 528, height: 672 },
	wide: { src: QUEST_BOARD_ART.paperWide, width: 650, height: 397 },
	torn: { src: QUEST_BOARD_ART.paperTorn, width: 440, height: 414 },
} as const;

type Note = readonly [
	paper: keyof typeof PAPER,
	left: number,
	top: number,
	width: number,
];

// The three blank notes as a share of the board (left, top, width in %), measured from the team's reference mockup, in the order they pop in. Phones use the same layout on a smaller board.
const NOTES: Note[] = [
	["seal", 10.75, 15.61, 25.44],
	["wide", 55.59, 18.11, 31.52],
	["torn", 62.84, 47.21, 21.25],
];

// Brick tile size: the bricks keep the mockup's scale next to the board (the board is 920px wide on desktop, 370px at most on phones).
const WALL = "bg-[length:232px_auto] lg:bg-[length:576px_auto]";

// Tri Nguyen: Chapter II, Choose Your Quest. Display only for now: the tracks are not announced, so the board shows blank notes under "COMING SOON" with no text and no click.
// The Quest board hangs on a castle wall (the team's reference mockup): the brick wall fills the section, the board is centered under the heading, and the ridge along the bottom leads into Sponsors.
export default function TracksSection() {
	return (
		<section
			id={SECTION_IDS.tracks}
			aria-labelledby={HEADING_ID}
			className="relative isolate min-h-[560px] overflow-hidden bg-[#C9B8A2] pt-9 lg:min-h-[1060px] lg:overflow-x-visible lg:overflow-y-clip lg:pt-[66px]"
		>
			<Scenery />

			{/* Dark ink so the heading reads on the light bricks. */}
			<ChapterHeading
				id={HEADING_ID}
				title={TRACKS_COPY.title}
				dusk
				// Tri Nguyen: Phones use the smaller Figma title (31px, 516:140) so it stays on one line.
				titleClassName="text-[31px] text-[#3B2117] [text-shadow:0_0_14px_#FFF8E9,0_0_4px_#FFF8E9] lg:text-[60px]"
				subtitle={
					<span className="text-base font-semibold tracking-[0.12em] text-[#5C3A2A] [text-shadow:0_0_10px_#FFF8E9,0_0_3px_#FFF8E9] lg:text-2xl">
						{TRACKS_COPY.subtitle}
					</span>
				}
			/>

			{/* The board, centered: up to 370px wide on phones and 920px on desktop. On desktop it sits 56px lower with the ridge (.cq-sink in globals.css), so the snapped screen ends on the ridge with a strip of wall above it. */}
			<Reveal
				animation={BOARD_DROP}
				className="cq-sink absolute inset-x-[10px] top-[200px] z-20 mx-auto max-w-[370px] lg:inset-x-auto lg:left-1/2 lg:top-[215px] lg:-ml-[460px] lg:w-[920px] lg:max-w-none"
			>
				<Board />
			</Reveal>

			{/* Tri Nguyen: Dragon reading its book on top of the board, sitting on the frame's top right edge (phones: 54px in from the board's right edge). */}
			<PageDragon
				pose="book"
				from="right"
				sizes="150px"
				className="cq-sink left-[calc(50%+112.5px)] top-[162px] aspect-[374/326] w-[60px] lg:left-[980px] lg:top-[120px] lg:w-[150px]"
			/>
		</section>
	);
}

// The board art with the notes pinned on it.
function Board() {
	return (
		<div
			aria-hidden
			className="relative w-full"
			style={{ aspectRatio: `${BOARD_W} / ${BOARD_H}` }}
		>
			<Image
				src={QUEST_BOARD_ART.board}
				alt=""
				fill
				sizes="(min-width: 1024px) 920px, 370px"
				className="object-contain drop-shadow-[0_10px_18px_rgba(59,33,23,0.35)]"
			/>
			{NOTES.map(([paper, left, top, width], i) => (
				<div
					key={paper}
					data-note
					className="absolute origin-[50%_10%]"
					style={{
						left: `${left}%`,
						top: `${top}%`,
						width: `${width}%`,
						aspectRatio: `${PAPER[paper].width} / ${PAPER[paper].height}`,
						animationDelay: `${NOTE_DELAY_MS(i)}ms`,
					}}
				>
					<Image
						src={PAPER[paper].src}
						alt=""
						fill
						sizes="(min-width: 1024px) 290px, 120px"
						className="object-contain"
					/>
				</div>
			))}
		</div>
	);
}

// The brick wall behind everything, and the ridge along the bottom that leads into Sponsors. On desktop the wall reaches out by the stage gutter (--cq-gutter, set by Screen) on both sides, so a wide window shows no bare strips; the section clips only top and bottom on desktop to allow this. The ridge rides on the .cq-sink layer with the board, so it stays the same distance below it.
function Scenery() {
	return (
		<div
			aria-hidden
			className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[position:center_top] bg-repeat lg:-inset-x-[var(--cq-gutter,0px)] ${WALL}`}
			style={{ backgroundImage: `url(${QUEST_BOARD_ART.wall})` }}
		>
			{/* A soft shadow under the seam with the About meadow, so the wall does not start on a hard line. */}
			<div className="absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-[#3B2117]/25 to-transparent lg:h-10" />
			<div className="cq-sink absolute inset-0">
				<Ridge />
			</div>
		</div>
	);
}

// Tri Nguyen: The ridge along the bottom that leads into the Sponsors screen (516:82/83 desktop, 516:159/160 phones), each one SVG of the Figma fill plus crest line. Anchored to the section's bottom; the fill runs a few px past it, so its soft edge hides under the next screen and the seam stays solid.
function Ridge() {
	return (
		<>
			<img
				src={QUEST_BOARD_ART.ridgeMobile}
				alt=""
				className="absolute inset-x-0 -bottom-[6px] h-[35.5px] w-full lg:hidden"
			/>
			<img
				src={QUEST_BOARD_ART.ridge}
				alt=""
				className="absolute inset-x-0 -bottom-px hidden h-[123.5px] w-full lg:block"
			/>
		</>
	);
}
