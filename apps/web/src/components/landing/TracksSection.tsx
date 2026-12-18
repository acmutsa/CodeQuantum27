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

// Tri Nguyen: Each blank note as a share of the board (left, top, width in %, tilt in degrees), measured from Figma (desktop 516:72, phones 516:136) in the order they pop in. Aspect is the paper art's own ratio.
const PAPER = {
	torn: { src: QUEST_BOARD_ART.paperTorn, aspect: "aspect-[157/220]" },
	wide: { src: QUEST_BOARD_ART.paperWide, aspect: "aspect-[304/220]" },
	seal: { src: QUEST_BOARD_ART.paperSeal, aspect: "aspect-[173/220]" },
} as const;

type Note = readonly [
	paper: keyof typeof PAPER,
	left: number,
	top: number,
	width: number,
	tilt: number,
];

// Tri Nguyen: Desktop: two torn, wide / seal, wide, seal (3 plank bands).
const DESKTOP_NOTES: Note[] = [
	["torn", 15.54, 13.89, 12.77, 0],
	["torn", 39.69, 13.62, 12.77, -1.49],
	["wide", 61.11, 9.22, 24.74, 0],
	["seal", 12.12, 47.55, 14.08, 0],
	["wide", 34.74, 48.75, 24.74, 0],
	["seal", 67.86, 44.07, 14.08, 0],
];
// Tri Nguyen: Phones: torn torn / wide / seal seal / wide (22 plank bands).
const MOBILE_NOTES: Note[] = [
	["torn", 10.16, 7.18, 26.31, 2],
	["torn", 57.93, 5.92, 26.31, -2],
	["wide", 24.64, 27.36, 50.94, -1],
	["seal", 8.54, 47.37, 28.99, 2],
	["seal", 60.41, 47.54, 28.99, -3],
	["wide", 20.22, 67.95, 50.94, 1],
];

// Tri Nguyen: Chapter II, Choose Your Quest (Figma "Quest Board · tracks" Dusk v2, desktop 516:72, mobile 516:136). Display only for now: the tracks are not announced, so the board shows six blank notes under "COMING SOON" with no text and no click.
// Positions are fixed pixels from the Figma frames (like the About section); the board is centered and the section is as tall as the frame, so the ground and ridge land where Figma puts them.
export default function TracksSection() {
	return (
		<section
			id={SECTION_IDS.tracks}
			aria-labelledby={HEADING_ID}
			className="relative isolate min-h-[971px] overflow-hidden bg-cq-dusk-3 lg:overflow-x-visible lg:overflow-y-clip pt-9 lg:min-h-[1060px] lg:pt-[66px]"
		>
			<Scenery />

			<ChapterHeading
				id={HEADING_ID}
				title={TRACKS_COPY.title}
				dusk
				// Tri Nguyen: Phones use the smaller Figma title (31px, 516:140) so it stays on one line.
				titleClassName="text-[31px] lg:text-[60px]"
				subtitle={
					<span className="text-base tracking-[0.12em] lg:text-2xl">
						{TRACKS_COPY.subtitle}
					</span>
				}
			/>

			{/* Tri Nguyen: The board, centered: 333px wide on phones (90% of the Figma 370, top 206) and 1045px on desktop (85% of the Figma 1229, top 280). It sits low enough that its legs end inside the ground, where PlantedGround hides their feet. On desktop the board, its dragon, PlantedGround and Scenery all sit 56px lower together (.cq-sink in globals.css), so the board stays planted and the snapped screen ends on the ridge. */}
			<Reveal
				animation={BOARD_DROP}
				className="cq-sink absolute inset-x-[10px] top-[206px] z-20 mx-auto max-w-[333px] lg:inset-x-auto lg:left-1/2 lg:top-[280px] lg:-ml-[522.5px] lg:w-[1045px] lg:max-w-none"
			>
				<div aria-hidden className="relative">
					<Board
						bands={22}
						notes={MOBILE_NOTES}
						className="lg:hidden"
					/>
					<Board
						bands={3}
						notes={DESKTOP_NOTES}
						className="hidden lg:block"
					/>
				</div>
			</Reveal>
			<PlantedGround />

			{/* Tri Nguyen: Dragon reading its book on top of the board, at the Figma dragon spot (516:98 desktop, 516:186 phones), moved with the smaller board so it still sits on its top right edge (phones: 54px in from the board's right edge). */}
			<PageDragon
				pose="book"
				from="right"
				sizes="150px"
				className="cq-sink left-[calc(50%+112.5px)] top-[187px] aspect-[374/326] w-[60px] lg:left-[1015px] lg:top-[177px] lg:w-[150px]"
			/>

		</section>
	);
}

// Tri Nguyen: Top, plank bands and bottom with the legs, stacked at full width. Each piece crops its art to the Figma box (object-cover), so the heights match the design at any width.
function Board({
	bands,
	notes,
	className,
}: {
	bands: number;
	notes: Note[];
	className: string;
}) {
	return (
		<div className={className}>
			<Piece
				src={QUEST_BOARD_ART.boardTop}
				aspect="aspect-[1229/129.288]"
			/>
			{Array.from({ length: bands }, (_, i) => (
				<Piece
					key={i}
					src={QUEST_BOARD_ART.boardBand}
					aspect="aspect-[1229/91.19]"
				/>
			))}
			<Piece
				src={QUEST_BOARD_ART.boardBottom}
				aspect="aspect-[1229/345.874]"
			/>
			{notes.map(([paper, left, top, width, tilt], i) => (
				// Tri Nguyen: The outer box is what pops in (its animation ends on transform none), so the tilt lives on the inner box.
				<div
					key={i}
					data-note
					className={`absolute origin-[50%_10%] ${PAPER[paper].aspect}`}
					style={{
						left: `${left}%`,
						top: `${top}%`,
						width: `${width}%`,
						animationDelay: `${NOTE_DELAY_MS(i)}ms`,
					}}
				>
					<div
						className="relative h-full w-full"
						style={{ transform: `rotate(${tilt}deg)` }}
					>
						<Image
							src={PAPER[paper].src}
							alt=""
							fill
							sizes="(min-width: 1024px) 304px, 190px"
							className="object-cover"
						/>
					</div>
				</div>
			))}
		</div>
	);
}

