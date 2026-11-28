"use client";

import { useEffect } from "react";

// Tri Nguyen: Turns on one-screen-at-a-time snapping (html.cq-snap in globals.css) while this page is open, and off again when you navigate away, so /schedule and /register keep normal scrolling.
export default function SnapSwitch() {
	useEffect(() => {
		const html = document.documentElement;
		html.classList.add("cq-snap");
		return () => html.classList.remove("cq-snap");
	}, []);

	return null;
}
