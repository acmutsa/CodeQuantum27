import Image from "next/image";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils/client/cn";
import { PORTRAIT_ART } from "./assets";
import type { Glass } from "./order";

type PortraitProps = {
	name: string;
	photo: string | null;
	glass: Glass;
	shape: "window" | "pane";
	// Tri Nguyen: Rendered width in px. The window keeps the 150 x 223 Figma shape, the pane is a circle.
	size: number;
	// Tri Nguyen: Load the photo early (only for portraits visible on first paint).
	priority?: boolean;
	className?: string;
};

// Tri Nguyen: Stained glass frame around an organizer photo (Figma Dusk v2 "window" for leads, round "pane" for the wheel and members).
// The frame is storybook art (PORTRAIT_ART in assets.ts) drawn over the photo, so only its empty middle shows the photo. While `photo` is null a soft silhouette placeholder is drawn instead.
export default function Portrait({
	name,
	photo,
	glass,
	shape,
	size,
	priority,
	className,
}: PortraitProps) {
	const isWindow = shape === "window";
	const art = PORTRAIT_ART[shape];
	const height = isWindow
		? Math.round((size * art.height) / art.width)
		: size;
	const [openLeft, openTop, openWidth, openHeight] = art.open.map(
		(percent) => percent / 100,
	);
	let photoBox: CSSProperties;
	let artBox: { left: number; top: number; width: number; height: number };
	if (isWindow) {
		// Tri Nguyen: The art fills the box and the photo sits in its opening (open, as % of the box), under the frame.
		artBox = { left: 0, top: 0, width: size, height };
		photoBox = {
			left: size * openLeft,
			top: height * openTop,
			width: size * openWidth,
			height: height * openHeight,
			borderRadius: `${size * openWidth / 2}px ${size * openWidth / 2}px 4px 4px`,
		};
	} else {
		// Tri Nguyen: The pane art fills the box height (the gem on top makes it a little taller than wide) and the round photo fills its opening, a little bigger so it tucks under the rim.
		const width = (size * art.width) / art.height;
		artBox = { left: (size - width) / 2, top: 0, width, height: size };
		const diameter = width * openWidth * PANE_PHOTO_BLEED;
		photoBox = {
			left:
				artBox.left + width * (openLeft + openWidth / 2) - diameter / 2,
			top: size * (openTop + openHeight / 2) - diameter / 2,
			width: diameter,
			height: diameter,
			borderRadius: "9999px",
		};
	}

	return (
		<div
			className={cn("relative shrink-0", className)}
			style={{ width: size, height }}
		>
			<div
				className="absolute overflow-hidden bg-cq-dusk-7"
				style={photoBox}
			>
				{photo ? (
					<Image
						src={photo}
						alt={`Portrait of ${name}`}
						fill
						priority={priority}
						sizes={`${size}px`}
						className="object-cover"
					/>
				) : (
					<PlaceholderSilhouette name={name} />
				)}
			</div>
			<Image
				src={art.src[glass]}
				alt=""
				width={art.width}
				height={art.height}
				priority={priority}
				sizes={`${Math.ceil(artBox.width)}px`}
				className="pointer-events-none absolute max-w-none select-none"
				style={artBox}
			/>
		</div>
	);
}

// Tri Nguyen: How much bigger than the pane's opening the round photo is drawn, so no gap shows at the rim.
const PANE_PHOTO_BLEED = 1.03;

// Tri Nguyen: Head and shoulders outline shown until a real photo is added in order.ts.
function PlaceholderSilhouette({ name }: { name: string }) {
	return (
		<svg
			role="img"
			aria-label={`Photo of ${name} coming soon`}
			viewBox="0 0 100 120"
			preserveAspectRatio="xMidYMax slice"
			className="absolute inset-0 size-full text-cq-cream/25"
		>
			<circle cx="50" cy="46" r="20" fill="currentColor" />
			<path
				d="M12 120c2-26 18-40 38-40s36 14 38 40z"
				fill="currentColor"
			/>
		</svg>
	);
}
