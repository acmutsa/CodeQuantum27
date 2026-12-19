import Image from "next/image";
import PageDragon from "@/components/landing/PageDragon";
import { FAQ_ART, SCROLL_ART } from "@/components/storybook/assets";

// Tri Nguyen: One piece of the finale scene, with its art's own size. Box values are % of the scene box, phone first then desktop, so the scene scales with the screen like the landing FAQ ground.
const PIECES = [
	{
		src: SCROLL_ART.meadow,
		width: 1584,
		height: 488,
		sizes: "(min-width: 1024px) 113vw, 333vw",
		className:
			"left-[-120.51%] top-0 h-[95.34%] w-[333.33%] lg:left-[-6.25%] lg:h-[74.48%] lg:w-[112.5%]",
	},
	{
		src: FAQ_ART.ground,
		width: 2064,
		height: 348,
		sizes: "(min-width: 1024px) 106vw, 195vw",
		className:
			"left-[-46.15%] top-[66.77%] h-[35.71%] w-[194.87%] lg:left-[-2.78%] lg:top-[49.25%] lg:h-[44.78%] lg:w-[105.56%]",
	},
	{
		src: FAQ_ART.dragon,
		width: 1388,
		height: 461,
		sizes: "(min-width: 1024px) 520px, 200px",
		className:
			"left-[2.56%] top-[68.67%] h-[15.84%] w-[51.28%] lg:left-[4.86%] lg:top-[59.7%] lg:h-[25.82%] lg:w-[36.11%]",
	},
	{
		src: FAQ_ART.sword,
		width: 696,
		height: 750,
		sizes: "(min-width: 1024px) 270px, 96px",
		className:
			"left-[71.79%] top-[54.86%] h-[24.63%] w-[24.62%] lg:left-[73.61%] lg:top-[44.78%] lg:h-[43.43%] lg:w-[18.75%]",
	},
] as const;

// Tri Nguyen: Closes /schedule (SkyTimeline) and /register (app/register/page.tsx, Figma 563:635 to 563:740, the same scene without the goodbye dragon) on the landing FAQ's ground scene: the dusk meadow with its path, the ground, the sleeping dragon and the sword in the stone, a goodbye dragon, then the ridge into the footer.
// Figma: desktop 483:250 to 483:256 and 494:34 (scene box 1440 x 670 from y 1446), phones 487:157 to 487:161 and 494:40 (390 x 420 from y 1541).
// goodbye={false} leaves out the waving dragon (/register).
export default function FinaleTransition({
	goodbye = true,
}: {
	goodbye?: boolean;
}) {
	return (
		<div
			aria-hidden
			className="pointer-events-none relative aspect-[390/420] w-full lg:aspect-[1440/670]"
		>
			{PIECES.map((piece) => (
				<Image
					key={piece.src}
					src={piece.src}
					alt=""
					width={piece.width}
					height={piece.height}
					sizes={piece.sizes}
					className={`absolute max-w-none object-contain ${piece.className}`}
				/>
			))}
			<img
				src={FAQ_ART.ridgeMobile}
				alt=""
				className="absolute inset-x-0 -bottom-px h-[6.65%] w-full lg:hidden"
			/>
			<img
				src={FAQ_ART.ridge}
				alt=""
				className="absolute inset-x-0 -bottom-px hidden h-[15.39%] w-full lg:block"
			/>
			{/* Tri Nguyen: Goodbye dragon above the meadow (Figma 494:34, 200 x 124 at 1000, 1456 desktop; 494:40, 130 x 81 at 230, 1581 phones). */}
			{goodbye && (
				<PageDragon
					pose="goodbye"
					from="right"
					sizes="(min-width: 1024px) 200px, 130px"
					className="left-[58.97%] top-[9.52%] aspect-[200/124] w-[33.33%] lg:left-[69.44%] lg:top-[1.49%] lg:w-[13.89%]"
				/>
			)}
		</div>
	);
}
