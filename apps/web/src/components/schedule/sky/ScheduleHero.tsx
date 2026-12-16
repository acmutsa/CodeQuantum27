import Image from "next/image";
import PageDragon from "@/components/landing/PageDragon";
import { HERO_ART } from "./assets";
import { SCHEDULE_COPY } from "./content";

// Tri Nguyen: Top of the page. Castle art, the lantern dragon, the title copy, and the cloud bank that blends into the schedule.
// Tri Nguyen: Keep every z-index at z-20 or below so the MLH badge (z-50) always stays on top.
export default function ScheduleHero() {
	return (
		<section
			aria-labelledby="schedule-title"
			className="relative h-[380px] lg:h-[440px]"
		>
			{/* Tri Nguyen: The art fades out at the bottom so its edge never shows as a hard line between the cloud puffs. */}
			<div
				aria-hidden
				className="absolute inset-0"
				style={{
					maskImage:
						"linear-gradient(to bottom, black 78%, transparent)",
					WebkitMaskImage:
						"linear-gradient(to bottom, black 78%, transparent)",
				}}
			>
				<Image
					src={HERO_ART.castle}
					alt=""
					fill
					priority
					sizes="100vw"
					className="object-cover"
				/>
			</div>
			{/* Tri Nguyen: Parchment fade so the copy stays readable on top of the busy art. */}
			<div
				aria-hidden
				className="absolute inset-0 bg-gradient-to-b from-cq-parchment/5 via-cq-parchment/20 to-cq-parchment/55"
			/>

			{/* Tri Nguyen: The schedule's own dragon (same PageDragon as the landing page): it flies in from the right once and hovers right of the title, lantern lighting the way. */}
			<PageDragon
				pose="lantern"
				from="right"
				sizes="(min-width: 768px) 20vw, 0px"
				className="right-[10%] top-[40px] z-20 hidden aspect-[427/304] w-[20%] max-w-[300px] md:block"
			/>

			{/* Tri Nguyen: Soft glow behind the title, same radial fade as Figma. */}
			<div
				aria-hidden
				className="absolute left-1/2 top-[110px] h-[250px] w-[660px] max-w-full -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(246,236,214,0.75),rgba(246,236,214,0))]"
			/>

			<div className="relative z-10 flex flex-col items-center gap-3 px-4 pt-[100px] text-center lg:pt-[120px]">
				<h1
					id="schedule-title"
					className="font-gotisch text-[80px] font-bold leading-none text-cq-title motion-safe:animate-cq-rise lg:text-[128px]"
				>
					{SCHEDULE_COPY.title}
				</h1>
				<p
					className="font-grenze text-lg font-medium text-cq-ink motion-safe:animate-cq-rise lg:text-xl"
					style={{ animationDelay: "150ms" }}
				>
					{SCHEDULE_COPY.subtitle}
				</p>
			</div>

			{/* Tri Nguyen: Like Figma, about a third of the cloud bank (7vw) overlaps the bottom of the hero so the puffs fully cover the art's edge. It keeps the art's own shape (2880 x 560) so the soft parchment fade at its bottom is never cut off. It is pulled 3% left to hide a grey sliver on the art's left edge, and its tail is masked out so it melts into the page. */}
			<div
				aria-hidden
				className="pointer-events-none absolute inset-x-0 top-[calc(100%-7vw)] z-10 overflow-hidden"
			>
				<div
					className="relative -ml-[3%] w-[103%]"
					style={{
						aspectRatio: "2880 / 560",
						maskImage:
							"linear-gradient(to bottom, black 62%, transparent)",
						WebkitMaskImage:
							"linear-gradient(to bottom, black 62%, transparent)",
					}}
				>
					<Image
						src={HERO_ART.cloudBank}
						alt=""
						fill
						sizes="103vw"
						className="object-cover"
					/>
				</div>
			</div>
		</section>
	);
}
