"use client";

import Image from "next/image";
import { type CSSProperties, useEffect, useRef } from "react";
import { BOOK_ART } from "@/components/storybook/assets";
import { cn } from "@/lib/utils/client/cn";
import { TRACKS, TRACKS_COPY } from "../content";
import { artCrop, type TurnDirection } from "./book-pages";
import RibbonShape from "./RibbonShape";
import type { Turn } from "./TracksBook";
import {
	bookKeyDown,
	prefersReducedMotion,
	useSwipe,
	useTabKeys,
} from "./useBookControls";

// Tri Nguyen: The phone page is the right page of the open book art (same crop as Figma "Page · current", 182:544).
const PAGE_ART: CSSProperties = {
	backgroundImage: `url(${BOOK_ART.open})`,
	...artCrop({ x: 592, y: 30, w: 383, h: 445 }, { w: 1080, h: 675 }),
};

const LABEL =
	"text-[11px] font-semibold uppercase leading-[1.2] tracking-[0.16em] text-[#B07F22]";

type MobileBookProps = {
	idPrefix: string;
	index: number;
	turn: Turn | null;
	turnTo: (target: number, dir?: TurnDirection) => void;
};

// Tri Nguyen: Phone Book of Tracks (Figma 182:519). A row of ribbon tabs, one parchment page per track, and round page buttons with progress dots.
// Swipe the page sideways to turn it. The active tab scrolls into view when the page changes.
export default function MobileBook({
	idPrefix,
	index,
	turn,
	turnTo,
}: MobileBookProps) {
	const track = TRACKS[index];
	const turnBy = (dir: TurnDirection) => turnTo(index + dir, dir);
	const swipe = useSwipe(turnBy);
	const { tabs, onKeyDown } = useTabKeys(index, TRACKS.length, turnTo);
	const rowRef = useRef<HTMLDivElement>(null);
	const pageRef = useRef<HTMLDivElement>(null);
	const tabId = (i: number) => `${idPrefix}-tab-${i}`;
	const panelId = `${idPrefix}-panel`;
	const { shortLabels } = TRACKS_COPY;

	// Tri Nguyen: Scroll only the tab row (not the window) so the active ribbon sits in the middle.
	useEffect(() => {
		const row = rowRef.current;
		const tab = tabs.current[index];
		if (!row || !tab) return;
		row.scrollTo({
			left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2,
			behavior: prefersReducedMotion() ? "auto" : "smooth",
		});
	}, [index, tabs]);

	// Tri Nguyen: New page slides in from the side it came from. turn is null when reduced motion is on.
	useEffect(() => {
		if (!turn) return;
		pageRef.current?.animate(
			[
				{ opacity: 0, transform: `translateX(${turn.dir * 36}px)` },
				{ opacity: 1, transform: "none" },
			],
			{ duration: 320, easing: "ease-out" },
		);
	}, [turn]);

	return (
		<div
			role="group"
			aria-roledescription="book"
			aria-label={TRACKS_COPY.title}
			onKeyDown={(e) => bookKeyDown(e, turnBy)}
			className="relative mt-[22px] lg:hidden"
		>
			<div
				ref={rowRef}
				role="tablist"
				aria-label={TRACKS_COPY.tabsLabel}
				onKeyDown={onKeyDown}
				className="flex gap-1.5 overflow-x-auto px-5 py-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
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
							className={cn(
								"relative flex h-10 shrink-0 items-center gap-[7px] pl-2 pr-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-gold",
								active &&
									"drop-shadow-[0_0_6px_rgba(215,163,61,0.8)]",
							)}
						>
							<RibbonShape shades={t.ribbon} />
							<span
								className={cn(
									"relative size-[30px] shrink-0 overflow-hidden rounded-full border-[1.5px]",
									active
										? "border-[#FAEDCC]"
										: "border-cq-gold",
								)}
							>
								<Image
									src={t.icon}
									alt=""
									fill
									sizes="30px"
									className="object-contain"
								/>
							</span>
							<span
								className={cn(
									"relative whitespace-nowrap text-[15px] leading-none text-[#FAEDCC] [text-shadow:0_1px_1px_rgba(38,18,26,0.45)]",
									active ? "font-bold" : "font-semibold",
								)}
							>
								{t.tab}
							</span>
						</button>
					);
				})}
			</div>

			<div className="relative mx-auto mt-[22px] w-[min(340px,calc(100%-50px))]">
				{/* Tri Nguyen: Two loose pages peeking out behind the current one. */}
				<div
					aria-hidden
					className="absolute inset-0 translate-x-5 translate-y-1.5 -rotate-[2.5deg] opacity-80"
					style={PAGE_ART}
				/>
				<div
					aria-hidden
					className="absolute inset-0 -translate-x-1 translate-y-3 rotate-2 opacity-90"
					style={PAGE_ART}
				/>
				<div
					className="relative shadow-[0_10px_22px_rgba(61,36,64,0.18)]"
					style={PAGE_ART}
				>
					{/* Tri Nguyen: Plum ribbon bookmark tucked over the top edge. */}
					<span
						aria-hidden
						className="absolute -top-2.5 right-[13px] z-10 h-[58px] w-5 rounded-b-[3px] border-2 border-[#5A3A22] bg-cq-plum"
					/>
					<div
						ref={pageRef}
						role="tabpanel"
						id={panelId}
						aria-labelledby={tabId(index)}
						className="flex min-h-[461px] touch-pan-y flex-col items-center px-[38px] pb-[30px] pt-[34px] text-center"
						{...swipe}
					>
						<div className="relative size-[66px]">
							<Image
								src={track.icon}
								alt=""
								fill
								sizes="66px"
								className="object-contain"
							/>
						</div>
						<p
							className={cn(
								LABEL,
								"mt-2 text-xs tracking-[0.22em]",
							)}
						>
							{TRACKS_COPY.track} {track.numeral}
						</p>
						<h3 className="mt-1 font-gotisch text-[32px] font-bold leading-[1.2] text-cq-title">
							{track.title}
						</h3>
						<p className="text-[17px] italic leading-[1.2] text-cq-plum">
							{track.subtitle}
						</p>
						<p className="mt-2 text-[15px] leading-[1.28] text-cq-ink">
							{track.blurb}
						</p>
						<hr className="mt-3 h-[1.5px] w-[85%] border-0 bg-[#D1A866]" />
						<div className="mt-2.5 w-full text-left text-sm leading-[1.32] text-cq-ink">
							<p className={LABEL}>{TRACKS_COPY.labels.build}</p>
							<ul className="mt-1">
								{track.build.map((idea) => (
									<li
										key={idea}
										className="before:content-['•_']"
									>
										{idea}
									</li>
								))}
							</ul>
							<dl className="mt-2 grid grid-cols-[78px_1fr] items-baseline gap-y-1">
								<dt className={LABEL}>{shortLabels.reward}</dt>
								<dd>{track.reward}</dd>
								<dt className={LABEL}>
									{shortLabels.mentorHall}
								</dt>
								<dd>{track.mentorHall}</dd>
								<dt className={LABEL}>
									{shortLabels.workshop}
								</dt>
								<dd>{track.workshop}</dd>
							</dl>
						</div>
						<p className="mt-auto pt-4 text-[13px] italic text-[#B07F22]">
							—{" "}
							{TRACKS_COPY.pageOf(
								index + 1,
								TRACKS.length,
							).toLowerCase()}{" "}
							—
						</p>
					</div>
				</div>
			</div>

			<div className="mx-auto mt-[30px] flex w-[min(310px,calc(100%-40px))] items-center justify-between">
				<TurnButton
					label={TRACKS_COPY.previous}
					onClick={() => turnBy(-1)}
				>
					‹
				</TurnButton>
				<div className="flex flex-col items-center">
					<div aria-hidden className="flex gap-1.5">
						{TRACKS.map((t, i) => (
							<span
								key={t.tab}
								className={cn(
									"h-1.5 rounded-[3px] duration-300 motion-safe:transition-all",
									i === index
										? "w-[30px] bg-cq-plum"
										: "w-[18px] bg-[#DBC294]",
								)}
							/>
						))}
					</div>
					<p className="mt-2 text-sm italic text-cq-ink">
						{TRACKS_COPY.swipeHint}
					</p>
				</div>
				<TurnButton label={TRACKS_COPY.next} onClick={() => turnBy(1)}>
					›
				</TurnButton>
			</div>
			<p aria-live="polite" className="sr-only">
				{TRACKS_COPY.pageOf(index + 1, TRACKS.length)}: {track.title}
			</p>
		</div>
	);
}

function TurnButton({
	label,
	onClick,
	children,
}: {
	label: string;
	onClick: () => void;
	children: string;
}) {
	return (
		<button
			type="button"
			aria-label={label}
			onClick={onClick}
			className="flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-[#5A3A22] bg-[#FBF3E0] pb-1 text-[30px] font-semibold leading-none text-cq-title transition-colors hover:text-[#B07F22] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-gold"
		>
			<span aria-hidden>{children}</span>
		</button>
	);
}
