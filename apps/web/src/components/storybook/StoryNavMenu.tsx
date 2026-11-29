"use client";

import { useEffect, useId, useState } from "react";
import { usePathname } from "next/navigation";
import type { NavLink, NavTone } from "./StoryNav";
import ScrollButton from "./ScrollButton";
import SmartLink from "./SmartLink";

type StoryNavMenuProps = {
	links: NavLink[];
	cta: NavLink;
	tone: NavTone;
};

// Tri Nguyen: Button and panel colors follow the bar (night only on /organizers).
const TONES = {
	day: {
		button: "border-[#D9C49A] bg-[#FBF1DC]",
		panel: "border-[#D9C49A] bg-cq-parchment",
		bars: "bg-cq-plum",
		link: "text-cq-ink hover:bg-cq-sand",
	},
	night: {
		button: "border-cq-gold/40 bg-cq-ink",
		panel: "border-cq-gold/40 bg-cq-ink",
		bars: "bg-cq-moon",
		link: "text-cq-parchment hover:bg-cq-parchment/10",
	},
} satisfies Record<NavTone, Record<string, string>>;

// Tri Nguyen: Phone menu (Figma mobile nav hamburger). Opens a panel under the bar, in the bar's tone.
// It closes on Escape, on any link tap, and whenever the route changes so it never stays open on the next page.
export default function StoryNavMenu({ links, cta, tone }: StoryNavMenuProps) {
	const colors = TONES[tone];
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
				className={`flex size-11 flex-col items-center justify-center gap-[5px] rounded-xl border shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-gold ${colors.button}`}
			>
				{[0, 1, 2].map((bar) => (
					<span
						key={bar}
						aria-hidden
						className={`h-[2.5px] w-5 rounded-full transition-transform duration-200 ${colors.bars}`}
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

			<nav
				id={panelId}
				aria-label="Main"
				hidden={!isOpen}
				className={`absolute inset-x-3 top-full mt-2 rounded-2xl border p-4 shadow-lg motion-safe:animate-cq-rise ${colors.panel}`}
			>
				<ul className="flex flex-col">
					{links.map((link) => (
						<li key={link.label} onClick={() => setIsOpen(false)}>
							<SmartLink
								href={link.href}
								className={`block rounded-lg px-3 py-3 font-grenze text-lg font-medium ${colors.link}`}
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
			</nav>
		</div>
	);
}
