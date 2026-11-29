import Image from "next/image";
import { cn } from "@/lib/utils/client/cn";
import { NIGHT_ART, SCENERY_ART, SHARED_ART } from "./assets";

// Tri Nguyen: The gold bank fades out at its bottom edge into the next section.
const FADE_OUT = {
	maskImage: "linear-gradient(to bottom, black 70%, transparent)",
	WebkitMaskImage: "linear-gradient(to bottom, black 70%, transparent)",
};

// Tri Nguyen: shade lays a lighter copy of the night clouds over the dark ones and lets it show through toward the bottom, so the band runs from the dark valley above to the parchment below.
// A mask and a CSS filter rather than Tailwind gradient utilities, which some browser extensions blank (see README).
const SHADE = {
	filter: "brightness(3.4) saturate(0.45)",
	maskImage: "linear-gradient(to bottom, transparent 25%, black 90%)",
	WebkitMaskImage: "linear-gradient(to bottom, transparent 25%, black 90%)",
};

type CloudBankProps = {
	withTrees?: boolean;
	night?: boolean;
	shade?: boolean;
	className?: string;
};

// Tri Nguyen: Gold cloud bank (Figma "Cloud Divider") that sits along the bottom edge of a section, so one chapter melts into the next instead of meeting at a hard line.
// Place it inside a `relative` section as the last child. It is decorative only, so screen readers skip it.
// Phones: it hangs 38% below the section into the next one. Desktop: each section is its own screen, so the bank stays inside it as its bottom edge,
// and mirrored copies of the art reach past the stage sides so a stage that a short window has shrunk shows no hard edge.
// Tri Nguyen: night draws the dark band of round clouds (NIGHT_ART.cloudBank) with no fade and no z-index, so it hides the art seam it sits on but stays under the text that comes after it. Place it with className.
// shade (night only) lightens the clouds from top to bottom, for a band that leads from the night art into parchment.
// It is 13cqw tall with copies 104cqw wide (the art's 8:1 ratio). The art is solid only between 45% and 67% of its height, so put each seam at about 56% (e.g. -translate-y-[56%]); the edge can go as high as 47%.
export default function CloudBank({
	withTrees,
	night,
	shade,
	className,
}: CloudBankProps) {
	// Tri Nguyen: Width of one copy of the art in cqw; the copies step by this much so mirrored neighbours line up.
	const step = night ? 104 : 106;
	return (
		<div
			aria-hidden
			className={cn(
				"pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[24cqw] max-h-[340px] min-h-[110px] translate-y-[38%] overflow-hidden lg:translate-y-0 lg:overflow-visible",
				night &&
					"z-auto h-[13cqw] max-h-none min-h-[64px] translate-y-0",
				className,
			)}
		>
			{withTrees && (
				<>
					<div className="absolute bottom-[42%] left-[-1%] aspect-[224/270] w-[15.5%] min-w-[90px]">
						<Image
							src={SCENERY_ART.treesLeft}
							alt=""
							fill
							sizes="16vw"
							className="object-contain object-bottom"
						/>
					</div>
					<div className="absolute bottom-[42%] right-[-1%] aspect-[213/195] w-[14.8%] min-w-[86px]">
						<Image
							src={SCENERY_ART.treesRight}
							alt=""
							fill
							sizes="15vw"
							className="object-contain object-bottom"
						/>
					</div>
				</>
			)}
			{/* Tri Nguyen: The mask only covers its own box, so on desktop the box reaches 20cqw past each side and --bleed moves the art back into place.
			With shade a second, lighter layer of the same copies sits on top. */}
			{(night && shade
				? [undefined, SHADE]
				: [night ? undefined : FADE_OUT]
			).map((layerStyle, layer) => (
				<div
					key={layer}
					className="absolute inset-x-0 inset-y-0 [--bleed:0cqw] lg:inset-x-[-20cqw] lg:[--bleed:20cqw]"
					style={layerStyle}
				>
					{/* Tri Nguyen: Each copy is 1px wider than its step so neighbours overlap and no hairline of background shows where they meet. */}
					{[-step, 0, step].map((shift) => (
						<div
							key={shift}
							className={cn(
								"absolute inset-y-0",
								shift !== 0 && "hidden -scale-x-100 lg:block",
							)}
							style={{
								left: `calc(${shift - 3}cqw + var(--bleed))`,
								width: `calc(${step}cqw + 1px)`,
							}}
						>
							<Image
								src={
									night
										? NIGHT_ART.cloudBank
										: SHARED_ART.cloudBank
								}
								alt=""
								fill
								sizes={`${step}vw`}
								className="object-cover object-top"
							/>
						</div>
					))}
				</div>
			))}
		</div>
	);
}
