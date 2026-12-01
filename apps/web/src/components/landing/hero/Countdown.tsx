"use client";

import { useEffect, useState } from "react";
import { HERO_COPY } from "../content";
import { type TimeLeft, timeLeft } from "./countdown-math";

const TARGET = Date.parse(HERO_COPY.countdown.startsAt);
const UNITS = ["days", "hours", "minutes", "seconds"] as const;

// Tri Nguyen: Live countdown under the hero title, to HERO_COPY.countdown.startsAt. Ticks once a second.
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
			<p className="font-gotisch text-3xl font-bold text-cq-title lg:text-5xl">
				{started}
			</p>
		);
	}

	return (
		<div>
			<p className="sr-only">{label}</p>
			<ol
				aria-hidden
				className="flex items-start gap-3 font-grenze lg:gap-6"
			>
				{UNITS.map((unit, i) => (
					<li key={unit} className="flex items-start gap-3 lg:gap-6">
						{i > 0 && (
							<span className="mt-2 text-sm text-cq-gold lg:mt-4 lg:text-lg">
								✦
							</span>
						)}
						<span className="flex w-14 flex-col items-center lg:w-24">
							<span className="text-4xl font-bold tabular-nums leading-none text-cq-title lg:text-[64px]">
								{left
									? String(left[unit]).padStart(2, "0")
									: "--"}
							</span>
							<span className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B07F22] lg:mt-2 lg:text-sm">
								{unit}
							</span>
						</span>
					</li>
				))}
			</ol>
		</div>
	);
}
