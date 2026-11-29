// Tri Nguyen: Math for the gold sparkles beside the magic roads. Kept apart from the React parts so it can be unit tested in plain Node.

// Tri Nguyen: Figma "Sparkle" (organizers Branches frame) is a STAR node with 4 points and an inner radius ratio of 0.32.
export const SPARKLE_POINTS = 4;
export const SPARKLE_INNER_RATIO = 0.32;

// Tri Nguyen: The Figma sparkle sizes in px.
export const SPARKLE_SIZES = [10, 12, 14, 16] as const;

// Tri Nguyen: The 8 corners of the star inside a 2r box, starting at the top point (r, 0) and going clockwise. Odd corners are the inner ones at 0.32r from the center.
export function sparklePoints(r: number): [number, number][] {
	const corners: [number, number][] = [];
	for (let i = 0; i < SPARKLE_POINTS * 2; i++) {
		const radius = i % 2 === 0 ? r : r * SPARKLE_INNER_RATIO;
		const angle = (i * Math.PI) / SPARKLE_POINTS - Math.PI / 2;
		corners.push([
			round(r + radius * Math.cos(angle)),
			round(r + radius * Math.sin(angle)),
		]);
	}
	return corners;
}

// Tri Nguyen: The same corners as an SVG points attribute.
export function sparklePointsAttr(r: number): string {
	return sparklePoints(r)
		.map(([x, y]) => `${x},${y}`)
		.join(" ");
}

function round(value: number) {
	return Math.round(value * 1000) / 1000;
}

// Tri Nguyen: Seeded stand in for Math.random (0 to 1), so the sparkles land in the same spots on every render.
export function seeded(index: number, salt = 0): number {
	const value = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
	return value - Math.floor(value);
}

export type SparklePlacement = {
	x: number;
	y: number;
	size: number;
	// Tri Nguyen: Share of the road (0 to 1) where this sparkle sits, so it can appear once the draw-in reaches it.
	at: number;
};

export type PlaceOptions = {
	// Tri Nguyen: Average road length between sparkles (Figma: about one every 150 to 250px).
	spacing?: number;
	// Tri Nguyen: Distance from the road center to the sparkle center, before the random push outwards.
	offset?: number;
	max?: number;
	// Tri Nguyen: Points to keep clear (for example event markers), with a radius.
	avoid?: { x: number; y: number }[];
	avoidRadius?: number;
};

// Tri Nguyen: Spreads sparkles along a road of the given length, alternating sides along the normal, with seeded jitter in spacing, size, and distance.
export function placeSparkles(
	length: number,
	pointAt: (distance: number) => { x: number; y: number },
	{
		spacing = 200,
		offset = 26,
		max = 30,
		avoid = [],
		avoidRadius = 48,
	}: PlaceOptions = {},
): SparklePlacement[] {
	if (length <= 0) return [];
	const count = Math.min(max, Math.max(1, Math.round(length / spacing)));
	const step = length / count;
	const placements: SparklePlacement[] = [];

	for (let i = 0; i < count; i++) {
		const distance = (i + 0.5 + (seeded(i, 1) - 0.5) * 0.5) * step;
		const here = pointAt(distance);
		const ahead = pointAt(Math.min(length, distance + 1));
		const behind = pointAt(Math.max(0, distance - 1));
		const dx = ahead.x - behind.x;
		const dy = ahead.y - behind.y;
		const norm = Math.hypot(dx, dy) || 1;
		const side = i % 2 === 0 ? 1 : -1;
		// Tri Nguyen: About one in four sparkles drifts a bit further out.
		const push = seeded(i, 2) > 0.75 ? 1.7 : 1 + seeded(i, 3) * 0.35;
		const out = offset * push * side;
		const x = here.x + (-dy / norm) * out;
		const y = here.y + (dx / norm) * out;

		if (avoid.some((p) => Math.hypot(p.x - x, p.y - y) < avoidRadius)) {
			continue;
		}
		placements.push({
			x,
			y,
			size: SPARKLE_SIZES[
				Math.floor(seeded(i, 4) * SPARKLE_SIZES.length)
			],
			at: distance / length,
		});
	}
	return placements;
}

export type SkyStar = {
	// Tri Nguyen: Center as a percent of the layer box (0 to 100).
	x: number;
	y: number;
	size: number;
	// Tri Nguyen: Negative twinkle delay in seconds, so the stars are already out of step on load.
	delay: number;
};

// Tri Nguyen: R2 low discrepancy steps. Any first few stars of the list are already spread over the whole box, so phones can show just the first ones.
const R2_X = 0.7548776662;
const R2_Y = 0.569840291;

// Tri Nguyen: Seeded stars for a night sky layer, sizes from min to max (skewed small). clear keeps that share of the width empty in the middle, for titles.
export function placeSkyStars(
	count: number,
	seed: number,
	{ min = 11, max = 34, clear = 0 } = {},
): SkyStar[] {
	return Array.from({ length: count }, (_, i) => {
		const u = (seeded(seed, 5) + i * R2_X) % 1;
		const v = (seeded(seed, 6) + i * R2_Y) % 1;
		const x = u * (1 - clear);
		return {
			x: round((x < (1 - clear) / 2 ? x : x + clear) * 100),
			y: round(v * 100),
			size: Math.round(min + seeded(i, seed + 7) ** 2 * (max - min)),
			delay: -round(seeded(i, seed + 8) * 2.4),
		};
	});
}
