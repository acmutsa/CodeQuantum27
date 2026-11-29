"use client";

import { useEffect } from "react";

// Tri Nguyen: Turns on one-screen-at-a-time snapping (html.cq-snap in globals.css) while this page is open, and off again when you navigate away, so /schedule and /register keep normal scrolling.
// snap={false} (/organizers, one continuous page) skips the snapping and only keeps the re-align below.
// It also re-aligns a #hash link (like /#faq) once every Screen has set its exact zoom: the browser jumps to the anchor before that, and the screens above can still change height.
export default function SnapSwitch({ snap }: { snap: boolean }) {
	useEffect(() => {
		const html = document.documentElement;
		if (snap) html.classList.add("cq-snap");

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
			});
		});

		return () => {
			cancelAnimationFrame(frame);
			html.classList.remove("cq-snap");
		};
	}, [snap]);

	return null;
}
