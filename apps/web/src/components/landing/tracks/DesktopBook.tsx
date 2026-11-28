"use client";

import Image from "next/image";
import { type CSSProperties, type ReactNode, useEffect, useRef } from "react";
import { BOOK_ART, SCROLL_BUTTON_ART } from "@/components/storybook/assets";
import { cn } from "@/lib/utils/client/cn";
import { TRACKS, TRACKS_COPY } from "../content";
import {
	artCrop,
	type Box,
	boxPercent,
	type TurnDirection,
} from "./book-pages";
import { LeftPage, RightPage } from "./BookPages";
import RibbonShape from "./RibbonShape";
import { bookKeyDown, useSwipe, useTabKeys } from "./useBookControls";
import type { Turn } from "./TracksBook";

// Tri Nguyen: Geometry from Figma "Tracks · Book of Tracks" (182:322), in px of the 1080 x 675 open book.
const BOOK = { w: 1080, h: 675 };
const LEFT_SLOT: Box = { x: 85, y: 12, w: 455, h: 503 };
const RIGHT_SLOT: Box = { x: 540, y: 12, w: 455, h: 503 };
const COVER: Box = { x: 340, y: 0, w: 400, h: 574 };
const CURL: Box = { x: 952, y: 486, w: 44, h: 44 };
const ribbonBox = (i: number, active: boolean): Box => ({
	x: 1010,
	y: 69 + i * 70,
	w: active ? 246 : 222,
	h: 50,
});

// Tri Nguyen: One Figma pixel at the current book width. The book box is a size container, so 100cqw is its width.
const BOOK_UNIT = { "--u": "calc(100cqw / 1080)" } as CSSProperties;

type DesktopBookProps = {
	idPrefix: string;
	index: number;
	turn: Turn | null;
	opened: boolean;
	turnTo: (target: number, dir?: TurnDirection) => void;
	onTurnDone: () => void;
};

