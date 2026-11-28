import Image from "next/image";
import Reveal from "@/components/schedule/sky/Reveal";
import { SHARED_ART } from "@/components/storybook/assets";
import { GUILDS } from "@/components/storybook/order";
import SmartLink from "@/components/storybook/SmartLink";
import { HEADER_COPY, ORGANIZER_IDS } from "./content";
import GuildBanner from "./GuildBanner";

// Tri Nguyen: Figma "Header · The Whole Order". The schedule castle sketch (55%) fades into parchment behind the page title, with the four guild banners as jump links to their cards.
export default function OrderHeader() {
	return (
		<header className="relative isolate overflow-hidden lg:min-h-[var(--cq-screen-h)] lg:overflow-visible">
			{/* Tri Nguyen: Castle art, a light parchment wash, then a fade to plain parchment at the bottom.
			On desktop the header fills the first screen (--cq-screen-h from Screen), and the art reaches 20cqw past each side so it still meets the window edges when the screen shrinks to fit a short window. */}
			<div
				aria-hidden
				className="absolute inset-x-0 top-0 -z-10 h-[460px] lg:inset-x-[-20cqw] lg:h-full"
			>
				<Image
					src={SHARED_ART.castle}
					alt=""
					fill
					priority
					sizes="(min-width: 1024px) 100vw, 1040px"
					className="object-cover opacity-[0.55]"
				/>
				<div className="absolute inset-0 bg-cq-parchment/25" />
				<div className="absolute inset-x-0 bottom-0 h-[180px] bg-gradient-to-b from-cq-parchment/0 to-cq-parchment lg:h-[260px]" />
			</div>

			<div className="mx-auto max-w-[1440px] px-5 pt-[18px] lg:px-14 lg:pt-7">
				<SmartLink
					href={HEADER_COPY.backHref}
					className="font-grenze text-[15px] font-semibold text-cq-plum underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-gold lg:text-lg"
				>
					{HEADER_COPY.back}
				</SmartLink>
			</div>

			<Reveal className="mx-auto mt-7 flex max-w-[1440px] flex-col items-center px-5 text-center lg:mt-9">
				<p className="font-grenze text-[13px] font-semibold uppercase tracking-[0.18em] text-[#B07F22] lg:text-lg lg:tracking-[0.22em]">
					{HEADER_COPY.eyebrow}
				</p>
				<h1
					id={ORGANIZER_IDS.title}
					className="mt-1 max-w-[330px] font-gotisch text-[52px] font-bold leading-none text-cq-title sm:max-w-none lg:text-[104px] lg:leading-[1.2]"
				>
					{HEADER_COPY.title}
				</h1>
				<p className="mt-3 font-grenze text-[15px] text-cq-muted lg:text-lg">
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
