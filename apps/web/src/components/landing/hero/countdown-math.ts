// Tri Nguyen: Pure math for the hero countdown (hero/Countdown.tsx). No React here so it can be unit tested (countdown-math.test.ts).

export type TimeLeft = {
	days: number;
	hours: number;
	minutes: number;
	seconds: number;
};

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

// Tri Nguyen: Whole days, hours, minutes, and seconds from `now` until `target` (both in ms). null once the target has passed.
export function timeLeft(target: number, now: number): TimeLeft | null {
	const ms = target - now;
	if (ms <= 0) return null;
	return {
		days: Math.floor(ms / DAY),
		hours: Math.floor((ms % DAY) / HOUR),
		minutes: Math.floor((ms % HOUR) / MINUTE),
		seconds: Math.floor((ms % MINUTE) / SECOND),
	};
}
