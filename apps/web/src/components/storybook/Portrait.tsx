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
// Built from CSS so one component covers every size. While `photo` is null a soft silhouette placeholder is drawn instead.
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
	// Tri Nguyen: Figma window: 14px colored glass ring and 18px more to the photo on a 196px frame. Scaled for every size.
	const ring = Math.max(4, Math.round(size * (isWindow ? 0.071 : 0.08)));
	const inset = Math.max(7, Math.round(size * (isWindow ? 0.163 : 0.14)));
	const radius = isWindow ? `${size / 2}px ${size / 2}px 4px 4px` : "9999px";

	return (
		<div
			className={cn("relative shrink-0", className)}
			style={{ width: size, height }}
		>
			{/* Tri Nguyen: Stone frame, then the colored glass, then the photo. */}
			<div
				aria-hidden
				className="absolute inset-0 border-[3px] border-[#5A3A22] bg-[#E3C99E]"
				style={{ borderRadius: radius }}
			/>
			<div
				aria-hidden
				className="absolute border-[2.5px] border-[#5A3A22]"
				style={{
					inset: ring,
					borderRadius: radius,
					backgroundColor: GLASS_COLORS[glass],
				}}
			/>
			<div
				className="absolute overflow-hidden border-[2.5px] border-[#5A3A22] bg-[#FBF1DC]"
				style={{ inset, borderRadius: radius }}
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
			{isWindow && (
				<>
					{/* Tri Nguyen: Window sill and the gold keystone gem on top, like Figma. */}
					<div
						aria-hidden
						className="absolute -inset-x-[4%] bottom-[-2%] h-[4.5%] rounded border-[2.5px] border-[#5A3A22] bg-[#CCAD80]"
					/>
					<div
						aria-hidden
						className="absolute left-1/2 top-0 size-[11%] -translate-x-1/2 -translate-y-1/2 rotate-45 border-2 border-[#5A3A22] bg-cq-gold"
					/>
				</>
			)}
		</div>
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
