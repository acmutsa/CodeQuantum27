import Image from "next/image";
import { SCROLL_ART } from "@/components/storybook/assets";
import type { HackerClass } from "./classes";

// Tri Nguyen: Decorative art behind the pass (Figma "Signed in · Dusk v2"), pinned to the bottom of the page: the same dusk meadow the landing uses. Phones show it wider than the screen and centered, desktop full width.
export default function PassBackdrop({
	dragon,
}: {
	dragon: HackerClass["dragon"];
}) {
	return (
		<div
			aria-hidden
			className="pointer-events-none absolute inset-0 overflow-hidden"
		>
			<Image
				src={SCROLL_ART.meadow}
				alt=""
				width={1584}
				height={488}
				className="absolute bottom-0 left-1/2 h-[300px] w-[975px] max-w-none -translate-x-1/2 lg:h-auto lg:w-full"
			/>
			{/* Tri Nguyen: Class dragon floats on the right. Motion stops for people who ask for reduced motion. */}
			<Image
				src={dragon.src}
				alt=""
				width={dragon.width}
				height={dragon.height}
				unoptimized
				className="absolute right-6 top-[46%] hidden opacity-75 motion-safe:animate-cq-bob lg:block"
			/>
		</div>
	);
}
