"use client";

import { useEffect } from "react";

// Tri Nguyen: HackKit sets the dark theme on <body> (app/layout.tsx, hk_theme cookie). Menus, dialogs, drawers and selects mount on <body>,
// outside the admin wrapper's .cq-light, so they stayed dark. While an /admin page is open this drops .dark from <body>, and puts it back on leave.
export default function LightBody() {
	useEffect(() => {
		const { classList } = document.body;
		const wasDark = classList.contains("dark");
		classList.remove("dark");
		return () => {
			if (wasDark) classList.add("dark");
		};
	}, []);
	return null;
}
