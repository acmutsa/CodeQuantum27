import Image from "next/image";
import Reveal from "@/components/schedule/sky/Reveal";
import { NIGHT_ART } from "@/components/storybook/assets";
import NightStars, { Moon } from "@/components/storybook/NightStars";
import { GUILDS } from "@/components/storybook/order";
import SmartLink from "@/components/storybook/SmartLink";
import { HEADER_COPY, ORGANIZER_IDS } from "./content";
import GuildBanner from "./GuildBanner";

// Tri Nguyen: Figma "Header · The Whole Order", now under the night sky of the "Ultimate" mockup. The night castle fades into lavender so it flows into the Tier I sky, with the four guild banners as jump links to their cards.
export default function OrderHeader() {
	return (
		<header className="relative isolate overflow-hidden lg:min-h-[var(--cq-screen-h)] lg:overflow-visible">
			{/* Tri Nguyen: Night castle on a lavender base, stars, the moon, and a moonlit parchment glow behind the title so the plum title stays readable. The bottom fades to lavender, where the Tier I sky starts.
			The art covers the whole header (the banners sit on the sky too). On desktop the header fills the first screen (--cq-screen-h from Screen), and the art reaches 20cqw past each side so it still meets the window edges when the screen shrinks to fit a short window. */}
			<div
				aria-hidden
				className="absolute inset-0 -z-10 bg-cq-night lg:inset-x-[-20cqw]"
			>
				<Image
					src={NIGHT_ART.castle}
					alt=""
					fill
					priority
					sizes="(min-width: 1024px) 100vw, 1040px"
					className="object-cover object-top"
				/>
				<div className="absolute inset-x-0 bottom-0 h-[180px] bg-[linear-gradient(to_bottom,transparent,theme(colors.cq.night)_70%)] lg:h-[280px]" />
				<div className="absolute left-1/2 top-6 h-[300px] w-[420px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(246,236,214,0.8),rgba(246,236,214,0.5)_60%,rgba(246,236,214,0))] lg:top-[40px] lg:h-[440px] lg:w-[1100px]" />
				{/* Tri Nguyen: The phone title fills the width, so phone stars keep to thin strips at the sides, above the moon and the banners. */}
				<NightStars
					count={8}
					seed={2}
					clear={0.8}
					phoneShare={1}
					className="inset-x-1 top-2 h-[100px] lg:hidden"
				/>
				<NightStars
					count={14}
					seed={1}
					clear={0.5}
					className="inset-x-[20cqw] top-[110px] hidden h-[420px] lg:block"
				/>
				<Moon className="right-[12%] top-[176px] size-9 lg:right-[calc(20cqw+210px)] lg:top-[56px] lg:size-[86px]" />
			</div>

			<div className="mx-auto max-w-[1440px] px-5 pt-[18px] lg:px-14 lg:pt-7">
				<SmartLink
					href={HEADER_COPY.backHref}
					className="font-grenze text-[15px] font-semibold text-cq-plum underline-offset-4 [text-shadow:0_0_6px_#F6ECD6,0_0_12px_#F6ECD6] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-gold lg:text-lg"
				>
					{HEADER_COPY.back}
				</SmartLink>
			</div>

			<Reveal className="mx-auto mt-7 flex max-w-[1440px] flex-col items-center px-5 text-center lg:mt-9">
				<p className="font-grenze text-[13px] font-semibold uppercase tracking-[0.18em] text-cq-moon [text-shadow:0_1px_3px_rgba(40,24,48,0.75)] lg:text-lg lg:tracking-[0.22em]">
					{HEADER_COPY.eyebrow}
				</p>
				<h1
					id={ORGANIZER_IDS.title}
					className="mt-1 max-w-[330px] font-gotisch text-[52px] font-bold leading-none text-cq-title sm:max-w-none lg:text-[104px] lg:leading-[1.2]"
				>
					{HEADER_COPY.title}
				</h1>
				<p className="mt-3 font-grenze text-[15px] font-semibold text-cq-title lg:text-lg">
					{HEADER_COPY.count}
				</p>
			</Reveal>

			{/* Tri Nguyen: Guild legend. Each banner jumps down to its guild card. */}
			<nav aria-label={HEADER_COPY.legendLabel} className="mt-6 lg:mt-12">
				<ul className="flex justify-center gap-2 px-2 lg:gap-[22px]">
					{GUILDS.map((guild, index) => (
						<li key={guild.id}>
							<Reveal delayMs={150 + index * 90}>
								<SmartLink
									href={`#${ORGANIZER_IDS.guild(guild.id)}`}
									ariaLabel={`${HEADER_COPY.legendLabel}: ${guild.label}`}
									className="block origin-top rounded transition-transform duration-300 hover:-rotate-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-gold motion-reduce:transition-none motion-reduce:hover:rotate-0"
								>
									<GuildBanner
										guild={guild}
										priority
										sizes="(min-width: 1024px) 116px, 82px"
										className="w-[min(82px,21cqw)] lg:w-[116px]"
									/>
								</SmartLink>
							</Reveal>
						</li>
					))}
				</ul>
			</nav>
		</header>
	);
}
