// Tri Nguyen: Desktop layout of Chapter III, from Figma "Journey · Schedule Teaser" (182:365) squeezed so the chapter fits one screen.
// Figma's stage is 1440 x 810. Ours is 1440 x 540: the clouds keep their size and sides but sit closer together, and the road bends between them the same way.
// Every value is a percent of the stage (or of the cloud) so the whole scene scales with the stage.

// Tri Nguyen: The road is 520 tall inside the 540 stage, starting at the top edge under the chapter title. It passes through the three numeral markers.
export const ROAD = {
	width: 1440,
	height: 520,
	path: "M720 0C720 64 640 82 600 136C560 160 620 197 760 209C900 221 880 266 840 286C800 332 600 360 600 416C600 478 700 499 720 520",
	// Tri Nguyen: Centers of the three numeral markers on the road (points of the path above), so sparkles can keep clear of them.
	markers: [
		{ x: 600, y: 136 },
		{ x: 840, y: 286 },
		{ x: 600, y: 416 },
	],
} as const;

export type StopPlacement = {
	// Tri Nguyen: Top left corner of the cloud, as a percent of the stage.
	left: string;
	top: string;
	// Tri Nguyen: Horizontal center of the numeral marker, as a percent of the cloud width. It sits on the road at the cloud's inner edge.
	markerX: string;
};

// Tri Nguyen: Clouds alternate sides: left, right, left. Boxes are 470 x 232 at (110, 20), (900, 170), (110, 300) on the 1440 x 540 stage.
export const STOP_PLACEMENTS: StopPlacement[] = [
	{ left: "7.64%", top: "3.7%", markerX: "104.3%" },
	{ left: "62.5%", top: "31.48%", markerX: "-12.8%" },
	{ left: "7.64%", top: "55.56%", markerX: "104.3%" },
];