// Tri Nguyen: Desktop Book of Tracks. Starts as a closed book that swings open the first time it scrolls into view,
// then shows one track per spread. Pages flip in 3D, ribbons on the right jump to a track, and the arrows and buttons turn pages.
export default function DesktopBook({
	idPrefix,
	index,
	turn,
	opened,
	turnTo,
	onTurnDone,
}: DesktopBookProps) {
	const track = TRACKS[index];
	const turnBy = (dir: TurnDirection) => turnTo(index + dir, dir);
	const swipe = useSwipe(turnBy);
	const { tabs, onKeyDown } = useTabKeys(index, TRACKS.length, turnTo);
	const tabId = (i: number) => `${idPrefix}-tab-${i}`;
	const panelId = `${idPrefix}-panel`;

	// Tri Nguyen: While a page is mid-flip, the side it has not landed on yet keeps showing the old track.
	const leftIndex = turn?.dir === 1 ? turn.from : index;
	const rightIndex = turn?.dir === -1 ? turn.from : index;

	return (
		<div
			role="group"
			aria-roledescription="book"
			aria-label={TRACKS_COPY.title}
			tabIndex={0}
			onKeyDown={(e) => bookKeyDown(e, turnBy)}
			className="relative mx-auto mt-4 hidden w-full max-w-[1440px] rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-gold lg:block"
		>
			{/* Tri Nguyen: 864px wide on the 1440 stage (Figma draws it at 1080) so the whole chapter fits one screen. Everything inside scales with it through --u. */}
			<div
				className="relative mx-auto aspect-[1080/675] w-[60%] [container-type:inline-size] [perspective:2400px]"
				style={BOOK_UNIT}
			>
				<div
					className={cn(
						"absolute inset-0 transition-[opacity,transform] delay-300 duration-700 ease-out [perspective:2400px]",
						!opened &&
							"motion-safe:scale-[0.94] motion-safe:opacity-0",
					)}
				>
					{/* Tri Nguyen: Ribbons come first so the book art covers their tucked-in ends. */}
					<div
						role="tablist"
						aria-label={TRACKS_COPY.tabsLabel}
						aria-orientation="vertical"
						onKeyDown={onKeyDown}
					>
						{TRACKS.map((t, i) => {
							const active = i === index;
							return (
								<button
									key={t.tab}
									ref={(el) => {
										tabs.current[i] = el;
									}}
									type="button"
									role="tab"
									id={tabId(i)}
									aria-selected={active}
									aria-controls={panelId}
									tabIndex={active ? 0 : -1}
									onClick={() => turnTo(i)}
									style={boxPercent(
										ribbonBox(i, active),
										BOOK,
									)}
									className={cn(
										"absolute text-left transition-transform duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-gold",
										active
											? "drop-shadow-[0_0_8px_rgba(215,163,61,0.8)]"
											: "motion-safe:hover:translate-x-[calc(6*var(--u))]",
									)}
								>
									<RibbonShape color={t.ribbon} />
									<span
										aria-hidden
										className={cn(
											"absolute left-[calc(66*var(--u))] top-[calc(9*var(--u))] flex size-[calc(32*var(--u))] items-center justify-center rounded-full border-[1.5px] font-bold leading-none",
											active
												? "border-[#8A5A14] bg-cq-gold text-[calc(14*var(--u))] text-[#401F42]"
												: "border-cq-gold bg-[#FAEDCC] text-[calc(14*var(--u))] text-cq-title",
										)}
									>
										{t.numeral}
									</span>
									<span className="sr-only">
										{t.numeral}.{" "}
									</span>
									<span
										className={cn(
											"absolute left-[calc(106*var(--u))] top-1/2 -translate-y-1/2 whitespace-nowrap leading-none text-[#FAEDCC] [text-shadow:0_1px_1px_rgba(38,18,26,0.45)]",
											active
												? "text-[calc(17*var(--u))] font-bold"
												: "text-[calc(15*var(--u))] font-semibold",
										)}
									>
										{t.tab}
									</span>
								</button>
							);
						})}
					</div>

					<Image
						src={BOOK_ART.open}
						alt=""
						fill
						sizes="(min-width: 1440px) 864px, 60vw"
						className="pointer-events-none object-contain drop-shadow-[0_16px_15px_rgba(61,36,64,0.18)]"
					/>

					<div
						role="tabpanel"
						id={panelId}
						aria-labelledby={tabId(index)}
						className="absolute inset-0 touch-pan-y"
						{...swipe}
					>
						<div
							className="absolute"
							style={boxPercent(LEFT_SLOT, BOOK)}
						>
							<LeftPage
								track={TRACKS[leftIndex]}
								index={leftIndex}
							/>
						</div>
						<div
							className="absolute"
							style={boxPercent(RIGHT_SLOT, BOOK)}
						>
							<RightPage
								track={TRACKS[rightIndex]}
								index={rightIndex}
							/>
						</div>
					</div>

					{/* Tri Nguyen: Folded corner hint. Clicking it turns the page (the buttons below do the same for keyboard users). */}
					<svg
						aria-hidden
						viewBox="0 0 40 40"
						onClick={() => turnBy(1)}
						className="absolute cursor-pointer transition-transform duration-300 motion-safe:hover:-translate-x-[calc(3*var(--u))] motion-safe:hover:-translate-y-[calc(3*var(--u))]"
						style={boxPercent(CURL, BOOK)}
					>
						<path
							d="M36 5L5 36Q24 34 29 29Q34 24 36 5Z"
							fill="#F8EBCB"
							stroke="#5A3A22"
							strokeWidth="2"
							strokeLinejoin="round"
						/>
					</svg>

					{turn && (
						<Leaf key={turn.key} turn={turn} onDone={onTurnDone} />
					)}
				</div>

				{/* Tri Nguyen: Closed cover shown before the book opens. It slides to the spine and swings open around its left edge. Reduced motion skips it. */}
				<div
					aria-hidden
					className={cn(
						"pointer-events-none absolute origin-left transition-[transform,opacity] duration-1000 ease-in-out [backface-visibility:hidden] motion-reduce:hidden",
						opened &&
							"opacity-0 [transform:translateX(calc(200*var(--u)))_rotateY(-180deg)]",
					)}
					style={boxPercent(COVER, BOOK)}
				>
					<Image
						src={BOOK_ART.closed}
						alt=""
						fill
						sizes="400px"
						className="object-contain drop-shadow-[0_16px_15px_rgba(61,36,64,0.22)]"
					/>
				</div>
			</div>

			<div className="mt-4 flex items-center justify-center gap-[76px]">
				<PageButton onClick={() => turnBy(-1)}>
					<span aria-hidden>‹&nbsp;&nbsp;</span>
					{TRACKS_COPY.previous}
				</PageButton>
				<p
					aria-live="polite"
					className="w-[120px] text-center text-xl font-semibold text-cq-title"
				>
					<span aria-hidden>
						{index + 1} / {TRACKS.length}
					</span>
					<span className="sr-only">
						{TRACKS_COPY.pageOf(index + 1, TRACKS.length)}:{" "}
						{track.title}
					</span>
				</p>
				<PageButton onClick={() => turnBy(1)}>
					{TRACKS_COPY.next}
					<span aria-hidden>&nbsp;&nbsp;›</span>
				</PageButton>
			</div>
		</div>
	);
}

