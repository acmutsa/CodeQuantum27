import c from "config";
import Image from "next/image";
import { NIGHT_ART, SHARED_ART } from "./assets";
import NightStars from "./NightStars";
import { EXTERNAL_LINKS, ROUTES } from "./routes";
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

const LINK_CLASS =
	"rounded-sm underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-gold focus-visible:ring-offset-2";

// Tri Nguyen: Colors per look. day is ink on parchment. night (/organizers) is parchment and moon gold on the cq-ink of the night nav; every pair passes WCAG AA.
// heading is a darker gold than cq-gold on parchment so the small heading stays readable there.
const TONES = {
	day: {
		bg: "bg-cq-parchment",
		heading: "text-[#9E6E1A]",
		link: "text-cq-plum hover:text-cq-title focus-visible:ring-offset-cq-parchment",
		accent: "text-cq-plum",
		strong: "text-cq-title",
		muted: "text-cq-muted",
	},
	night: {
		bg: "bg-cq-ink",
		heading: "text-cq-gold",
		link: "text-cq-parchment hover:text-cq-moon focus-visible:ring-offset-cq-ink",
		accent: "text-cq-moon",
		strong: "text-cq-moon",
		muted: "text-cq-parchment/80",
	},
};

// Tri Nguyen: Last chapter of the storybook pages. Crest and name, two link groups and the social coins on parchment, then the credit and copyright lines, then the castle on the lake as a short strip along the bottom.
// Desktop: inside a Screen the footer is the closing page of the book. It fills the screen (--cq-screen-h from Screen), the castle strip keeps the same size it has at the end of /schedule, and the text is centered in the space above it.
// Without a Screen (the var is unset) the min height falls back to auto, so it reads as a normal footer.
// Phone: everything stacks in the middle, with the two link groups side by side.
// Tri Nguyen: night swaps in the dark text area, the night castle, a few stars and a warm glow in the castle windows (no moon, the header already has one). Only /organizers uses it, the landing page keeps the day footer.
export default function StoryFooter({ night = false }: { night?: boolean }) {
	const tone = TONES[night ? "night" : "day"];
	const linkClass = `${LINK_CLASS} ${tone.link}`;
	return (
		<footer
			className={`relative overflow-hidden ${tone.bg} lg:flex lg:min-h-[var(--cq-screen-h,auto)] lg:flex-col lg:overflow-visible`}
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
						<p
							className={`font-gotisch text-[34px] font-bold leading-none lg:text-[68px] ${tone.strong}`}
						>
							{c.hackathonName}
						</p>
					</div>

					<nav
						aria-label="Footer"
						className="grid grid-cols-2 gap-x-12 gap-y-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:gap-x-20"
					>
						{LINK_GROUPS.map((group) => (
							<div key={group.title}>
								<h2
									className={`font-grenze text-sm font-semibold uppercase tracking-[0.18em] lg:text-base ${tone.heading}`}
								>
									{group.title}
								</h2>
								<ul className="mt-3 flex flex-col gap-2 font-grenze text-base font-medium lg:mt-4 lg:gap-2.5 lg:text-xl">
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
					className={`flex flex-col items-center gap-1 text-center font-grenze text-sm lg:gap-1.5 lg:text-base ${tone.muted}`}
				>
					<p>
						Created with{" "}
						<SmartLink
							href={EXTERNAL_LINKS.hackkit}
							className={`font-semibold underline ${linkClass}`}
						>
							HackKit
						</SmartLink>
					</p>
					<p>
						{/* Tri Nguyen: Screen readers hear "code and love" instead of the symbols. */}
						Made with{" "}
						<span aria-hidden className="font-semibold">
							&lt;/&gt; &amp;{" "}
							<span className={tone.accent}>♥</span>
						</span>
						<span className="sr-only">code and love</span> @{" "}
						{c.hackathonName}
					</p>
					<p className={`mt-1 font-bold lg:text-lg ${tone.strong}`}>
						© {new Date().getFullYear()} {c.hackathonName} · ACM
						UTSA
					</p>
				</div>
			</div>

			{/* Tri Nguyen: The castle strip is 411px tall on the 1440 stage, like the /schedule finale, and does not grow. On desktop the art reaches 20cqw past each side so it meets the window edges when the screen shrinks to fit a short window. */}
			<div className="relative aspect-[1440/411] min-h-[150px] w-full shrink-0 lg:min-h-0">
				<div
					aria-hidden
					className="absolute inset-0 lg:inset-x-[-20cqw]"
				>
					<Image
						src={night ? NIGHT_ART.finale : SHARED_ART.finale}
						alt=""
						fill
						sizes="100vw"
						className="object-cover object-bottom"
						style={{
							maskImage:
								"linear-gradient(to bottom, transparent, black 22%)",
							WebkitMaskImage:
								"linear-gradient(to bottom, transparent, black 22%)",
						}}
					/>
					{night && (
						<>
							{/* Tri Nguyen: Soft gold light over the castle windows (the castle sits about 57% across the desktop strip). */}
							<div className="absolute left-[57%] top-[46%] h-[44%] w-[34%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(246,200,92,0.45),rgba(246,200,92,0.18)_55%,rgba(246,200,92,0))]" />
							{/* Tri Nguyen: Stars stay in the sky band of the strip, above the castle line and well clear of the footer text. */}
							<NightStars
								count={8}
								seed={7}
								maxSize={22}
								className="inset-x-[20cqw] top-[24%] hidden h-[30%] lg:block"
							/>
							<NightStars
								count={5}
								seed={7}
								maxSize={16}
								phoneShare={1}
								className="inset-x-0 top-[26%] h-[26%] lg:hidden"
							/>
						</>
					)}
				</div>
			</div>
		</footer>
	);
}
