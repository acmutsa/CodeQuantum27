import c from "config";
import Image from "next/image";
import { cn } from "@/lib/utils/client/cn";
import { NIGHT_ART, SHARED_ART } from "./assets";
import CloudBank from "./CloudBank";
import NightStars from "./NightStars";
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

// Tri Nguyen: The day finale has open sky at the top, so it fades in from the parchment.
const FADE_IN = {
	maskImage: "linear-gradient(to bottom, transparent, black 22%)",
	WebkitMaskImage: "linear-gradient(to bottom, transparent, black 22%)",
};

// Tri Nguyen: Footer links pop like the nav (pop.ts), growing from their left edge so the columns stay lined up.
const LINK_CLASS = `inline-block origin-left rounded-sm underline-offset-4 hover:text-cq-title hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cq-parchment ${POP}`;

// Tri Nguyen: Last chapter of the storybook pages. Crest and name, two link groups and the social coins on parchment, then the credit and copyright lines, then the castle on the lake as a short strip along the bottom.
// Desktop: inside a Screen the footer is the closing page of the book. It fills the screen (--cq-screen-h from Screen), the castle strip keeps the same size it has at the end of /schedule, and the text is centered in the space above it.
// Without a Screen (the var is unset) the min height falls back to auto, so it reads as a normal footer.
// Phone: everything stacks in the middle, with the two link groups side by side.
// Tri Nguyen: night keeps the parchment text area and swaps in the night castle, a few stars and a warm glow in the castle windows (no moon, the header already has one). Only /organizers uses it, the landing page keeps the day footer.
// Tri Nguyen: landscape={false} drops the castle strip for a page that already ends on the castle: /schedule, where the magic road runs into its own finale castle right above the footer.
export default function StoryFooter({
	night = false,
	landscape = true,
}: {
	night?: boolean;
	landscape?: boolean;
}) {
	return (
		<footer className="relative overflow-hidden bg-cq-parchment lg:flex lg:min-h-[var(--cq-screen-h,auto)] lg:flex-col lg:overflow-visible">
			<div
				className={cn(
					"relative z-10 flex flex-col items-center gap-9 px-5 pb-6 pt-12 lg:flex-auto lg:justify-center lg:gap-12 lg:px-[120px] lg:pb-6 lg:pt-20",
					night && "pb-12 lg:pb-[112px]",
				)}
			>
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
						<p className="font-gotisch text-[34px] font-bold leading-none text-cq-title lg:text-[68px]">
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
								<h2 className="font-grenze text-sm font-semibold uppercase tracking-[0.18em] text-[#9E6E1A] lg:text-base">
									{group.title}
								</h2>
								<ul className="mt-3 flex flex-col gap-2 font-grenze text-base font-medium text-cq-plum lg:mt-4 lg:gap-2.5 lg:text-xl">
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

				<div className="flex flex-col items-center gap-1 text-center font-grenze text-sm text-cq-muted lg:gap-1.5 lg:text-base">
					<p>
						Created with{" "}
						<SmartLink
							href={EXTERNAL_LINKS.hackkit}
							className={`font-semibold text-cq-plum underline ${LINK_CLASS}`}
						>
							HackKit
						</SmartLink>
					</p>
					<p>
						{/* Tri Nguyen: Screen readers hear "code and love" instead of the symbols. */}
						Made with{" "}
						<span aria-hidden className="font-semibold">
							&lt;/&gt; &amp;{" "}
							<span className="text-cq-plum">♥</span>
						</span>
						<span className="sr-only">code and love</span> @{" "}
						{c.hackathonName}
					</p>
					<p className="mt-1 font-bold text-cq-title lg:text-lg">
						© {new Date().getFullYear()} {c.hackathonName} · ACM
						UTSA
					</p>
				</div>
			</div>

			{/* Tri Nguyen: The castle strip is 411px tall on the 1440 stage, like the /schedule finale, and does not grow. On desktop the art reaches 20cqw past each side so it meets the window edges when the screen shrinks to fit a short window.
			The night peaks and castle flag nearly touch the top of the art, so the night strip is not faded in: its own sky meets the parchment at a thin ink line. It is anchored to the top so a wide bleed trims foreground trees, not the peaks. */}
			{landscape && (
				<div className="relative aspect-[1440/411] min-h-[150px] w-full shrink-0 lg:min-h-0">
					<div
						aria-hidden
						className={cn(
							"absolute inset-0 lg:inset-x-[-20cqw]",
							night && "border-t-2 border-cq-ink",
						)}
					>
						<Image
							src={night ? NIGHT_ART.finale : SHARED_ART.finale}
							alt=""
							fill
							sizes="100vw"
							className={cn(
								"object-cover",
								night ? "object-top" : "object-bottom",
							)}
							style={night ? undefined : FADE_IN}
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
					{/* Tri Nguyen: Night only: a dark cloud band floating on the strip's inked top edge. Moving it down 53% puts the edge at 47% of the band, just inside its solid part (as high as it can go, to lift the lower clouds off the castle flag), so no inked line shows between the clouds; the band rises into the room the text area leaves (pb-12, lg:pb-[112px]).
				Desktop: the band slides 60cqw right so the shallow dip where two mirrored copies meet lands over the castle (about 58cqw), keeping the flag clear of the lower clouds. */}
					{night && (
						<CloudBank
							night
							className="bottom-full translate-y-[53%] lg:translate-x-[60cqw] lg:translate-y-[53%]"
						/>
					)}
				</div>
			)}
		</footer>
	);
}
