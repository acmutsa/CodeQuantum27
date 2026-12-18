import c from "config";
import Image from "next/image";
import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import MLHBadge from "@/components/landing/MLHBadge";
import { getKeeper } from "@/components/hall/load";
import { loadPass, loadRsvp } from "@/components/pass/load";
import { isUserAdmin } from "@/lib/utils/server/admin";
import { POP, POP_GROUP } from "./pop";
import { EXTERNAL_LINKS, ROUTES } from "./routes";
import ScrollButton from "./ScrollButton";
import SmartLink from "./SmartLink";
import StoryNavMenu from "./StoryNavMenu";

export type NavLink = { label: string; href: string };

// Tri Nguyen: Colors of the parchment bar. The gold hover glow comes from POP_GROUP and POP.
const BAR = "border-[#D9C49A] bg-cq-parchment/[0.82] backdrop-blur-[4px]";
const WORD =
	"text-cq-title group-hover:text-cq-plum group-focus-visible:text-cq-plum";
const LINK =
	"text-cq-muted hover:text-cq-plum focus-visible:text-cq-plum aria-[current=page]:text-cq-plum";
// Tri Nguyen: Dusk version of the same three (Figma Dusk v2 nav, 481:34 desktop and 486:17 phone): a translucent cq-dusk-7 bar with cream words that turn role gold on hover.
const DUSK_BAR = "border-cq-dusk-7 bg-cq-dusk-7/[0.82] backdrop-blur-[4px]";
const DUSK_WORD =
	"text-cq-cream group-hover:text-cq-rolegold group-focus-visible:text-cq-rolegold";
const DUSK_LINK =
	"text-cq-cream hover:text-cq-rolegold focus-visible:text-cq-rolegold aria-[current=page]:text-cq-rolegold";

// Tri Nguyen: Top links from the Figma nav. Section links jump to anchors on the landing page, so they work from any page.
export const NAV_LINKS: NavLink[] = [
	{ label: "About", href: ROUTES.about },
	{ label: "Schedule", href: ROUTES.schedule },
	{ label: "Sponsors", href: ROUTES.patrons },
	{ label: "FAQ", href: ROUTES.faq },
	{ label: "Discord", href: EXTERNAL_LINKS.discord },
];

type StoryNavProps = {
	// Tri Nguyen: Route of the current page, used to mark its link with aria-current.
	current?: string;
	// Tri Nguyen: Hang the MLH trust badge under the button (landing and schedule pages).
	mlhBadge?: boolean;
	// Tri Nguyen: Dusk colors instead of parchment (landing page only). Layout and behavior stay the same.
	dusk?: boolean;
};

// Tri Nguyen: Storybook navbar for the landing, schedule, and register pages.
// It sits at the top of the page and scrolls away with it (not sticky). relative keeps the phone menu panel anchored under the bar.
// The button has three cases:
// - admins (keepers) see "Keeper's Hall" (/admin). If they also registered, the phone menu keeps their class card and adds a "My Hacker Pass" row.
// - registered hackers see "Hacker Pass" (/pass), and their phone menu opens with a class card (loadPass, shared with the pass tabs, so a /pass page does not read the database twice).
// - everyone else sees "Apply now" (/register, which sends signed out visitors to sign up first).
export default async function StoryNav({
	current,
	mlhBadge = false,
	dusk = false,
}: StoryNavProps) {
	const { userId } = await auth();
	// Tri Nguyen: loadPass already reads the user row with its role, so admin status comes from it. Only an account with no pass falls back to getKeeper (cached, shared with the /admin layout). Not run in parallel: both would read the same row.
	const pass = userId ? await loadPass(userId) : null;
	const isKeeper = pass
		? isUserAdmin(pass.hacker)
		: userId
			? !!(await getKeeper(userId)).keeper
			: false;
	// Tri Nguyen: Only hackers who haven't RSVP'd pay for the RSVP reads (load.ts loadRsvp); the menu note shows only while RSVPs are open.
	const rsvp = pass && !pass.hacker.isRSVPed ? await loadRsvp(false) : null;
	const cta = isKeeper
		? { label: "Keeper's Hall", href: ROUTES.admin }
		: pass
			? { label: "Hacker Pass", href: ROUTES.pass }
			: { label: "Apply now", href: ROUTES.register };
	// Tri Nguyen: Only these few fields go to the client menu, never the full hacker record.
	const card = pass && {
		crest: pass.hackerClass.crest,
		order: pass.hackerClass.order,
		name: `${pass.hacker.firstName} ${pass.hacker.lastName}`,
		points: pass.points,
		done: pass.done,
		quests: pass.quests.length,
		locked: rsvp?.state === "open",
		passLink: isKeeper,
	};

	return (
		<header className={`relative z-40 h-16 border-b lg:h-[72px] ${dusk ? DUSK_BAR : BAR}`}>
			<div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 lg:px-12">
				{/* Tri Nguyen: The wordmark and nav words pop out on hover or keyboard focus. They lift, grow a little, and get a soft gold glow so they stand off the parchment. Only transform changes, so the row never shifts, and with reduced motion only the color and glow change. */}
				<Link
					href={ROUTES.home}
					className="group flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-gold"
				>
					<Image
						src={c.icon.sm}
						alt=""
						width={36}
						height={36}
						className="size-8 transition-transform duration-200 ease-out motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:-rotate-6 motion-safe:group-focus-visible:-translate-y-0.5 motion-safe:group-focus-visible:-rotate-6 lg:size-9"
					/>
					<span
						className={`inline-block origin-bottom-left font-gotisch text-[22px] font-bold ${POP_GROUP} lg:text-[26px] ${dusk ? DUSK_WORD : WORD}`}
					>
						{c.hackathonName}
					</span>
				</Link>

				<nav
					aria-label="Main"
					className="hidden items-center gap-9 lg:flex"
				>
					{NAV_LINKS.map((link) => (
						<SmartLink
							key={link.label}
							href={link.href}
							ariaCurrent={
								current === link.href ? "page" : undefined
							}
							className={`inline-block origin-bottom rounded-sm font-grenze text-[19px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-gold aria-[current=page]:font-semibold ${POP} ${dusk ? DUSK_LINK : LINK}`}
						>
							{link.label}
						</SmartLink>
					))}
				</nav>

				{/* Tri Nguyen: The button (desktop) or the menu button (phones) fills the bar's height, so the MLH badge hangs from the bar's bottom edge, centered under it. The header is z-40, above every page section. */}
				<div className="relative flex items-center self-stretch">
					<ScrollButton
						href={cta.href}
						ariaCurrent={current === cta.href ? "page" : undefined}
						className="hidden lg:inline-flex"
					>
						{cta.label}
					</ScrollButton>

					<StoryNavMenu
						links={NAV_LINKS}
						cta={cta}
						card={card}
						dusk={dusk}
					/>
					{mlhBadge && (
						<MLHBadge className="absolute left-1/2 top-full -translate-x-1/2" />
					)}
				</div>
			</div>
		</header>
	);
}
