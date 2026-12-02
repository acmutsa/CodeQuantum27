import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils/client/cn";
import { NIGHT_ART } from "./assets";

// Tri Nguyen: Moonlit gold for text drawn straight on the valley. The gold glow lifts it off the dark hills and the thin dark shadow keeps it readable on the lighter sky.
export const MOONLIT_TEXT =
	"text-cq-moon [text-shadow:0_0_12px_rgba(247,209,115,0.55),0_1px_2px_rgba(46,27,51,0.7)]";

const SIZES = "(min-width: 1024px) 100vw, 960px";
const STAGE = "absolute inset-y-0 left-0 w-full lg:left-[20cqw] lg:w-[100cqw]";
const MIRROR = "absolute inset-y-0 hidden w-[100cqw] -scale-x-100 lg:block";

// Tri Nguyen: The inked night dusk valley, shared by the /organizers Crown and the landing Keepers so the night sky lives in one place.
// Desktop: the art is stage wide so the far hills and river both show, and mirrored copies fill the 20cqw past each side, which only shows when a short window shrinks the stage. Mirroring keeps the seams invisible.
// Place the layer with className (it is absolute). fades span the full bleed so they have no side edges; children (stars, constellations) sit on the stage on top.
export default function NightValley({
	className,
	fades,
	children,
}: {
	className?: string;
	fades?: ReactNode;
	children?: ReactNode;
}) {
	return (
		<div
			aria-hidden
			className={cn(
				"pointer-events-none absolute overflow-hidden lg:inset-x-[-20cqw]",
				className,
			)}
		>
			{[STAGE, `${MIRROR} left-[-80cqw]`, `${MIRROR} left-[120cqw]`].map(
				(place) => (
					<div key={place} className={place}>
						<Image
							src={NIGHT_ART.duskValley}
							alt=""
							fill
							sizes={SIZES}
							className="object-cover object-[50%_30%]"
						/>
					</div>
				),
			)}
			{fades}
			<div className={STAGE}>{children}</div>
		</div>
	);
}
