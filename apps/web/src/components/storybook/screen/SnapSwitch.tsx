"use client";

import { useEffect } from "react";

// Tri Nguyen: Turns on one-screen-at-a-time snapping (html.cq-snap in globals.css) while this page is open, and off again when you navigate away, so /schedule and /register keep normal scrolling.
// snap={false} (/organizers, one continuous page) skips the snapping and only keeps the re-align below.
// It also re-aligns a #hash link (like /#faq) once every Screen has set its exact zoom: the browser jumps to the anchor before that, and the screens above can still change height.
// Snapping pages (the landing page) then keep the address on the screen in view: /#about, /#faq ... and plain / on the hero, so a refresh reopens the section you were reading, not the last link you clicked.
export default function SnapSwitch({ snap }: { snap: boolean }) {
	useEffect(() => {
		const html = document.documentElement;
		if (snap) html.classList.add("cq-snap");
		let view: IntersectionObserver | undefined;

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
				// Tri Nguyen: Only after the re-align, or the hero (in view before it) would wipe the hash first.
				if (snap) view = followScreens();
			});
		});

		return () => {
			cancelAnimationFrame(frame);
			view?.disconnect();
			html.classList.remove("cq-snap");
		};
	}, [snap]);

	return null;
}

// Tri Nguyen: Watches each Screen crossing the middle of the window (same band as Screen's data-active) and mirrors it in the address with replaceState, so no history entries pile up.
// A screen whose <section> has an id (SECTION_IDS) sets /#id. The first screen (the hero, data-below-nav) clears the hash. Screens without an id (the footer) leave it as is.
// history.state is passed back unchanged so the Next.js router keeps its own entry.
function followScreens() {
	const view = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				const screen = entry.target as HTMLElement;
				const id = screen.querySelector("section[id]")?.id;
				const hash = id
					? `#${id}`
					: "belowNav" in screen.dataset
						? ""
						: null;
				if (hash === null || hash === location.hash) continue;
				history.replaceState(
					history.state,
					"",
					location.pathname + location.search + hash,
				);
			}
		},
		{ rootMargin: "-45% 0px -45% 0px" },
	);
	for (const screen of document.querySelectorAll(".cq-screen"))
		view.observe(screen);
	return view;
}
