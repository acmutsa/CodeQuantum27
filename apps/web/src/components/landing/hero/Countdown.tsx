"use client";

import { useEffect, useState } from "react";
import { HERO_COPY } from "../content";
import { type TimeLeft, timeLeft } from "./countdown-math";

const TARGET = Date.parse(HERO_COPY.countdown.startsAt);
const UNITS = ["days", "hours", "minutes", "seconds"] as const;

// Tri Nguyen: Live countdown under the hero title (Figma Dusk v2 Countdown 481:100, four dusk cards with gold borders and cream numbers; the numbers use Grenze because Libre Bodoni is not loaded), to HERO_COPY.countdown.startsAt. Ticks once a second.
// The server and the first client render show "--" (the time differs between them), then the real numbers fill in after hydration.
// Screen readers get one static line with the date instead of a number that changes every second.
export default function Countdown() {
	const [left, setLeft] = useState<TimeLeft | null | undefined>(undefined);

	useEffect(() => {
		const tick = () => setLeft(timeLeft(TARGET, Date.now()));
		tick();
		const id = setInterval(tick, 1000);
		return () => clearInterval(id);
	}, []);

	const { label, started } = HERO_COPY.countdown;

	if (left === null) {
		return (
			<p className="font-gotisch text-3xl font-bold text-cq-cream lg:text-5xl">
				{started}
			</p>
		);
	}

	return (
		<div>
			<p className="sr-only">{label}</p>
			<ol
				aria-hidden
				className="flex items-start justify-center gap-[3.5%] font-grenze lg:gap-[26px]"
			>
				{UNITS.map((unit) => (
					<li
						key={unit}
						className="flex h-[59px] w-[69px] flex-col items-center rounded-[10px] border-[1.5px] border-cq-rolegold/90 bg-cq-dusk-7/80 lg:h-24 lg:w-28 lg:rounded-[14px]"
					>
						<span className="mt-[5px] text-[28px] leading-[34px] tabular-nums text-cq-cream lg:mt-[6px] lg:text-[44px] lg:leading-[normal]">
							{left ? String(left[unit]).padStart(2, "0") : "--"}
						</span>
						<span className="mt-[1px] text-[10px] font-medium uppercase text-cq-rolegold lg:mt-[2px] lg:text-sm">
							{unit}
						</span>
					</li>
				))}
			</ol>
		</div>
	);
}
