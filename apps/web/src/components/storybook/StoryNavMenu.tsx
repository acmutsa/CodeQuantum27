"use client";

import { useEffect, useId, useState } from "react";
import { usePathname } from "next/navigation";
import { SignOutButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { RSVP_COPY } from "@/components/pass/content";
import { PassIcon } from "@/components/pass/icons";
import { cn } from "@/lib/utils/client/cn";
import { ROUTES } from "./routes";
import type { NavLink } from "./StoryNav";
import ScrollButton from "./ScrollButton";
import SmartLink from "./SmartLink";

type StoryNavMenuProps = {
	links: NavLink[];
	cta: NavLink;
	card?: MenuCard | null;
	// Tri Nguyen: Dusk colors for the landing page (see StoryNav).
	dusk?: boolean;
};

// Tri Nguyen: Class card at the top of the menu for registered hackers (Figma Hackers "Flow / 3"). Built in StoryNav from loadPass.
export type MenuCard = {
	crest: string;
	order: string;
	name: string;
	points: number;
	done: number;
	quests: number;
	// Tri Nguyen: true while the hacker can RSVP but has not (QR locked on /pass); false once RSVPd or when RSVPs are full/closed.
	locked: boolean;
	// Tri Nguyen: true for admins who also registered: their nav button goes to /admin, so the card adds a "My Hacker Pass" row (→ /pass).
	passLink: boolean;
};

// Tri Nguyen: Phone menu (Figma mobile nav hamburger). Opens a panel under the bar, on the parchment, like the bar.
// It closes on Escape, on any link tap, and whenever the route changes so it never stays open on the next page.
// Tapping the button only opens the menu; hackers leave the pass by tapping a regular link. Registered hackers also get the class card and Sign out.
export default function StoryNavMenu({ links, cta, card, dusk }: StoryNavMenuProps) {
	const [isOpen, setIsOpen] = useState(false);
	const panelId = useId();
	const pathname = usePathname();

	useEffect(() => setIsOpen(false), [pathname]);

	useEffect(() => {
		if (!isOpen) return;
		const onKey = (event: KeyboardEvent) => {
			if (event.key === "Escape") setIsOpen(false);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [isOpen]);

	return (
		<div className="lg:hidden">
			<button
				type="button"
				aria-expanded={isOpen}
				aria-controls={panelId}
				aria-label={isOpen ? "Close menu" : "Open menu"}
				onClick={() => setIsOpen((open) => !open)}
				className={cn(
					"flex size-11 flex-col items-center justify-center gap-[5px] rounded-xl border border-[#D9C49A] bg-[#FBF1DC] shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-gold",
					dusk && "border-transparent bg-transparent shadow-none",
				)}
			>
				{[0, 1, 2].map((bar) => (
					<span
						key={bar}
						aria-hidden
						className={cn(
							"h-[2.5px] w-5 rounded-full bg-cq-plum transition-transform duration-200",
							dusk && "bg-cq-cream",
						)}
						style={
							isOpen
								? {
										transform:
											bar === 1
												? "scaleX(0)"
												: `translateY(${bar === 0 ? 7.5 : -7.5}px) rotate(${bar === 0 ? 45 : -45}deg)`,
									}
								: undefined
						}
					/>
				))}
			</button>

			{/* Tri Nguyen: The panel hangs from the menu button's wrapper (StoryNav keeps it relative for the MLH badge), which is only as wide as the button. So it takes the window width minus 12px a side: the wrapper ends 16px from the right edge (the bar's px-4), and -right-1 moves it out to 12px. z-10 keeps it over the MLH badge. */}
			<nav
				id={panelId}
				aria-label="Main"
				hidden={!isOpen}
				className={cn(
					"absolute -right-1 top-full z-10 mt-2 w-[calc(100vw-1.5rem)] rounded-2xl border border-[#D9C49A] bg-cq-parchment p-4 shadow-lg motion-safe:animate-cq-rise",
					dusk && "border-cq-dusk-7 bg-cq-dusk-7",
				)}
			>
				{card && (
					<div className="mb-3 flex flex-col gap-3 rounded-[14px] border-[1.5px] border-cq-gold bg-cq-ink p-3.5">
						<div className="flex items-center gap-3">
							<Image
								src={card.crest}
								alt=""
								width={52}
								height={52}
								className="size-[52px] object-contain"
							/>
							<div className="min-w-0">
								<p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-cq-gold">
									Your class
								</p>
								<p className="font-gotisch text-[22px] font-bold leading-tight text-[#FFFCF4]">
									{card.order}
								</p>
								<p className="text-[13px] text-cq-parchment/80">
									{card.name} · {card.points} points
								</p>
							</div>
						</div>
						{[
							...(card.passLink
								? [
										{
											href: ROUTES.pass,
											icon: "pass" as const,
											label: "My Hacker Pass",
											note: "Your card and check-in QR",
										},
									]
								: []),
							{
								href: ROUTES.passQuests,
								icon: "quests" as const,
								label: "Quest Log",
								note: `${card.done} of ${card.quests} done`,
							},
							{
								href: ROUTES.passLeaderboard,
								icon: "leaderboard" as const,
								label: "Leaderboard",
								note: "See the Orders race",
							},
						].map((item) => (
							<Link
								key={item.href}
								href={item.href}
								onClick={() => setIsOpen(false)}
								className="flex items-center gap-3 rounded-[10px] bg-[#FFFCF4]/10 px-3.5 py-3 text-[#FFFCF4] hover:bg-[#FFFCF4]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-gold"
							>
								<PassIcon
									name={item.icon}
									className="size-5 text-cq-gold"
								/>
								<span className="flex-1">
									<span className="block font-bold">
										{item.label}
									</span>
									<span className="block text-[13px] text-cq-parchment/75">
										{item.note}
									</span>
								</span>
								<span aria-hidden>›</span>
							</Link>
						))}
					</div>
				)}
				<ul className="flex flex-col">
					{links.map((link) => (
						<li key={link.label} onClick={() => setIsOpen(false)}>
							<SmartLink
								href={link.href}
								className={cn(
									"block rounded-lg px-3 py-3 font-grenze text-lg font-medium text-cq-ink hover:bg-cq-sand",
									dusk && "text-cq-cream hover:bg-cq-cream/10",
								)}
							>
								{link.label}
							</SmartLink>
						</li>
					))}
				</ul>
				<div
					className="mt-3 flex justify-center"
					onClick={() => setIsOpen(false)}
				>
					<ScrollButton href={cta.href}>{cta.label}</ScrollButton>
				</div>
				{card?.locked && (
					<p
						className={cn(
							"mt-2 text-center text-sm text-cq-muted",
							dusk && "text-cq-cream/80",
						)}
					>
						{RSVP_COPY.menuLocked}
					</p>
				)}
				{card && (
					<SignOutButton redirectUrl={ROUTES.home}>
						<button
							type="button"
							className={cn(
								"mx-auto mt-3 block rounded-lg px-3 py-2 text-sm font-semibold text-cq-ink hover:bg-cq-sand",
								dusk && "text-cq-cream hover:bg-cq-cream/10",
							)}
						>
							Sign out
						</button>
					</SignOutButton>
				)}
			</nav>
		</div>
	);
}
