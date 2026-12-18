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

			{/* Tri Nguyen: The board, centered, 370px wide on phones (10px from each edge, Figma top 186) and 1229px on desktop (top 244). Its legs run to the ground. */}
			<Reveal
				animation={BOARD_DROP}
				className="absolute inset-x-[10px] top-[186px] z-20 mx-auto max-w-[370px] lg:inset-x-auto lg:left-1/2 lg:top-[244px] lg:-ml-[614.5px] lg:w-[1229px] lg:max-w-none"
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

			{/* Tri Nguyen: Dragon reading its book on top of the board, at the Figma dragon spot (516:98 desktop, 516:186 phones). */}
			<PageDragon
				pose="book"
				from="right"
				sizes="150px"
				className="left-[calc(100%-64px)] top-[167px] aspect-[374/326] w-[60px] lg:left-[1067px] lg:top-[141px] lg:w-[150px]"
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
// On desktop the box (and its dusk fill) reaches out by the stage gutter (--cq-gutter, set by Screen) on both sides, like the About meadow, and the ground grows to the full width, so a wide window shows no bare strips at the sides. The section clips only top and bottom on desktop to allow this.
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
			<Image
				src={QUEST_BOARD_ART.ground}
				alt=""
				width={2064}
				height={348}
				sizes="(min-width: 1024px) 1560px, 920px"
				className="absolute left-[calc(50%-455px)] top-[799.42px] h-auto w-[920px] max-w-none lg:left-[calc(50%-max(780px,50%))] lg:top-[770px] lg:w-[max(1560px,100%)] lg:-scale-x-100"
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
