import Image from "next/image";
import { SKY_DECORATIONS } from "./assets";

// Tri Nguyen: Faint drifting clouds behind the event clouds (Figma "deco cloud" 526:22 to 526:25). Decorative, so hidden from screen readers, and desktop only like Figma.
// left and width are shares of the 1440 frame so they scale with the box; top stays in pixels from the section top, like the cards.
export default function SkyDecorations() {
	return (
		<div
			aria-hidden
			className="pointer-events-none absolute inset-0 hidden lg:block"
		>
			{SKY_DECORATIONS.map((cloud) => (
				<div
					key={`${cloud.left}-${cloud.top}`}
					className="absolute motion-safe:animate-cq-drift"
					style={{
						left: `${(cloud.left / 1440) * 100}%`,
						width: `${(cloud.width / 1440) * 100}%`,
						top: cloud.top,
						aspectRatio: "2.19", // Tri Nguyen: The Figma deco cloud boxes (220 x 100); object-contain fits the art inside.
						opacity: cloud.opacity,
					}}
				>
					<Image
						src={cloud.src}
						alt=""
						fill
						sizes="16vw"
						className="object-contain"
					/>
				</div>
			))}
		</div>
	);
}