function Piece({ src, aspect }: { src: string; aspect: string }) {
	return (
		<div className={`relative w-full ${aspect}`}>
			<Image
				src={src}
				alt=""
				fill
				sizes="(min-width: 1024px) 1229px, 370px"
				className="object-cover"
			/>
		</div>
	);
}

// Tri Nguyen: The trees, ground and ridge behind the board (516:73 to 516:76 desktop, 516:137 to 516:139 phones). The right tree and the desktop ground are the left art mirrored, and the middle tree is desktop only. Anchored to the page center so they stay symmetric on any width.
// On desktop the box (and its dusk fill) reaches out by the stage gutter (--cq-gutter, set by Screen) on both sides, like the About meadow, and the ground grows to the full width, so a wide window shows no bare strips at the sides. The section clips only top and bottom on desktop to allow this. The .cq-sink drop is on an inner layer, not the filled box, so the box's top edge stays at the section top and never shows as a line in the gutters.
function Scenery() {
	const tree = (className: string) => (
		<Image
			src={QUEST_BOARD_ART.tree}
			alt=""
			width={651}
			height={1244}
			sizes="380px"
			className={`absolute h-auto ${className}`}
		/>
	);
	return (
		<div
			aria-hidden
			className="pointer-events-none absolute inset-0 -z-10 overflow-hidden lg:-inset-x-[var(--cq-gutter,0px)] lg:bg-cq-dusk-3"
		>
			<div className="cq-sink absolute inset-0">
				<Image
					src={QUEST_BOARD_ART.ground}
					alt=""
					width={2064}
					height={348}
					sizes="(min-width: 1024px) 1560px, 920px"
					className={`top-[799.42px] lg:top-[770px] ${GROUND}`}
				/>
				{tree(
					"left-[calc(50%-265px)] top-[426.6px] w-[150px] lg:left-[calc(50%-790px)] lg:top-[310px] lg:w-[380px]",
				)}
				{tree(
					"left-[calc(50%+115px)] top-[426.6px] w-[150px] -scale-x-100 lg:left-[calc(50%+410px)] lg:top-[290px] lg:w-[380px]",
				)}
				{tree(
					"left-[calc(50%-570px)] top-[490px] hidden w-[250px] lg:block",
				)}
				<Ridge />
			</div>
		</div>
	);
}

// Tri Nguyen: The ground art's size and spot, shared by Scenery and PlantedGround so the two copies line up pixel for pixel. Desktop keeps the Figma 263px height and only stretches sideways on wide windows, so its top edge under the board stays where the legs expect it.
const GROUND =
	"absolute left-[calc(50%-455px)] h-auto w-[920px] max-w-none lg:left-[calc(50%-max(780px,50%))] lg:h-[263px] lg:w-[max(1560px,100%)] lg:-scale-x-100";

// Tri Nguyen: A second copy of the ground drawn over the board, cut to the band from the bottom of the board's frame down to the ridge (phones 856.75 to 941.5, desktop 849 to 937.5). Where the ground is solid it covers the legs, so they end along the ground's own edge and look planted. It starts exactly at the frame's bottom (board top + its art height above the legs), so it never covers the frame, and it matches the ground behind pixel for pixel, so the cut never shows.
// The board drops in behind it, so it lands into the ground. Decorative only.
function PlantedGround() {
	return (
		<div
			aria-hidden
			className="cq-sink pointer-events-none absolute inset-x-0 top-[856.75px] z-30 h-[84.75px] overflow-hidden lg:-inset-x-[var(--cq-gutter,0px)] lg:top-[849px] lg:h-[88.5px]"
		>
			<Image
				src={QUEST_BOARD_ART.ground}
				alt=""
				width={2064}
				height={348}
				sizes="(min-width: 1024px) 1560px, 920px"
				className={`-top-[57.33px] lg:-top-[79px] ${GROUND}`}
			/>
		</div>
	);
}

// Tri Nguyen: The ridge along the bottom that leads into the Sponsors screen (516:82/83 desktop, 516:159/160 phones), each one SVG of the Figma fill plus crest line. Extra height above the Figma top leaves room for the crest line's stroke; the desktop fill runs 1.5px past the section's bottom edge (1060), so its soft edge hides under the next screen and the seam stays solid. Drawn last in Scenery, so it sits over the ground and trees but under the board's legs.
function Ridge() {
	return (
		<>
			<img
				src={QUEST_BOARD_ART.ridgeMobile}
				alt=""
				className="absolute inset-x-0 top-[941.5px] h-[35.5px] w-full lg:hidden"
			/>
			<img
				src={QUEST_BOARD_ART.ridge}
				alt=""
				className="absolute inset-x-0 top-[937.5px] hidden h-[123.5px] w-full lg:block"
			/>
		</>
	);
}
