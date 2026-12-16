import Image from "next/image";
import type { CSSProperties } from "react";
import Reveal from "@/components/schedule/sky/Reveal";
import { STORY_DRAGON } from "@/components/storybook/assets";
import { cn } from "@/lib/utils/client/cn";

// Tri Nguyen: One flap, wings up, level, down, level. Each frame shows for a quarter of cq-flap (0.6s), picked by its negative delay.
const FLAP = [
	STORY_DRAGON.up,
	STORY_DRAGON.mid,
	STORY_DRAGON.down,
	STORY_DRAGON.mid,
] as const;

// Tri Nguyen: Where the fly-in (cq-fly-in) starts, as an offset from the dragon's spot. cqw is 1% of the landing stage width (on /schedule, which has no stage, 1% of the viewport), so it scales with the page.
const FROM = {
	left: { "--cq-fly-x": "-30cqw", "--cq-fly-y": "10cqw" },
	right: { "--cq-fly-x": "30cqw", "--cq-fly-y": "10cqw" },
	// Tri Nguyen: Hero only: rises tiny from the castle in the middle of the hero art, over 2s. Measured from the desktop spot; on phones it reads as a fly-in from the right.
	castle: {
		"--cq-fly-x": "37cqw",
		"--cq-fly-y": "19cqw",
		"--cq-fly-s": "0.1",
		"--cq-fly-t": "2s",
	},
} as const;

type PageDragonProps = {
	// Tri Nguyen: A pose from STORY_DRAGON, or "flap" for the hero's wing loop.
	pose: keyof typeof STORY_DRAGON | "flap";
	from: keyof typeof FROM;
	// Tri Nguyen: Position, size, aspect ratio and when it shows (e.g. "hidden lg:block"), in the section's own coordinates. The art fills this box.
	className: string;
	sizes: string;
	// Tri Nguyen: Mirrors the art so the dragon faces into the page.
	flip?: boolean;
};

// Tri Nguyen: A decorative storybook dragon, used on the landing page and the schedule page (Figma page "Dragon · per-page fly-out (concept v2)"). Each section places one, absolute, inside its root element.
// The first time it scrolls into view it flies into its spot (Reveal), then stays there bobbing. One per section, each in its own pose, reads as one dragon travelling down the page.
// With reduced motion it just sits in its spot, still (wings up for the flap).
export default function PageDragon({
	pose,
	from,
	className,
	sizes,
	flip,
}: PageDragonProps) {
	const art = pose === "flap" ? FLAP : [STORY_DRAGON[pose]];
	return (
		<div
			aria-hidden
			className={cn("pointer-events-none absolute z-30", className)}
		>
			<Reveal
				animation="motion-safe:animate-cq-fly-in"
				className="h-full w-full"
				style={FROM[from] as CSSProperties}
			>
				<div className="relative h-full w-full motion-safe:animate-cq-float">
					{art.map((src, i) => (
						<Image
							key={i}
							src={src}
							alt=""
							fill
							sizes={sizes}
							className={cn(
								"object-contain",
								flip && "-scale-x-100",
								pose === "flap" &&
									cn(
										"motion-safe:animate-cq-flap",
										i > 0 && "opacity-0",
									),
							)}
							style={
								pose === "flap"
									? {
											animationDelay: `${i === 0 ? 0 : (i - 4) * 150}ms`,
										}
									: undefined
							}
						/>
					))}
				</div>
			</Reveal>
		</div>
	);
}
