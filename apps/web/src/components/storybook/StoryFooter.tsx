import c from "config";
import Image from "next/image";
import { SHARED_ART } from "./assets";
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
] as const;

// Tri Nguyen: The finale has open sky at the top, so it fades in from the parchment.
const FADE_IN = {
	maskImage: "linear-gradient(to bottom, transparent, black 22%)",
	WebkitMaskImage: "linear-gradient(to bottom, transparent, black 22%)",
};

// Tri Nguyen: Footer links pop like the nav (pop.ts), growing from their left edge so the columns stay lined up.
const LINK_BASE = `inline-block origin-left rounded-sm underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-gold focus-visible:ring-offset-2 ${POP}`;
const LINK_CLASS = `${LINK_BASE} hover:text-cq-title focus-visible:ring-offset-cq-parchment`;
// Tri Nguyen: Dusk links turn role gold on hover, like the dusk nav, and the focus ring offsets against the dusk footer color.
const DUSK_LINK_CLASS = `${LINK_BASE} hover:text-cq-rolegold focus-visible:ring-offset-cq-dusk-7`;

// Tri Nguyen: Last chapter of the storybook pages. Crest and name, two link groups and the social coins on parchment, then the credit and copyright lines, then the castle on the lake as a short strip along the bottom.
// Desktop: inside a Screen the footer is the closing page of the book. It fills the screen (--cq-screen-h from Screen), the castle strip keeps the same size it has at the end of /schedule, and the text is centered in the space above it.
// Without a Screen (the var is unset) the min height falls back to auto, so it reads as a normal footer.
// Phone: everything stacks in the middle, with the two link groups side by side.
// Tri Nguyen: dusk is the landing page's look (Figma "Footer (plain)", 481:279 desktop and 486:277 phone): cq-dusk-7 background, cream names and links, role gold headings, muted lilac credits. Only LandingPage passes it, so /schedule and /register keep the parchment footer.
// Tri Nguyen: landscape={false} drops the castle strip for a page that already ends on the castle: /schedule, where the magic road runs into its own finale castle right above the footer.
export default function StoryFooter({
	landscape = true,
	dusk = false,
}: {
	landscape?: boolean;
	dusk?: boolean;
}) {
	const linkClass = dusk ? DUSK_LINK_CLASS : LINK_CLASS;
	return (
		<footer
			className={`relative overflow-hidden lg:flex ${dusk ? "bg-cq-dusk-7 text-cq-cream" : "bg-cq-parchment"} lg:min-h-[var(--cq-screen-h,auto)] lg:flex-col lg:overflow-visible`}
		>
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
						<p className={`font-gotisch text-[34px] font-bold leading-none lg:text-[68px] ${dusk ? "text-cq-cream" : "text-cq-title"}`}>
							{c.hackathonName}
						</p>
					</div>

					<nav
						aria-label="Footer"
						className="grid grid-cols-2 gap-x-12 gap-y-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:gap-x-20"
					>
						{LINK_GROUPS.map((group) => (
							<div key={group.title}>
								{/* Tri Nguyen: A darker gold than cq-gold so the small heading stays readable on parchment. */}
								<h2 className={`font-grenze text-sm font-semibold uppercase tracking-[0.18em] lg:text-base ${dusk ? "text-cq-rolegold" : "text-[#9E6E1A]"}`}>
									{group.title}
								</h2>
								<ul
									className={`mt-3 flex flex-col gap-2 font-grenze text-base font-medium lg:mt-4 lg:gap-2.5 lg:text-xl ${dusk ? "text-cq-cream" : "text-cq-plum"}`}
								>
									{group.links.map((link) => (
										<li key={link.label}>
											<SmartLink
												href={link.href}
												className={linkClass}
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

				<div
					className={`flex flex-col items-center gap-1 text-center font-grenze text-sm lg:gap-1.5 lg:text-base ${dusk ? "text-[#C9C5CF]" : "text-cq-muted"}`}
				>
					<p>
						Created with{" "}
						<SmartLink
							href={EXTERNAL_LINKS.hackkit}
							className={`font-semibold underline ${dusk ? "text-cq-cream" : "text-cq-plum"} ${linkClass}`}
						>
							HackKit
						</SmartLink>
					</p>
					<p>
						{/* Tri Nguyen: Screen readers hear "code and love" instead of the symbols. */}
						Made with{" "}
						<span aria-hidden className="font-semibold">
							&lt;/&gt; &amp;{" "}
							<span className={dusk ? "text-cq-rolegold" : "text-cq-plum"}>
								♥
							</span>
						</span>
						<span className="sr-only">code and love</span> @{" "}
						{c.hackathonName}
					</p>
					<p
						className={`mt-1 font-bold lg:text-lg ${dusk ? "text-cq-cream" : "text-cq-title"}`}
					>
						© {new Date().getFullYear()} {c.hackathonName} · ACM
						UTSA
					</p>
				</div>
			</div>

			{/* Tri Nguyen: The castle strip is 411px tall on the 1440 stage, like the /schedule finale, and does not grow. On desktop the art reaches 20cqw past each side so it meets the window edges when the screen shrinks to fit a short window. */}
			{landscape && (
				<div className="relative aspect-[1440/411] min-h-[150px] w-full shrink-0 lg:min-h-0">
					<div
						aria-hidden
						className="absolute inset-0 lg:inset-x-[-20cqw]"
					>
						<Image
							src={SHARED_ART.finale}
							alt=""
							fill
							sizes="100vw"
							className="object-cover object-bottom"
							style={FADE_IN}
						/>
					</div>
				</div>
			)}
		</footer>
	);
}
