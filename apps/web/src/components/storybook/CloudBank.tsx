import Image from "next/image";
import { cn } from "@/lib/utils/client/cn";
import { SCENERY_ART, SHARED_ART } from "./assets";

// Tri Nguyen: The gold bank fades out at its bottom edge into the next section.
const FADE_OUT = {
	maskImage: "linear-gradient(to bottom, black 70%, transparent)",
	WebkitMaskImage: "linear-gradient(to bottom, black 70%, transparent)",
};

type CloudBankProps = {
	withTrees?: boolean;
	className?: string;
};

// Tri Nguyen: Gold cloud bank (Figma "Cloud Divider") that sits along the bottom edge of a section, so one chapter melts into the next instead of meeting at a hard line.
// Place it inside a `relative` section as the last child. It is decorative only, so screen readers skip it.
// Phones: it hangs 38% below the section into the next one. Desktop: each section is its own screen, so the bank stays inside it as its bottom edge,
// and mirrored copies of the art reach past the stage sides so a stage that a short window has shrunk shows no hard edge.
export default function CloudBank({ withTrees, className }: CloudBankProps) {
	// Tri Nguyen: Width of one copy of the art in cqw; the copies step by this much so mirrored neighbours line up.
	const step = 106;
	return (
		<div
			aria-hidden
			className={cn(
				"pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[24cqw] max-h-[340px] min-h-[110px] translate-y-[38%] overflow-hidden lg:translate-y-0 lg:overflow-visible",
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
			{/* Tri Nguyen: The mask only covers its own box, so on desktop the box reaches 20cqw past each side and --bleed moves the art back into place. */}
			<div
				className="absolute inset-x-0 inset-y-0 [--bleed:0cqw] lg:inset-x-[-20cqw] lg:[--bleed:20cqw]"
				style={FADE_OUT}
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
							src={SHARED_ART.cloudBank}
							alt=""
							fill
							sizes={`${step}vw`}
							className="object-cover object-top"
						/>
					</div>
				))}
			</div>
		</div>
	);
}
