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
	// Tri Nguyen: Rendered width in px. The window keeps Figma's 196 x 312 shape, the pane is a circle.
	size: number;
	// Tri Nguyen: Load the photo early (only for portraits visible on first paint).
	priority?: boolean;
	className?: string;
};

// Tri Nguyen: Stained glass frame around an organizer photo (Figma "Window" for leads, round "pane" for the wheel and members).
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
	const height = isWindow ? Math.round((size * 312) / 196) : size;
	const art = PORTRAIT_ART[shape];
	const [openLeft, openTop, openWidth, openHeight] = art.open.map(
		(percent) => percent / 100,
	);
	let photoBox: CSSProperties;
	let artBox: { left: number; top: number; width: number; height: number };
	if (isWindow) {
		// Tri Nguyen: The photo keeps Figma's photo slot (in 260 unit window space) and the art is sized so its opening matches the slot's width and top. The sill covers the slot's bottom edge.
		const unit = size / WINDOW_UNITS;
		const slot = {
			left: WINDOW_SLOT.x * unit,
			top: WINDOW_SLOT.y * unit,
			width: WINDOW_SLOT.width * unit,
			height: WINDOW_SLOT.height * unit,
		};
		const width = slot.width / openWidth;
		const artHeight = (width * art.height) / art.width;
		artBox = {
			left: slot.left - width * openLeft,
			top: slot.top - artHeight * openTop,
			width,
			height: artHeight,
		};
		photoBox = {
			...slot,
			borderRadius: `${slot.width / 2}px ${slot.width / 2}px 4px 4px`,
			borderWidth: Math.max(1.5, 2.5 * unit),
		};
	} else {
		// Tri Nguyen: The pane art fills the box height (the gem on top makes it a little taller than wide) and the round photo fills its opening.
		const width = (size * art.width) / art.height;
		artBox = { left: (size - width) / 2, top: 0, width, height: size };
		const diameter = width * openWidth;
		photoBox = {
			left:
				artBox.left + width * (openLeft + openWidth / 2) - diameter / 2,
			top: size * (openTop + openHeight / 2) - diameter / 2,
			width: diameter,
			height: diameter,
			borderRadius: "9999px",
			borderWidth: 2.5,
		};
	}

	return (
		<div
			className={cn("relative shrink-0", className)}
			style={{ width: size, height }}
		>
			<div
				className="absolute overflow-hidden border-[#5A3A22] bg-[#FBF1DC]"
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

// Tri Nguyen: Figma "Window · <name>" (organizers 202:589) is 260 units wide; the photo slot inside it is below. Every other window size in Figma is this one scaled.
const WINDOW_UNITS = 260;
const WINDOW_SLOT = { x: 41, y: 41, width: 178, height: 308 } as const;

// Tri Nguyen: Head and shoulders outline shown until a real photo is added in order.ts.
function PlaceholderSilhouette({ name }: { name: string }) {
	return (
		<svg
			role="img"
			aria-label={`Photo of ${name} coming soon`}
			viewBox="0 0 100 120"
			preserveAspectRatio="xMidYMax slice"
			className="absolute inset-0 size-full text-cq-plum/25"
		>
			<circle cx="50" cy="46" r="20" fill="currentColor" />
			<path
				d="M12 120c2-26 18-40 38-40s36 14 38 40z"
				fill="currentColor"
			/>
		</svg>
	);
}
