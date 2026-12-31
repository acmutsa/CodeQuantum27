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
		unoptimized: false,
		className:
			"left-[-120.51%] top-0 h-[95.34%] w-[333.33%] lg:left-[-6.25%] lg:h-[74.48%] lg:w-[112.5%]",
	},
	{
		src: FAQ_ART.ground,
		width: 2560,
		height: 520,
		sizes: undefined,
		unoptimized: true,
		className:
			"left-[-46.15%] top-[66.77%] h-[36.76%] w-[194.87%] lg:left-[-2.78%] lg:top-[49.25%] lg:h-[46.08%] lg:w-[105.56%]",
	},
	{
		src: FAQ_ART.dragon,
		width: 1465,
		height: 1055,
		sizes: undefined,
		unoptimized: true,
		className:
			"left-[2.56%] top-[65.48%] h-[19.05%] w-[28.46%] lg:left-[6%] lg:top-[54.18%] lg:h-[31.34%] lg:w-[20.26%]",
	},
	{
		src: FAQ_ART.sword,
		width: 1129,
		height: 1047,
		sizes: undefined,
		unoptimized: true,
		className:
			"left-[71.79%] top-[58.31%] h-[21.19%] w-[24.62%] lg:left-[73.61%] lg:top-[50.84%] lg:h-[37.37%] lg:w-[18.75%]",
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
					unoptimized={piece.unoptimized}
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