// Tri Nguyen: The page that flips over the spine. Its front shows the page being turned away and its back shows the new page,
// both painted with the same crop of the book art as the page underneath, so the leaf is invisible at rest.
function Leaf({ turn, onDone }: { turn: Turn; onDone: () => void }) {
	const ref = useRef<HTMLDivElement>(null);
	const forward = turn.dir === 1;

	useEffect(() => {
		const anim = ref.current?.animate(
			[
				{ transform: "rotateY(0deg)" },
				{ transform: `rotateY(${forward ? -180 : 180}deg)` },
			],
			{
				duration: 650,
				easing: "cubic-bezier(0.45, 0.05, 0.35, 1)",
				fill: "forwards",
			},
		);
		if (!anim) return;
		anim.onfinish = onDone;
		return () => anim.cancel();
	}, [forward, onDone]);

	const fromSlot = forward ? RIGHT_SLOT : LEFT_SLOT;
	const toSlot = forward ? LEFT_SLOT : RIGHT_SLOT;
	const page = (slot: Box, i: number) =>
		slot === LEFT_SLOT ? (
			<LeftPage track={TRACKS[i]} index={i} />
		) : (
			<RightPage track={TRACKS[i]} index={i} />
		);

	return (
		<div
			ref={ref}
			aria-hidden
			className={cn(
				"pointer-events-none absolute [transform-style:preserve-3d]",
				forward ? "origin-left" : "origin-right",
			)}
			style={boxPercent(fromSlot, BOOK)}
		>
			<LeafFace slot={fromSlot}>{page(fromSlot, turn.from)}</LeafFace>
			<LeafFace slot={toSlot} back>
				{page(toSlot, turn.to)}
			</LeafFace>
		</div>
	);
}

function LeafFace({
	slot,
	back,
	children,
}: {
	slot: Box;
	back?: boolean;
	children: ReactNode;
}) {
	return (
		<div
			className={cn(
				"absolute inset-0 overflow-hidden [backface-visibility:hidden]",
				back && "[transform:rotateY(180deg)]",
			)}
			style={{
				backgroundImage: `url(${BOOK_ART.open})`,
				...artCrop(slot, BOOK),
			}}
		>
			{children}
			{/* Tri Nguyen: Soft shadow along the spine so the turning page reads as curved paper. */}
			<span
				className={cn(
					"absolute inset-y-0 w-1/4 from-[rgba(61,36,64,0.14)] to-transparent",
					slot === LEFT_SLOT
						? "right-0 bg-gradient-to-l"
						: "left-0 bg-gradient-to-r",
				)}
			/>
		</div>
	);
}

// Tri Nguyen: Same parchment look as storybook/ScrollButton, but a real <button> because turning a page is an action, not a link.
function PageButton({
	onClick,
	children,
}: {
	onClick: () => void;
	children: ReactNode;
}) {
	const roll =
		"h-full w-[13px] shrink-0 bg-contain bg-no-repeat transition-transform duration-300";
	return (
		<button
			type="button"
			onClick={onClick}
			className="group inline-flex h-[52px] items-stretch drop-shadow-[0_5px_5px_rgba(61,36,64,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cq-parchment"
		>
			<span
				aria-hidden
				className={cn(roll, "motion-safe:group-hover:-translate-x-1.5")}
				style={{
					backgroundImage: `url(${SCROLL_BUTTON_ART.rollLeft})`,
				}}
			/>
			<span
				className="flex items-center whitespace-nowrap bg-[length:100%_100%] px-[22px] font-grenze text-lg font-semibold text-cq-title transition-colors duration-300 group-hover:text-[#B07F22]"
				style={{
					backgroundImage: `url(${SCROLL_BUTTON_ART.parchment})`,
				}}
			>
				{children}
			</span>
			<span
				aria-hidden
				className={cn(roll, "motion-safe:group-hover:translate-x-1.5")}
				style={{
					backgroundImage: `url(${SCROLL_BUTTON_ART.rollRight})`,
				}}
			/>
		</button>
	);
}
