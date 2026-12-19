import Image from "next/image";
import PageDragon from "@/components/landing/PageDragon";
import { HERO_DUSK } from "@/components/storybook/assets";

// Tri Nguyen: Dusk page hero (Figma "Hero", desktop 483:47, phones 487:19). Used by /schedule (SkySchedulePage) and /register (app/register/page.tsx, Figma 563:565 and 563:841), which differ only in the title. It holds the landing hero's flat dusk sky with the castle (HERO_DUSK), the title, the flying dragon, and the dusk hill along the bottom edge.
// Figma frames include the nav (72px desktop, 64px phones), so every Figma top here has the nav height taken off. Keep every z-index at z-30 or below so the nav and its MLH badge (z-40) stay on top.
export default function ScheduleHero({
	title,
	headingId,
}: {
	title: string;
	headingId: string;
}) {
	return (
		<section
			aria-labelledby={headingId}
			className="relative h-[356px] overflow-x-clip bg-cq-dusk-1 lg:h-[568px]"
		>
			{/* Tri Nguyen: The sky reaches up under the see-through nav and is cut at the hero's bottom edge. Phones show the part around the castle (Figma 487:20, 747px wide from x -257); desktop shows the whole art from y -21 (483:48). */}
			<div
				aria-hidden
				className="absolute inset-x-0 -top-16 bottom-0 overflow-hidden lg:-top-[72px]"
			>
				<div className="absolute inset-x-0 top-0 h-[420px] lg:top-[-21px] lg:h-[810px]">
					<Image
						src={HERO_DUSK.backdrop}
						alt=""
						fill
						priority
						sizes="(min-width: 1024px) 100vw, 750px"
						className="object-cover object-[72%_0] lg:object-top"
					/>
				</div>
			</div>
			{/* Tri Nguyen: Dusk hill edge and crest line, the same SVGs as the landing hero (Figma 483:113/114 desktop, 487:105/106 phones). It hangs 1px past the hero so the seam with the timeline stays solid. */}
			<div
				aria-hidden
				className="absolute inset-x-0 -bottom-px h-[37px] lg:h-[126px]"
			>
				<Image
					src={HERO_DUSK.hillMobile}
					alt=""
					fill
					unoptimized
					className="object-fill lg:hidden"
				/>
				<Image
					src={HERO_DUSK.hill}
					alt=""
					fill
					unoptimized
					className="hidden object-fill lg:block"
				/>
			</div>

			{/* Tri Nguyen: The landing page's flying dragon, left of the title (Figma "dragon-mid", desktop 483:116 260 x 179 at 110, 150; phones 487:104 130 x 89 at 20, 230). */}
			<PageDragon
				pose="fly"
				from="left"
				sizes="(min-width: 1024px) 260px, 130px"
				className="left-5 top-[166px] aspect-[260/179] w-[130px] lg:left-[7.64%] lg:top-[78px] lg:w-[260px]"
			/>

			{/* Tri Nguyen: As in Figma, the title is gold Grenze on phones (487:103, 72px) and cream Metamorphous on desktop (483:115, 120px). */}
			<h1
				id={headingId}
				className="relative z-10 pt-14 text-center font-grenze text-[72px] font-medium leading-tight text-cq-rolegold motion-safe:animate-cq-rise lg:pt-32 lg:font-metamorphous lg:text-[120px] lg:font-normal lg:text-cq-cream"
			>
				{title}
			</h1>
		</section>
	);
}
