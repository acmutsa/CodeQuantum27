"use client";

import { useEffect } from "react";

// Tri Nguyen: HackKit sets the dark theme on <body> (app/layout.tsx, hk_theme cookie). Menus, dialogs, drawers, selects and toasts mount on <body>,
// outside the page wrapper, so they would miss its dusk colors. While an /admin or /register page is open this swaps .dark for .cq-dusk (globals.css) on <body>, and puts .dark back on leave.
export default function DuskBody() {
	useEffect(() => {
		const { classList } = document.body;
		const wasDark = classList.contains("dark");
		classList.remove("dark");
		classList.add("cq-dusk");
		return () => {
			classList.remove("cq-dusk");
			if (wasDark) classList.add("dark");
		};
	}, []);
	return null;
}
