import type { Guild } from "@/components/storybook/order";
import { GUILDS_COPY, ORGANIZER_IDS } from "./content";
import FluidPortrait from "./FluidPortrait";
import { MembersRule } from "./GoldDivider";
import GuildBanner from "./GuildBanner";
import LinkedInCoin from "@/components/storybook/LinkedInCoin";

// Tri Nguyen: Figma "Guild · ..." card. A tall arched cream card: hanging banner, guild name and blurb, the lead's window, then the members as round panes.
// It fills its grid cell (h-full) so all four cards end at the same line on desktop.
// Tri Nguyen: The header banners jump here. lg:scroll-mt-28 is zoomed with the stage, so it still clears the 72px nav at the 1024px zoom (0.71).
export default function GuildCard({ guild }: { guild: Guild }) {
	const titleId = `${ORGANIZER_IDS.guild(guild.id)}-title`;

	return (
		<article
			id={ORGANIZER_IDS.guild(guild.id)}
			aria-labelledby={titleId}
			className="flex h-full scroll-mt-20 flex-col items-center gap-3 rounded-b-2xl rounded-t-[80px] border-[2.5px] border-[#5A3A22] bg-[#FFF7E5]/[0.94] px-4 pb-7 pt-[22px] text-center lg:scroll-mt-28 lg:rounded-t-[100px] lg:px-5"
		>
			<GuildBanner
				guild={guild}
				sizes="130px"
				className="w-[128px] lg:w-[130px]"
			/>
			<h3
				id={titleId}
				className="font-gotisch text-[30px] font-bold leading-tight text-cq-title"
			>
				{guild.name}
			</h3>
			<p className="max-w-[300px] font-grenze text-[15px] italic leading-snug text-cq-muted lg:max-w-[256px] lg:text-base">
				{guild.blurb}
			</p>

			{/* Tri Nguyen: Guild lead. The extra top margin leaves room for the window's keystone gem. */}
			<div className="mt-5 flex flex-col items-center">
				<FluidPortrait
					person={guild.lead}
					shape="window"
					sizes={{ base: 172, lg: 196 }}
				/>
				<p className="mt-4 font-grenze text-xs font-semibold uppercase tracking-[0.16em] text-[#B07F22]">
					{GUILDS_COPY.leadTitle}
				</p>
				<p className="font-gotisch text-[26px] font-bold leading-tight text-cq-title">
					{guild.lead.name}
				</p>
				{guild.lead.linkedIn && (
					<LinkedInCoin
						name={guild.lead.name}
						handle={guild.lead.linkedIn}
						variant="handle"
						className="mt-1"
					/>
				)}
			</div>

			<MembersRule>{GUILDS_COPY.members}</MembersRule>

			{/* Tri Nguyen: Three across on phones, two across on desktop (Figma). Wraps by itself at in between widths. */}
			<ul
				aria-label={`${guild.name} ${GUILDS_COPY.members.toLowerCase()}`}
				className="flex flex-wrap justify-center gap-x-2.5 gap-y-5 lg:gap-x-[22px]"
			>
				{guild.members.map((member) => (
					<li
						key={member.id}
						className="flex w-24 flex-col items-center gap-1 lg:w-[120px]"
					>
						<FluidPortrait
							person={member}
							shape="pane"
							sizes={{ base: 96, lg: 116 }}
						/>
						<p className="font-gotisch text-base font-bold leading-tight text-cq-title lg:text-lg">
							{member.name}
						</p>
						<p className="font-grenze text-sm italic leading-tight text-cq-muted">
							{member.role}
						</p>
						{member.linkedIn && (
							<LinkedInCoin
								name={member.name}
								handle={member.linkedIn}
								variant="coin"
							/>
						)}
					</li>
				))}
			</ul>
		</article>
	);
}
