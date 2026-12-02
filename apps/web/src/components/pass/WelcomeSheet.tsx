"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { ROUTES } from "@/components/storybook/routes";
import { PASS_COPY } from "./content";

// Tri Nguyen: One-time welcome on /pass?welcome=1, where RegisterForm sends new hackers (Figma Hackers "Flow / 2").
// Closing (button, backdrop or Escape) replaces the URL with /pass, so a refresh or the back button never shows it again.
export default function WelcomeSheet({
	order,
	crest,
}: {
	order: string;
	crest: string;
}) {
	const router = useRouter();
	const button = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		button.current?.focus();
		const onKey = (event: KeyboardEvent) => {
			if (event.key === "Escape")
				router.replace(ROUTES.pass, { scroll: false });
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [router]);

	const close = () => router.replace(ROUTES.pass, { scroll: false });

	return (
		<div
			className="fixed inset-0 z-50 flex items-end bg-cq-ink/50 lg:items-center lg:justify-center"
			onClick={close}
		>
			<div
				role="dialog"
				aria-modal="true"
				aria-labelledby="welcome-title"
				onClick={(event) => event.stopPropagation()}
				className="flex w-full flex-col items-center gap-2.5 rounded-t-[28px] bg-cq-parchment px-6 pb-[max(env(safe-area-inset-bottom),24px)] pt-3 text-center shadow-2xl motion-safe:animate-cq-rise-quick lg:max-w-md lg:rounded-[28px] lg:pb-8"
			>
				<span aria-hidden className="mb-1 h-[5px] w-11 rounded-full bg-[#A7866A]/50 lg:hidden" />
				<Image src={crest} alt="" width={96} height={96} className="size-24 object-contain" />
				<p className="text-[13px] font-semibold uppercase tracking-[0.1em] text-[#8C2F2F]">
					{PASS_COPY.welcomeKicker}
				</p>
				<h2 id="welcome-title" className="font-gotisch text-[28px] font-bold leading-tight text-cq-ink">
					{PASS_COPY.welcomeTitle} {order}
				</h2>
				<p className="text-[15px] leading-snug text-cq-muted">{PASS_COPY.welcomeBody}</p>
				<button
					ref={button}
					type="button"
					onClick={close}
					className="mt-1 h-[52px] w-full rounded-[10px] bg-[var(--accent)] text-base font-bold text-[#FFFCF4] hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
				>
					{PASS_COPY.welcomeButton}
				</button>
				<p className="text-[13px] italic text-cq-muted">{PASS_COPY.welcomeHint}</p>
			</div>
		</div>
	);
}
