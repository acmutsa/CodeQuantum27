// Tri Nguyen: Pure math for the Order wheel on the landing page. No React here so it can be unit tested (wheel-math.test.ts).
// The wheel has a continuous `rotation` in degrees. Member i sits at angleForIndex(i). The member whose angle matches the rotation is at the front (bottom center).

export function angleForIndex(index: number, count: number) {
	return (index * 360) / count;
}

// Tri Nguyen: Wraps any angle into [-180, 180) so "how far from the front" is always the short way around.
export function normalizeAngle(degrees: number) {
	return ((((degrees + 180) % 360) + 360) % 360) - 180;
}

// Tri Nguyen: Angle of a member relative to the front. 0 = front, positive = to the right, ±180 = straight behind.
export function relativeAngle(index: number, rotation: number, count: number) {
	return normalizeAngle(angleForIndex(index, count) - rotation);
}

// Tri Nguyen: Index of the member closest to the front for any rotation (used while dragging and to snap on release).
export function nearestIndex(rotation: number, count: number) {
	const step = 360 / count;
	return ((Math.round(rotation / step) % count) + count) % count;
}

// Tri Nguyen: Rotation that brings `index` to the front by the shortest turn from the current rotation.
export function rotationToIndex(
	rotation: number,
	index: number,
	count: number,
) {
	return rotation + relativeAngle(index, rotation, count);
}

// Tri Nguyen: Rotation snapped to the nearest member, keeping the same number of full turns so the snap animates a short distance.
export function snapRotation(rotation: number, count: number) {
	const step = 360 / count;
	return Math.round(rotation / step) * step;
}

// Tri Nguyen: Look of a pane at 0°, 30°, 60° ... 180° from the front, read off Figma (desktop front pane 160px, then 124, 98, 76).
// x is a fraction of the wheel's half spread, y a fraction of the front pane size (negative = higher), scale relative to the front pane.
// The back half (120° to 180°) is not in Figma. Those panes keep climbing toward the middle fully transparent, so they never peek out behind the side panes; they fade in as the wheel turns them past 90°.
const STOPS = [
	{ x: 0, y: 0, scaleDesktop: 1, scaleMobile: 1, opacity: 1 },
	{ x: 0.43, y: -0.21, scaleDesktop: 0.775, scaleMobile: 0.68, opacity: 0.9 },
	{ x: 0.75, y: -0.36, scaleDesktop: 0.61, scaleMobile: 0.485, opacity: 0.7 },
	{ x: 1, y: -0.46, scaleDesktop: 0.475, scaleMobile: 0.335, opacity: 0.45 },
	{ x: 0.8, y: -0.52, scaleDesktop: 0.4, scaleMobile: 0.29, opacity: 0 },
	{ x: 0.45, y: -0.55, scaleDesktop: 0.35, scaleMobile: 0.26, opacity: 0 },
	{ x: 0, y: -0.56, scaleDesktop: 0.33, scaleMobile: 0.25, opacity: 0 },
];
// Tri Nguyen: Figma's wheel has 12 members, so one stop is one member (30°).
const FIGMA_COUNT = 12;

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp = (value: number, min: number, max: number) =>
	Math.min(max, Math.max(min, value));

export type PaneLayout = {
	// Tri Nguyen: Offset of the pane center from the front pane center, in px.
	x: number;
	y: number;
	scale: number;
	opacity: number;
	zIndex: number;
};

// Tri Nguyen: Where a pane sits for a given angle from the front.
// `spread` is the px distance from center to the side panes (3 stops out), `frontSize` the front pane size in px,
// `compact` blends from the desktop sizes (0) to the tighter phone sizes (1), `count` is how many members share the wheel.
// Spacing is per member, not per degree: each neighbor sits exactly one stop further out, so a bigger team never packs panes into each other.
// Members past the last stop wait, hidden, behind the ring until the wheel turns them forward.
export function paneLayout(
	angle: number,
	spread: number,
	frontSize: number,
	compact = 0,
	count = FIGMA_COUNT,
): PaneLayout {
	const a = Math.abs(normalizeAngle(angle));
	const position = Math.min(a / (360 / count), STOPS.length - 1);
	const i = Math.min(Math.floor(position), STOPS.length - 2);
	const t = position - i;
	const from = STOPS[i];
	const to = STOPS[i + 1];
	const side = normalizeAngle(angle) < 0 ? -1 : 1;
	const scaleFrom = lerp(from.scaleDesktop, from.scaleMobile, compact);
	const scaleTo = lerp(to.scaleDesktop, to.scaleMobile, compact);

	return {
		x: side * lerp(from.x, to.x, t) * spread,
		y: lerp(from.y, to.y, t) * frontSize,
		scale: lerp(scaleFrom, scaleTo, t),
		opacity: lerp(from.opacity, to.opacity, t),
		// Tri Nguyen: Closer to the front draws on top. 0 to 18, inside the wheel's own stacking context.
		zIndex: Math.round(18 - position * 3),
	};
}

// Tri Nguyen: Wheel size from its container width. 390px phones get Figma's mobile wheel (132px front pane, side panes about 175px out),
// wide screens get the desktop wheel (160px, 430px), and everything between is blended.
export function wheelGeometry(width: number) {
	const compact = clamp((1020 - width) / (1020 - 390), 0, 1);
	const frontSize = Math.round(clamp(width * 0.34, 96, 160));
	// Tri Nguyen: Keep the 90° panes fully inside the container (Figma's phone frame bleeds them by a few px).
	const sideScale = lerp(
		STOPS[3].scaleDesktop,
		STOPS[3].scaleMobile,
		compact,
	);
	const spread = Math.round(
		Math.min(430, width / 2 - (frontSize * sideScale) / 2 - 2),
	);
	const frontCenterY = Math.round(28 + frontSize * 0.68);
	return {
		compact,
		frontSize,
		spread,
		frontCenterY,
		height: Math.round(frontCenterY + frontSize / 2 + 24),
		// Tri Nguyen: Drag distance that turns the wheel by one member.
		pxPerStep: Math.max(40, spread * 0.43),
	};
}
