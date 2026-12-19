"use client";

import { useRouter } from "next/navigation";
import { type ReactNode, useCallback, useEffect, useRef } from "react";
import { ROUTES } from "@/components/storybook/routes";
import { PASS_QR_ID } from "./PassQr";

// Tri Nguyen: What Tab can land on inside a sheet.
const FOCUSABLE =
	'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Tri Nguyen: Shared looks for the sheets' Metamorphous title and full-width gold pill button (Dusk v2, Figma 537:18).
export const SHEET_TITLE =
	"font-metamorphous text-[26px] font-bold leading-tight text-cq-cream";
export const SHEET_BUTTON =
	"h-[52px] w-full rounded-full bg-cq-rolegold text-base font-bold text-cq-dusk-7 hover:brightness-105 disabled:opacity-50 disabled:hover:brightness-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-cream focus-visible:ring-offset-2 focus-visible:ring-offset-cq-dusk-7";

// Tri Nguyen: Closes any pass sheet by replacing the URL with /pass, so a refresh or the back button never shows it again.
export function useCloseSheet() {
	const router = useRouter();
	return useCallback(
		() => router.replace(ROUTES.pass, { scroll: false }),
		[router],
	);
}

// Tri Nguyen: Sheet chrome shared by WelcomeSheet (?welcome=1) and RsvpSheet (?rsvp=1) on app/pass/(tabs)/page.tsx.
// Bottom sheet on phones, centered card from lg. Closes on the backdrop or Escape, and focuses the child marked data-autofocus.
// Tab and Shift+Tab stay inside the dialog; on close, focus goes back to what opened it (else the QR, else the page content).
export default function Sheet({
	labelledBy,
	children,
}: {
	labelledBy: string;
	children: ReactNode;
}) {
	const close = useCloseSheet();
	const dialog = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const opener = document.activeElement;
		dialog.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
		const onKey = (event: KeyboardEvent) => {
			if (event.key === "Escape") close();
			if (event.key !== "Tab" || !dialog.current) return;
			// Tri Nguyen: Wrap at the first and last focusable so keyboard focus cannot leave the aria-modal dialog.
			const items = [
				...dialog.current.querySelectorAll<HTMLElement>(FOCUSABLE),
			];
			const first = items[0];
			const last = items[items.length - 1];
			const active = document.activeElement;
			if (!first || !last) return;
			if (event.shiftKey && (active === first || !dialog.current.contains(active))) {
				event.preventDefault();
				last.focus();
			} else if (!event.shiftKey && (active === last || !dialog.current.contains(active))) {
				event.preventDefault();
				first.focus();
			}
		};
		window.addEventListener("keydown", onKey);
		return () => {
			window.removeEventListener("keydown", onKey);
			// Tri Nguyen: Opener if it is still on the page, else the QR (QuestScroll, PassQr.tsx), else the main content.
			const main = document.querySelector<HTMLElement>("main");
			main?.setAttribute("tabindex", "-1");
			const target =
				opener instanceof HTMLElement && document.contains(opener)
					? opener
					: (document.getElementById(PASS_QR_ID) ?? main);
			target?.focus();
		};
	}, [close]);

	return (
		<div
			className="fixed inset-0 z-50 flex items-end bg-cq-dusk-7/70 lg:items-center lg:justify-center"
			onClick={close}
		>
			<div
				ref={dialog}
				role="dialog"
				aria-modal="true"
				aria-labelledby={labelledBy}
				onClick={(event) => event.stopPropagation()}
				className="flex w-full flex-col items-center gap-2.5 rounded-t-[28px] border-t border-cq-rolegold/30 bg-cq-dusk-7 px-6 pb-[max(env(safe-area-inset-bottom),24px)] pt-3 text-center text-cq-cream shadow-2xl motion-safe:animate-cq-rise-quick lg:max-w-md lg:rounded-[28px] lg:border lg:pb-8"
			>
				<span
					aria-hidden
					className="mb-1 h-[5px] w-11 rounded-full bg-cq-cream/30 lg:hidden"
				/>
				{children}
			</div>
		</div>
	);
}
