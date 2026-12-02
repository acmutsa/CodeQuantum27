"use client";

import { useRouter } from "next/navigation";
import { type ReactNode, useCallback, useEffect, useRef } from "react";
import { ROUTES } from "@/components/storybook/routes";

// Tri Nguyen: Shared looks for the sheets' Gothic title and full-width class-color button (needs --accent from the tabs layout).
export const SHEET_TITLE =
	"font-gotisch text-[28px] font-bold leading-tight text-cq-ink";
export const SHEET_BUTTON =
	"h-[52px] w-full rounded-[10px] bg-[var(--accent)] text-base font-bold text-[#FFFCF4] hover:brightness-110 disabled:opacity-50 disabled:hover:brightness-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]";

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
		dialog.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus();
		const onKey = (event: KeyboardEvent) => {
			if (event.key === "Escape") close();
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [close]);

	return (
		<div
			className="fixed inset-0 z-50 flex items-end bg-cq-ink/50 lg:items-center lg:justify-center"
			onClick={close}
		>
			<div
				ref={dialog}
				role="dialog"
				aria-modal="true"
				aria-labelledby={labelledBy}
				onClick={(event) => event.stopPropagation()}
				className="flex w-full flex-col items-center gap-2.5 rounded-t-[28px] bg-cq-parchment px-6 pb-[max(env(safe-area-inset-bottom),24px)] pt-3 text-center shadow-2xl motion-safe:animate-cq-rise-quick lg:max-w-md lg:rounded-[28px] lg:pb-8"
			>
				<span
					aria-hidden
					className="mb-1 h-[5px] w-11 rounded-full bg-[#A7866A]/50 lg:hidden"
				/>
				{children}
			</div>
		</div>
	);
}
