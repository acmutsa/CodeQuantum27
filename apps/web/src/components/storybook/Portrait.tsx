import Image from "next/image";
import { cn } from "@/lib/utils/client/cn";
import { GLASS_COLORS, type Glass } from "./order";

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
// The window is an SVG traced from Figma (WindowFrame below), the pane is CSS. While `photo` is null a soft silhouette placeholder is drawn instead.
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
	// Tri Nguyen: One Figma unit of the 260px wide window, in rendered px.
	const unit = size / WINDOW.width;
	// Tri Nguyen: Pane: 8% colored glass ring and 14% to the photo. Window: the photo sits in Figma's photo slot.
	const ring = Math.max(4, Math.round(size * 0.08));
	const photoBox = isWindow
		? {
				left: WINDOW.photo.x * unit,
				top: WINDOW.photo.y * unit,
				width: WINDOW.photo.width * unit,
				height: WINDOW.photo.height * unit,
				borderRadius: `${(WINDOW.photo.width / 2) * unit}px ${(WINDOW.photo.width / 2) * unit}px 4px 4px`,
				borderWidth: Math.max(1.5, 2.5 * unit),
			}
		: {
				inset: Math.max(7, Math.round(size * 0.14)),
				borderRadius: "9999px",
			};

	return (
		<div
			className={cn("relative shrink-0", className)}
			style={{ width: size, height }}
		>
			{isWindow ? (
				<WindowFrame glass={GLASS_COLORS[glass]} unit={unit} />
			) : (
				<>
					{/* Tri Nguyen: Stone ring, then the colored glass, then the photo. */}
					<div
						aria-hidden
						className="absolute inset-0 rounded-full border-[3px] border-[#5A3A22] bg-[#E3C99E]"
					/>
					<div
						aria-hidden
						className="absolute rounded-full border-[2.5px] border-[#5A3A22]"
						style={{
							inset: ring,
							backgroundColor: GLASS_COLORS[glass],
						}}
					/>
				</>
			)}
			<div
				className={cn(
					"absolute overflow-hidden border-[#5A3A22] bg-[#FBF1DC]",
					!isWindow && "border-[2.5px]",
				)}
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
		</div>
	);
}

// Tri Nguyen: Figma "Window · <name>" (organizers 202:589), in its own 260 x 390 units. Every other window size in Figma is this one scaled.
const WINDOW = {
	width: 260,
	photo: { x: 41, y: 41, width: 178, height: 308 },
	// Tri Nguyen: Lead lines that split the glass ring into blocks like the stones of an arch: five around the top, two pairs down the sides.
	leads: [
		[46.4, 99.6, 24.8, 91.7],
		[79, 57.1, 65.8, 38.3],
		[130, 41, 130, 18],
		[181, 57.1, 194.2, 38.3],
		[213.6, 99.6, 235.2, 91.7],
		[18, 195, 41, 195],
		[219, 195, 242, 195],
		[18, 292.5, 41, 292.5],
		[219, 292.5, 242, 292.5],
	],
} as const;

// Tri Nguyen: Arch with a round top and 4px bottom corners (Figma rectangles with radii w/2, w/2, 4, 4).
const arch = (x: number, y: number, w: number, h: number) =>
	`M${x} ${y + w / 2}A${w / 2} ${w / 2} 0 0 1 ${x + w} ${y + w / 2}V${y + h - 4}Q${x + w} ${y + h} ${x + w - 4} ${y + h}H${x + 4}Q${x} ${y + h} ${x} ${y + h - 4}Z`;

// Tri Nguyen: Stone arch, colored glass, lead lines, sill, and the gold diamond keystone. The viewBox reaches past the stone (10 units each side for the sill, 26 above for the gem), so the SVG is placed out by the same amount.
function WindowFrame({ glass, unit }: { glass: string; unit: number }) {
	return (
		<svg
			aria-hidden
			viewBox="-10 -26 280 428"
			className="absolute overflow-visible"
			style={{
				left: -10 * unit,
				top: -26 * unit,
				width: 280 * unit,
				height: 428 * unit,
			}}
		>
			<g stroke="#5A3A22" strokeLinejoin="round">
				<path
					d={arch(1.5, 1.5, 257, 387)}
					fill="#E3C99E"
					strokeWidth={3}
				/>
				<path
					d={arch(19.25, 19.25, 221.5, 351.5)}
					fill={glass}
					strokeWidth={2.5}
				/>
				{WINDOW.leads.map(([x1, y1, x2, y2]) => (
					<line
						key={`${x1}-${y1}`}
						x1={x1}
						y1={y1}
						x2={x2}
						y2={y2}
						strokeWidth={2.5}
						strokeLinecap="round"
					/>
				))}
				<rect
					x={-8.75}
					y={387.25}
					width={277.5}
					height={13.5}
					rx={3}
					fill="#CCAD80"
					strokeWidth={2.5}
				/>
				<path
					d="M130 -26L149.5 0L130 26L110.5 0Z"
					fill="#D7A33D"
					strokeWidth={2.5}
				/>
			</g>
		</svg>
	);
}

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
