"use client";

import {
	ArrowLeft,
	Calendar,
	House,
	Keyboard,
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
	keyboard: Keyboard,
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
			className="group flex min-h-11 items-center gap-3 rounded-xl px-4 text-[15px] font-medium text-[#F3E6CC] hover:bg-[#FFFCF4]/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-gold aria-[current=page]:bg-cq-gold/15 aria-[current=page]:font-bold aria-[current=page]:text-cq-gold"
		>
			<Icon aria-hidden className="size-5 shrink-0" />
			<span className={`inline-block origin-left ${POP_GROUP}`}>
				{link.label}
			</span>
		</Link>
	);
}

// Tri Nguyen: Desktop sidebar links (HallFrame.tsx draws the rest of the sidebar). Client only to mark the active page from the URL.
// Manual check-in and Hackers both open /admin/users, so both rows light up there.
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
			<div className="mt-4 flex flex-col gap-1 border-t border-[#FFFCF4]/10 pt-4">
				{HALL_LINKS.sidebarOut.map((link) => (
					<SideItem key={link.label} link={link} current={false} />
				))}
			</div>
		</nav>
	);
}

// Tri Nguyen: Phone bottom nav, fixed like the pass tabs (components/pass/PassTabs.tsx). The middle Scan link is the raised gold circle.
export function HallBottomNav() {
	const pathname = usePathname();
	return (
		<nav
			aria-label={HALL_COPY.sidebarNav}
			className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-[#D3BC8E] bg-[#FFFCF4] px-2 pb-[max(env(safe-area-inset-bottom),12px)] pt-2 shadow-[0_-4px_14px_rgba(61,35,64,0.08)] lg:hidden"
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
						className="group flex min-h-11 flex-col items-center gap-0.5 text-xs font-medium text-[#A7866A] focus-visible:outline-none aria-[current=page]:font-bold aria-[current=page]:text-cq-ink"
					>
						{raised ? (
							<span className="-mt-8 mb-0.5 flex size-[60px] items-center justify-center rounded-full border-4 border-[#FFFCF4] bg-cq-ink text-cq-gold shadow-[0_6px_14px_rgba(61,35,64,0.3)] ring-2 ring-cq-gold group-focus-visible:ring-4">
								<Icon aria-hidden className="size-7" />
							</span>
						) : (
							<Icon
								aria-hidden
								className="size-[22px] rounded-sm group-focus-visible:ring-2 group-focus-visible:ring-cq-gold"
							/>
						)}
						<span
							className={`inline-block origin-bottom ${POP_GROUP} ${raised ? "font-bold text-cq-ink" : ""}`}
						>
							{link.label}
						</span>
						<span className="h-[3px] w-[22px] rounded-full group-aria-[current=page]:bg-cq-gold" />
					</Link>
				);
			})}
		</nav>
	);
}
