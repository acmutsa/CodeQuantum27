// Tri Nguyen: Desktop layout of Chapter III, measured from Figma "Journey · Schedule Teaser" (182:365).
// The desktop stage is 1440 x 810 design pixels. Every value is a percent of the stage (or of the cloud) so the whole scene scales with the screen.

// Tri Nguyen: The road is 760 tall inside the 810 stage, starting at the top edge under the chapter title.
export const ROAD = {
	width: 1440,
	height: 760,
	path: "M720 0C720 70 640 90 600 150C560 210 620 300 760 330C900 360 880 470 840 520C800 570 600 600 600 660C600 720 700 740 720 760",
} as const;

export type StopPlacement = {
	// Tri Nguyen: Top left corner of the cloud, as a percent of the stage.
	left: string;
	top: string;
	// Tri Nguyen: Horizontal center of the numeral marker, as a percent of the cloud width. It sits on the road at the cloud's inner edge.
	markerX: string;
};

// Tri Nguyen: Clouds alternate sides: left, right, left. Figma boxes are 470 x 232 at (110, 34), (900, 406), (110, 542).
export const STOP_PLACEMENTS: StopPlacement[] = [
	{ left: "7.64%", top: "4.2%", markerX: "104.3%" },
	{ left: "62.5%", top: "50.12%", markerX: "-12.8%" },
	{ left: "7.64%", top: "66.91%", markerX: "104.3%" },
];
