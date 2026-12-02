"use client";

import { useEffect } from "react";

// Tri Nguyen: Turns on one-screen-at-a-time snapping (html.cq-snap in globals.css) while this page is open, and off again when you navigate away, so /schedule and /register keep normal scrolling.
// snap={false} (/organizers, one continuous page) skips the snapping and only keeps the re-align below.
// It also re-aligns a #hash link (like /#faq) once every Screen has set its exact zoom: the browser jumps to the anchor before that, and the screens above can still change height.
// Snapping pages (the landing page) never keep a #hash: links scroll to their section with the address left at /, and a refresh always starts back at the hero (see keepAddressClean).
export default function SnapSwitch({ snap }: { snap: boolean }) {
	useEffect(() => {
		const html = document.documentElement;
		if (snap) html.classList.add("cq-snap");
		const release = snap ? keepAddressClean() : undefined;

		// Tri Nguyen: Two frames: Screen effects run, then their new zoom is laid out.
		let frame = requestAnimationFrame(() => {
			frame = requestAnimationFrame(() => {
				const id = decodeURIComponent(location.hash.slice(1));
				const target = id && document.getElementById(id);
				if (target)
					target.scrollIntoView({
						block: "start",
						behavior: "instant",
					});
				// Tri Nguyen: Arrived from another page through /#faq: now that we are there, drop the hash so a refresh goes to the top.
				if (snap && location.hash) setHash("");
			});
		});

		return () => {
			cancelAnimationFrame(frame);
			release?.();
			html.classList.remove("cq-snap");
		};
	}, [snap]);

	return null;
}

// Tri Nguyen: Swaps the hash without a new history entry. history.state is passed back unchanged so the Next.js router keeps its own entry.
function setHash(hash: string) {
	history.replaceState(
		history.state,
		"",
		location.pathname + location.search + hash,
	);
}

// Tri Nguyen: Landing page only.
// 1. In-page links (the nav's /#about, /#faq ...) scroll to their section themselves, so the address stays / instead of /#about. Clicks with a modifier key or a new-tab target are left alone.
// 2. Manual scroll restoration, so a refresh opens at the top (the hero) instead of where the page was. It only applies to this history entry, so /schedule and every other page keep the browser's normal refresh.
// Returns the cleanup that undoes both.
function keepAddressClean() {
	const onClick = (event: MouseEvent) => {
		if (
			event.defaultPrevented ||
			event.button !== 0 ||
			event.metaKey ||
			event.ctrlKey ||
			event.shiftKey ||
			event.altKey
		)
			return;
		const link = (event.target as Element).closest?.("a[href*='#']");
		if (!(link instanceof HTMLAnchorElement) || link.target === "_blank")
			return;
		if (link.pathname !== location.pathname) return;
		const target = document.getElementById(
			decodeURIComponent(link.hash.slice(1)),
		);
		if (!target) return;
		// Tri Nguyen: Capture phase, so Next.js Link sees defaultPrevented and skips its own hash navigation. Other click handlers (closing the phone menu) still run.
		event.preventDefault();
		const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
		target.scrollIntoView({
			block: "start",
			behavior: reduce ? "instant" : "smooth",
		});
	};

	document.addEventListener("click", onClick, true);
	history.scrollRestoration = "manual";
	return () => {
		document.removeEventListener("click", onClick, true);
		history.scrollRestoration = "auto";
	};
}
