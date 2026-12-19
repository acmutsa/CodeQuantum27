"use client";

import {
	ArrowLeft,
	Calendar,
	House,
	type LucideIcon,
	QrCode,
	Settings,
	Shield,
	Star,
	Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { POP_GROUP } from "@/components/storybook/pop";
import {
	HALL_COPY,
	HALL_LINKS,
	HALL_ROUTES,
	type HallIcon,
	type HallLink,
} from "./content";

const ICONS: Record<HallIcon, LucideIcon> = {
	house: House,
	qr: QrCode,
	users: Users,
	star: Star,
	calendar: Calendar,
	shield: Shield,
	settings: Settings,
	back: ArrowLeft,
};

// Tri Nguyen: A link is current on its own page and the pages under it (/admin/users/[slug] marks Hackers).
// The Hall link (/admin) only matches exactly, so it is not lit on every tool page. The Points anchor (/admin#top-questers) never matches a path.
function isCurrent(pathname: string, href: string) {
	return (
		pathname === href ||
		(href !== HALL_ROUTES.hall && pathname.startsWith(`${href}/`))
	);
}

// Tri Nguyen: One sidebar row (desktop). Only the label pops (pop.ts) so the active background stays put.
function SideItem({ link, current }: { link: HallLink; current: boolean }) {
	const Icon = ICONS[link.icon];
	return (
		<Link
			href={link.href}
			aria-current={current ? "page" : undefined}
			className="group relative flex min-h-11 items-center gap-3 rounded-xl px-4 text-[15px] font-medium text-cq-cream/80 hover:bg-cq-cream/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-rolegold aria-[current=page]:bg-cq-rolegold/15 aria-[current=page]:font-bold aria-[current=page]:text-cq-rolegold"
		>
			{/* Tri Nguyen: 3px gold bar on the left edge of the current row (Figma "Signed in · Dusk v2" Hall sidebar). */}
			<span className="absolute inset-y-2 left-0 w-[3px] rounded-full group-aria-[current=page]:bg-cq-rolegold" />
			<Icon aria-hidden className="size-5 shrink-0" />
			<span className={`inline-block origin-left ${POP_GROUP}`}>
				{link.label}
			</span>
		</Link>
	);
}

// Tri Nguyen: Desktop sidebar links (HallFrame.tsx draws the rest of the sidebar). Client only to mark the active page from the URL.
export function HallSideNav() {
	const pathname = usePathname();
	return (
		<nav
			aria-label={HALL_COPY.sidebarNav}
			className="flex flex-1 flex-col gap-1"
		>
			{HALL_LINKS.sidebar.map((link) => (
				<SideItem
					key={link.label}
					link={link}
					current={isCurrent(pathname, link.href)}
				/>
			))}
			<div className="mt-4 flex flex-col gap-1 border-t border-cq-rolegold/15 pt-4">
				{HALL_LINKS.sidebarOut.map((link) => (
					<SideItem key={link.label} link={link} current={false} />
				))}
			</div>
		</nav>
	);
}

// Tri Nguyen: Phone bottom nav on a night bar, fixed like the pass tabs (components/pass/PassTabs.tsx). The middle Scan link is the raised gold circle.
export function HallBottomNav() {
	const pathname = usePathname();
	return (
		<nav
			aria-label={HALL_COPY.sidebarNav}
			className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-cq-rolegold/30 bg-cq-night px-2 pb-[max(env(safe-area-inset-bottom),12px)] pt-2 shadow-[0_-4px_14px_rgba(46,43,76,0.3)] lg:hidden"
		>
			{HALL_LINKS.bar.map((link, index) => {
				const Icon = ICONS[link.icon];
				const raised = index === 2;
				return (
					<Link
						key={link.label}
						href={link.href}
						aria-current={
							isCurrent(pathname, link.href) ? "page" : undefined
						}
						className="group flex min-h-11 flex-col items-center gap-0.5 text-xs font-medium text-cq-cream/60 focus-visible:outline-none aria-[current=page]:font-bold aria-[current=page]:text-cq-rolegold"
					>
						{raised ? (
							<span className="-mt-8 mb-0.5 flex size-[60px] items-center justify-center rounded-full border-4 border-cq-night bg-cq-rolegold text-cq-dusk-7 shadow-[0_6px_14px_rgba(46,43,76,0.4)] group-focus-visible:ring-4 group-focus-visible:ring-cq-rolegold">
								<Icon aria-hidden className="size-7" />
							</span>
						) : (
							<Icon
								aria-hidden
								className="size-[22px] rounded-sm group-focus-visible:ring-2 group-focus-visible:ring-cq-rolegold"
							/>
						)}
						<span
							className={`inline-block origin-bottom ${POP_GROUP} ${raised ? "font-bold text-cq-rolegold" : ""}`}
						>
							{link.label}
						</span>
						<span className="h-[3px] w-[22px] rounded-full group-aria-[current=page]:bg-cq-rolegold" />
					</Link>
				);
			})}
		</nav>
	);
}
