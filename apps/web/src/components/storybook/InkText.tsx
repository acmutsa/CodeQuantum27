"use client";

import { useEffect, useRef, useState } from "react";

type InkTextProps = {
	text: string;
	// Tri Nguyen: "load" plays right away from CSS alone (hero). "view" waits until the text scrolls into view (section titles).
	play?: "load" | "view";
	// Tri Nguyen: Extra wait before the first letter, in ms.
	delayMs?: number;
};

// Tri Nguyen: Time between two letters, and the most the whole stagger may take, so long titles still finish fast.
const STEP_MS = 35;
const MAX_STAGGER_MS = 450;

// Tri Nguyen: Writes a line letter by letter like a storybook being inked: each letter fades in from a soft blur with a small rise and tilt (animate-cq-ink, about 350ms).
// Each word is kept in one nowrap span so the title still wraps between words only. Screen readers get the plain text from an sr-only copy and skip the letters.
// No JS: "load" is a plain CSS animation and "view" letters are only hidden once JS sets data-ink="wait", so the text is never stuck invisible. Reduced motion shows it right away.
// Only opacity, transform, and filter change, so nothing shifts.
export default function InkText({
	text,
	play = "view",
	delayMs = 0,
}: InkTextProps) {
	const ref = useRef<HTMLSpanElement>(null);
	const [ink, setInk] = useState<"idle" | "wait" | "play">(
		play === "load" ? "play" : "idle",
	);

	useEffect(() => {
		if (play === "load") return;
		const element = ref.current;
		if (!element) return;
		setInk("wait");

		// Tri Nguyen: Play once, then stop watching so it never replays.
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setInk("play");
					observer.disconnect();
				}
			},
			{ threshold: 0.3 },
		);
		observer.observe(element);
		return () => observer.disconnect();
	}, [play]);

	const words = text.split(" ");
	const letterCount = text.replace(/ /g, "").length;
	const step =
		letterCount > 1
			? Math.min(STEP_MS, MAX_STAGGER_MS / (letterCount - 1))
			: 0;
	let index = 0;

	return (
		<span ref={ref} data-ink={ink} className="group/ink">
			<span className="sr-only">{text}</span>
			<span aria-hidden>
				{words.map((word, wordIndex) => (
					<span key={wordIndex}>
						{wordIndex > 0 && " "}
						<span className="whitespace-nowrap">
							{Array.from(word).map((letter, letterIndex) => {
								const animationDelay = `${Math.round(delayMs + index * step)}ms`;
								index += 1;
								return (
									<span
										key={letterIndex}
										className="inline-block motion-safe:group-data-[ink=play]/ink:animate-cq-ink motion-safe:group-data-[ink=wait]/ink:opacity-0"
										style={{ animationDelay }}
									>
										{letter}
									</span>
								);
							})}
						</span>
					</span>
				))}
			</span>
		</span>
	);
}
