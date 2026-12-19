"use client";

import { SignOutButton } from "@clerk/nextjs";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { POP, POP_GROUP } from "@/components/storybook/pop";
import { ROUTES } from "@/components/storybook/routes";
import { PASS_COPY } from "./content";
import { PassIcon, type PassIconName } from "./icons";

// Tri Nguyen: The four pass tabs (Figma "Signed in · Dusk v2"), one per route in app/pass/(tabs). short is the phone label, label the desktop one.
const TABS: { href: string; icon: PassIconName; short: string; label: string }[] =
	[
		{ href: ROUTES.pass, icon: "pass", short: "Pass", label: "Hacker Pass" },
		{ href: ROUTES.passQuests, icon: "quests", short: "Quests", label: "Quest Log" },
		{ href: ROUTES.passLeaderboard, icon: "leaderboard", short: "Ranks", label: "Leaderboard" },
		{ href: ROUTES.passPoints, icon: "points", short: "Points", label: "Points" },
	];

// Tri Nguyen: Phones get a fixed bottom bar, desktop a row under StoryNav with Sign out on the right (the desktop nav has no menu).
// Client only to mark the active tab from the URL (usePathname).
export default function PassTabs() {
	const pathname = usePathname();

	return (
		<>
			<nav
				aria-label="Hacker Pass"
				className="relative z-30 hidden h-[52px] items-end justify-center gap-2 border-b border-cq-rolegold/25 bg-cq-dusk-7/45 lg:flex"
			>
				{TABS.map((tab) => (
					<Link
						key={tab.href}
						href={tab.href}
						aria-current={pathname === tab.href ? "page" : undefined}
						className="group border-b-[3px] border-transparent px-[18px] pb-3 pt-2.5 text-[17px] font-medium text-cq-cream/75 hover:text-cq-cream focus-visible:outline-none aria-[current=page]:border-cq-rolegold aria-[current=page]:font-bold aria-[current=page]:text-cq-rolegold"
					>
						{/* Tri Nguyen: Only the label pops (pop.ts), so the active underline stays on the row line. */}
						<span className={`flex origin-bottom items-center gap-2 rounded-sm group-focus-visible:ring-2 group-focus-visible:ring-cq-rolegold ${POP_GROUP}`}>
							<PassIcon name={tab.icon} className="size-[18px]" />
							{tab.label}
						</span>
					</Link>
				))}
				{/* Tri Nguyen: The wrapper holds the position so the button's own transform is free for the pop. */}
				<div className="absolute right-12 top-1/2 -translate-y-1/2">
					<SignOutButton redirectUrl={ROUTES.home}>
						<button
							type="button"
							className={`origin-bottom rounded-sm text-sm font-semibold text-cq-cream/75 hover:text-cq-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-rolegold ${POP}`}
						>
							{PASS_COPY.signOut}
						</button>
					</SignOutButton>
				</div>
			</nav>

			<nav
				aria-label="Hacker Pass"
				className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-4 border-t border-cq-rolegold/30 bg-cq-night px-3 pb-[max(env(safe-area-inset-bottom),12px)] pt-2 lg:hidden"
			>
				{TABS.map((tab) => (
					<Link
						key={tab.href}
						href={tab.href}
						aria-current={pathname === tab.href ? "page" : undefined}
						className="group flex min-h-11 flex-col items-center gap-0.5 text-xs font-medium text-cq-cream/60 aria-[current=page]:font-bold aria-[current=page]:text-cq-rolegold"
					>
						<span className="h-[3px] w-[26px] rounded-full group-aria-[current=page]:bg-cq-rolegold" />
						<span className={`flex origin-bottom flex-col items-center gap-0.5 ${POP_GROUP}`}>
							<PassIcon name={tab.icon} />
							{tab.short}
						</span>
					</Link>
				))}
			</nav>
		</>
	);
}
