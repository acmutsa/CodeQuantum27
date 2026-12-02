import Image from "next/image";
import Reveal from "@/components/schedule/sky/Reveal";
import { NIGHT_ART } from "@/components/storybook/assets";
import NightStars, { Moon } from "@/components/storybook/NightStars";
import { MOONLIT_TEXT } from "@/components/storybook/NightValley";
import { GUILDS } from "@/components/storybook/order";
import SmartLink from "@/components/storybook/SmartLink";
import { cn } from "@/lib/utils/client/cn";
import { HEADER_COPY, ORGANIZER_IDS } from "./content";
import GuildBanner from "./GuildBanner";

// Tri Nguyen: Figma "Header · The Whole Order", now under the night sky of the "Ultimate" mockup. The whole night castle on its lake shows below the four guild banners (jump links to their cards), and its inked bottom edge meets the Tier I valley.
export default function OrderHeader() {
	return (
		<header className="relative isolate overflow-hidden pb-36 lg:min-h-[max(var(--cq-screen-h),66cqw)] lg:overflow-visible lg:pb-0">
			{/* Tri Nguyen: Night castle, stars and the moon, with no fades or washes so the mountains and the castle stay in full view. The text reads by its own colour instead.
			The art reaches 20cqw past each side so it still meets the window edges when the screen shrinks to fit a short window. 140cqw wide at the art's 1489:704 ratio is 66cqw tall, so the desktop header is at least that tall and the whole picture shows, castle under the banners. Phones get pb-36 below the banners for the castle.
			The art is anchored on the castle (57% across, bottom), and a thin ink line closes it like a book plate. */}
			<div
				aria-hidden
				className="absolute inset-0 -z-10 border-b-2 border-cq-ink bg-cq-night lg:inset-x-[-20cqw]"
			>
				<Image
					src={NIGHT_ART.castle}
					alt=""
					fill
					priority
					sizes="(min-width: 1024px) 100vw, 1040px"
					className="object-cover object-[57%_100%]"
				/>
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
					className={cn(
						"font-grenze text-[15px] font-semibold underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-gold lg:text-lg",
						MOONLIT_TEXT,
					)}
				>
					{HEADER_COPY.back}
				</SmartLink>
			</div>

			<Reveal className="mx-auto mt-7 flex max-w-[1440px] flex-col items-center px-5 text-center lg:mt-9">
				<p
					className={cn(
						"font-grenze text-[13px] font-semibold uppercase tracking-[0.18em] lg:text-lg lg:tracking-[0.22em]",
						MOONLIT_TEXT,
					)}
				>
					{HEADER_COPY.eyebrow}
				</p>
				{/* Tri Nguyen: The plum title keeps a small parchment glow hugging the letters, not a fog over the mountains. */}
				<h1
					id={ORGANIZER_IDS.title}
					className="mt-1 max-w-[330px] font-gotisch text-[52px] font-bold leading-none text-cq-title [text-shadow:0_0_10px_#F6ECD6,0_0_22px_rgba(246,236,214,0.7)] sm:max-w-none lg:text-[104px] lg:leading-[1.2]"
				>
					{HEADER_COPY.title}
				</h1>
				<p
					className={cn(
						"mt-3 font-grenze text-[15px] font-semibold lg:text-lg",
						MOONLIT_TEXT,
					)}
				>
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
