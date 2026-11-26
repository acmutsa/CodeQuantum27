import c from "config";
import Image from "next/image";
import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { getUser } from "db/functions";
import { EXTERNAL_LINKS, ROUTES } from "./routes";
import ScrollButton from "./ScrollButton";
import SmartLink from "./SmartLink";
import StoryNavMenu from "./StoryNavMenu";

export type NavLink = { label: string; href: string };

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
};

// Tri Nguyen: Storybook navbar for the landing, organizers, schedule, and register pages.
// The button says "Apply now" (goes to /register, which sends signed out visitors to sign up first). Hackers who already registered see "Dashboard" instead.
export default async function StoryNav({ current }: StoryNavProps) {
	const { userId } = await auth();
	const isRegistered = userId ? Boolean(await getUser(userId)) : false;
	const cta = isRegistered
		? { label: "Dashboard", href: "/dash" }
		: { label: "Apply now", href: ROUTES.register };

	return (
		<header className="sticky top-0 z-40 h-16 border-b border-[#D9C49A] bg-cq-parchment/[0.82] backdrop-blur-[4px] lg:h-[72px]">
			<div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 lg:px-12">
				<Link
					href={ROUTES.home}
					className="flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-gold"
				>
					<Image
						src={c.icon.sm}
						alt=""
						width={36}
						height={36}
						className="size-8 rounded-lg lg:size-9"
					/>
					<span className="font-gotisch text-[22px] font-bold text-cq-title lg:text-[26px]">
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
							className="font-grenze text-[19px] font-medium text-cq-muted transition-colors hover:text-cq-plum aria-[current=page]:font-semibold aria-[current=page]:text-cq-plum"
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

				<StoryNavMenu links={NAV_LINKS} cta={cta} />
			</div>
		</header>
	);
}
