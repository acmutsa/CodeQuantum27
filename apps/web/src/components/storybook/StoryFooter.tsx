import c from "config";
import Image from "next/image";
import { EXTERNAL_LINKS, ROUTES } from "./routes";
import { POP } from "./pop";
import SmartLink from "./SmartLink";
import SocialIcons from "./SocialIcons";

// Tri Nguyen: Footer link groups, laid out like the RowdyHacks footer. External ones open in a new tab (SmartLink).
const LINK_GROUPS = [
	{
		title: "Resources",
		links: [
			{ label: "Register", href: ROUTES.register },
			{ label: "FAQ", href: ROUTES.faq },
			{ label: "Schedule", href: ROUTES.schedule },
			{ label: "Code of Conduct", href: EXTERNAL_LINKS.codeOfConduct },
			{ label: "Contact", href: ROUTES.contact },
			{ label: "ACM UTSA", href: EXTERNAL_LINKS.acm },
		],
	},
	{
		title: "Links",
		links: [
			{ label: "Open Source", href: EXTERNAL_LINKS.openSource },
			{ label: "Hacker Pass", href: ROUTES.pass },
		],
	},
	{
		// Shoutouts to other student hackathons, like the RowdyHacks and CodeQuantum 2025 footers. Each link was checked against the hackathon's own live site (Dec 2026). Left out until they have a working official site again: RowdyDatathon (no event after 2024), HackUTA (hackuta.org shows an empty file listing) and HackUNT (old site is gone). Hacklahoma's main domain does not load, so it points at their current-year site.
		title: "Other Hackathons",
		links: [
			{ label: "RowdyHacks", href: "https://rowdyhacks.org/" },
			{ label: "TAMUhack", href: "https://tamuhack.org/" },
			{ label: "WEHack", href: "https://www.wehackutd.com/" },
			{ label: "HackUTD", href: "https://hackutd.co/" },
			{ label: "HackTX", href: "https://hacktx.com/" },
			{ label: "Hacklahoma", href: "https://2027.hacklahoma.org/" },
		],
	},
] as const;

// Tri Nguyen: Footer links pop like the nav (pop.ts), growing from their left edge so the columns stay lined up. They turn role gold on hover, like the dusk nav, and the focus ring offsets against the footer color.
const LINK_CLASS = `inline-block origin-left rounded-sm underline-offset-4 hover:underline hover:text-cq-rolegold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cq-dusk-7 ${POP}`;

// Tri Nguyen: Last chapter of the storybook pages, in the dusk look (Figma "Footer (plain)", 481:279 desktop and 486:277 phone): crest and name, two link groups and the social coins, then the credit and copyright lines, on cq-dusk-7.
// Used by the landing page, /schedule and /register, which all end on their own ground and ridge right above it.
// Desktop: inside a Screen the footer is the closing page of the book and fills the screen (--cq-screen-h from Screen), with the text centered. Without a Screen (the var is unset) the min height falls back to auto, so it reads as a normal footer.
// Phone: everything stacks in the middle, with the two link groups side by side.
export default function StoryFooter() {
	return (
		<footer className="relative overflow-hidden bg-cq-dusk-7 text-cq-cream lg:flex lg:min-h-[var(--cq-screen-h,auto)] lg:flex-col lg:overflow-visible">
			<div className="relative z-10 flex flex-col items-center gap-9 px-5 pb-6 pt-12 lg:flex-auto lg:justify-center lg:gap-12 lg:px-[120px] lg:pb-6 lg:pt-20">
				<div className="flex w-full max-w-[1100px] flex-col items-center gap-9 lg:grid lg:grid-cols-[1fr_auto] lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-20 lg:gap-y-8">
					<div className="flex items-center gap-3 lg:col-start-1 lg:row-start-1 lg:gap-5">
						{/* Tri Nguyen: The crest is a square plum badge, so it stays square with no rounding. */}
						<Image
							src={c.icon.md}
							alt=""
							width={128}
							height={128}
							className="size-12 lg:size-[84px]"
						/>
						<p className="font-gotisch text-[34px] font-bold leading-none lg:text-[68px]">
							{c.hackathonName}
						</p>
					</div>

					<nav
						aria-label="Footer"
						className="grid grid-cols-2 gap-x-12 gap-y-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:grid-cols-[auto_auto_auto] lg:gap-x-16"
					>
						{LINK_GROUPS.map((group, i) => (
							// On phones the third group (Other Hackathons) gets its own full-width row, with its links in two columns.
							<div
								key={group.title}
								className={
									i === 2
										? "col-span-2 lg:col-span-1"
										: undefined
								}
							>
								<h2 className="font-grenze text-sm font-semibold uppercase tracking-[0.18em] text-cq-rolegold lg:text-base">
									{group.title}
								</h2>
								<ul
									className={`mt-3 gap-2 font-grenze ${i === 2 ? "grid grid-cols-2 gap-x-12 lg:flex lg:flex-col" : "flex flex-col"} text-base font-medium lg:mt-4 lg:gap-2.5 lg:text-xl`}
								>
									{group.links.map((link) => (
										<li key={link.label}>
											<SmartLink
												href={link.href}
												className={LINK_CLASS}
											>
												{link.label}
											</SmartLink>
										</li>
									))}
								</ul>
							</div>
						))}
					</nav>

					<SocialIcons className="flex items-center gap-3 lg:col-start-1 lg:row-start-2 lg:gap-4" />
				</div>

				<div className="flex flex-col items-center gap-1 text-center font-grenze text-sm text-[#C9C5CF] lg:gap-1.5 lg:text-base">
					<p>
						Created with{" "}
						<SmartLink
							href={EXTERNAL_LINKS.hackkit}
							className={`font-semibold text-cq-cream underline ${LINK_CLASS}`}
						>
							HackKit
						</SmartLink>
					</p>
					<p>
						{/* Tri Nguyen: Screen readers hear "code and love" instead of the symbols. */}
						Made with{" "}
						<span aria-hidden className="font-semibold">
							&lt;/&gt; &amp;{" "}
							<span className="text-cq-rolegold">♥</span>
						</span>
						<span className="sr-only">code and love</span> @{" "}
						{c.hackathonName}
					</p>
					<p className="mt-1 font-bold lg:text-lg">
						© {new Date().getFullYear()} {c.hackathonName} · ACM
						UTSA
					</p>
				</div>
			</div>
		</footer>
	);
}
