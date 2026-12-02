import c from "config";
import Image from "next/image";
import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { loadPass } from "@/components/pass/load";
import { EXTERNAL_LINKS, ROUTES } from "./routes";
import ScrollButton from "./ScrollButton";
import SmartLink from "./SmartLink";
import StoryNavMenu from "./StoryNavMenu";

export type NavLink = { label: string; href: string };
export type NavTone = "day" | "night";

// Tri Nguyen: Colors per tone. day is the parchment bar; night is the dark plum bar of /organizers so it matches the night sky (parchment and moon gold text on cq-ink pass WCAG AA by far).
// The gold hover glow is the same on both.
const TONES = {
	day: {
		bar: "border-[#D9C49A] bg-cq-parchment/[0.82] backdrop-blur-[4px]",
		word: "text-cq-title group-hover:text-cq-plum group-focus-visible:text-cq-plum",
		link: "text-cq-muted hover:text-cq-plum focus-visible:text-cq-plum aria-[current=page]:text-cq-plum",
	},
	night: {
		bar: "border-cq-gold/40 bg-cq-ink",
		word: "text-cq-parchment group-hover:text-cq-moon group-focus-visible:text-cq-moon",
		link: "text-cq-parchment/90 hover:text-cq-moon focus-visible:text-cq-moon aria-[current=page]:text-cq-moon",
	},
} satisfies Record<NavTone, Record<string, string>>;

// Tri Nguyen: Top links from the Figma nav. Section links jump to anchors on the landing page, so they work from any page.
export const NAV_LINKS: NavLink[] = [
	{ label: "About", href: ROUTES.about },
	{ label: "Schedule", href: ROUTES.schedule },
	{ label: "Patrons", href: ROUTES.patrons },
	{ label: "FAQ", href: ROUTES.faq },
	{ label: "Discord", href: EXTERNAL_LINKS.discord },
];

type StoryNavProps = {
	// Tri Nguyen: Route of the current page, used to mark its link with aria-current.
	current?: string;
	// Tri Nguyen: "night" only on /organizers. Every other page keeps the default parchment bar.
	tone?: NavTone;
};

// Tri Nguyen: Storybook navbar for the landing, organizers, schedule, and register pages.
// It sits at the top of the page and scrolls away with it (not sticky). relative keeps the phone menu panel anchored under the bar.
// The button says "Apply now" (goes to /register, which sends signed out visitors to sign up first). Registered hackers see "Hacker Pass" (/pass) instead,
// and their phone menu opens with a class card (loadPass, shared with the pass tabs, so a /pass page does not read the database twice).
export default async function StoryNav({
	current,
	tone = "day",
}: StoryNavProps) {
	const { userId } = await auth();
	const pass = userId ? await loadPass(userId) : null;
	const cta = pass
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
	};

	const colors = TONES[tone];

	return (
		<header
			className={`relative z-40 h-16 border-b lg:h-[72px] ${colors.bar}`}
		>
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
						className={`inline-block origin-bottom-left font-gotisch text-[22px] font-bold transition-[transform,color,text-shadow] duration-200 ease-out group-hover:[text-shadow:0_2px_0_rgba(215,163,61,0.4),0_0_12px_rgba(215,163,61,0.3)] group-focus-visible:[text-shadow:0_2px_0_rgba(215,163,61,0.4),0_0_12px_rgba(215,163,61,0.3)] motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:scale-110 motion-safe:group-focus-visible:-translate-y-0.5 motion-safe:group-focus-visible:scale-110 lg:text-[26px] ${colors.word}`}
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
							className={`inline-block origin-bottom rounded-sm font-grenze text-[19px] font-medium transition-[transform,color,text-shadow] duration-200 ease-out hover:[text-shadow:0_2px_0_rgba(215,163,61,0.4),0_0_12px_rgba(215,163,61,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-gold focus-visible:[text-shadow:0_2px_0_rgba(215,163,61,0.4),0_0_12px_rgba(215,163,61,0.3)] aria-[current=page]:font-semibold motion-safe:hover:-translate-y-0.5 motion-safe:hover:scale-110 motion-safe:focus-visible:-translate-y-0.5 motion-safe:focus-visible:scale-110 ${colors.link}`}
						>
							{link.label}
						</SmartLink>
					))}
				</nav>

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
					tone={tone}
					card={card}
				/>
			</div>
		</header>
	);
}
