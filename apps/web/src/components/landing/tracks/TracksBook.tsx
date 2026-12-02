"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { TRACKS } from "../content";
import { type TurnDirection, turnDirection, wrapIndex } from "./book-pages";
import DesktopBook from "./DesktopBook";
import MobileBook from "./MobileBook";
import { prefersReducedMotion } from "./useBookControls";

// Tri Nguyen: A page turn in progress. key restarts the flip if the reader turns again before the last one lands.
export type Turn = {
	key: number;
	from: number;
	to: number;
	dir: TurnDirection;
};

// Tri Nguyen: Holds the open page for both layouts (desktop book from lg up, phone page card below lg), so resizing keeps the same track.
export default function TracksBook() {
	const idPrefix = useId().replace(/:/g, "");
	const [index, setIndex] = useState(0);
	const [turn, setTurn] = useState<Turn | null>(null);
	const [opened, setOpened] = useState(false);
	const rootRef = useRef<HTMLDivElement>(null);
	const turnCount = useRef(0);

	// Tri Nguyen: Open the book the first time a good part of it is on screen, then stop watching.
	useEffect(() => {
		const element = rootRef.current;
		if (!element) return;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setOpened(true);
					observer.disconnect();
				}
			},
			{ threshold: 0.35 },
		);
		observer.observe(element);
		return () => observer.disconnect();
	}, []);

	// Tri Nguyen: Go to any page. dir is given by the arrows (so VI to I still flips forward), and worked out for ribbon jumps.
	const turnTo = (target: number, dir?: TurnDirection) => {
		const to = wrapIndex(target, TRACKS.length);
		if (to === index) return;
		turnCount.current += 1;
		setTurn(
			prefersReducedMotion()
				? null
				: {
						key: turnCount.current,
						from: index,
						to,
						dir: dir ?? turnDirection(index, to),
					},
		);
		setIndex(to);
	};

	const endTurn = useCallback(() => setTurn(null), []);

	return (
		<div ref={rootRef}>
			<DesktopBook
				idPrefix={`${idPrefix}-book`}
				index={index}
				turn={turn}
				opened={opened}
				turnTo={turnTo}
				onTurnDone={endTurn}
			/>
			<MobileBook
				idPrefix={`${idPrefix}-page`}
				index={index}
				turn={turn}
				turnTo={turnTo}
			/>
		</div>
	);
}
