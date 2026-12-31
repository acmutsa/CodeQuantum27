"use client";

import { forwardRef, useEffect, useRef, useState } from "react";
import { ORGANIZERS, type RosterMember } from "@/components/storybook/order";
import Portrait from "@/components/storybook/Portrait";
import { KEEPERS_COPY } from "../content";

// Pixels per second the row drifts at. Slow enough to read a name and its teams as it passes.
const SPEED = 28;
// After someone scrolls or swipes the row by hand, it waits this long before drifting again.
const RESUME_AFTER_MS = 2500;

// Every organizer in one row of stained glass windows (Portrait "window" art) that drifts slowly to the left and loops.
// It is a normal horizontal scroll box, so people can also swipe, use the arrow keys or click and drag it with a mouse. Hovering or focusing it holds it still.
// The list is drawn twice back to back; when the first copy has scrolled fully out of view the scroll jumps back by one copy, which looks seamless. The second copy is hidden from screen readers (it has nothing focusable; if links are added to the windows, keep them out of its tab order).
// People who ask for reduced motion get the same row without the drift. It also stops while the row is off screen.
export default function OrganizerCarousel() {
	const scroller = useRef<HTMLDivElement>(null);
	const firstCopy = useRef<HTMLUListElement>(null);
	const [reducedMotion, setReducedMotion] = useState(false);
	const held = useRef(false);
	const visible = useRef(false);
	const touchedAt = useRef(0);

	useEffect(() => {
		const query = window.matchMedia("(prefers-reduced-motion: reduce)");
		const update = () => setReducedMotion(query.matches);
		update();
		query.addEventListener("change", update);
		return () => query.removeEventListener("change", update);
	}, []);

	useEffect(() => {
		const box = scroller.current;
		const list = firstCopy.current;
		if (!box || !list) return;

		const observer = new IntersectionObserver(([entry]) => {
			visible.current = entry.isIntersecting;
		});
		observer.observe(box);

		// Width of one copy, including the gap before the second copy.
		const loopWidth = () => list.offsetWidth;
		// Keeps the scroll inside the first copy both ways, so a hand scroll to the left wraps too.
		const wrap = () => {
			const width = loopWidth();
			if (width <= 0) return;
			if (box.scrollLeft >= width) box.scrollLeft -= width;
			else if (box.scrollLeft <= 0) box.scrollLeft += width;
		};
		const onHand = () => {
			touchedAt.current = performance.now();
		};
		// Tri Nguyen: Click and drag for mice. Touch and pens already scroll the box natively, so only the mouse is handled here.
		let dragX: number | null = null;
		const onDown = (e: PointerEvent) => {
			onHand();
			if (e.pointerType !== "mouse" || e.button !== 0) return;
			dragX = e.clientX;
			box.setPointerCapture(e.pointerId);
			// Stops text selection and the browser's image ghost-drag from taking over. That also skips the click's focus, so focus by hand to keep the arrow keys working.
			e.preventDefault();
			box.focus({ preventScroll: true });
		};
		const onMove = (e: PointerEvent) => {
			if (dragX === null) return;
			onHand();
			// Moves by the distance since the last event and wraps it here, because the browser clamps scrollLeft at 0 before wrap() can loop a fast drag.
			const width = loopWidth();
			if (width > 0)
				box.scrollLeft =
					(box.scrollLeft - (e.clientX - dragX) + width) % width;
			dragX = e.clientX;
		};
		// Fires on release, cancel, or when the browser takes the pointer away.
		const onDragEnd = () => {
			dragX = null;
		};
		box.addEventListener("scroll", wrap, { passive: true });
		box.addEventListener("wheel", onHand, { passive: true });
		box.addEventListener("touchstart", onHand, { passive: true });
		box.addEventListener("pointerdown", onDown);
		box.addEventListener("pointermove", onMove);
		box.addEventListener("lostpointercapture", onDragEnd);
		box.addEventListener("keydown", onHand);

		let frame = 0;
		let last = performance.now();
		// scrollLeft only takes whole pixels in some browsers, so the fraction is carried over between frames.
		let carry = 0;
		const tick = (now: number) => {
			const dt = Math.min(now - last, 100) / 1000;
			last = now;
			const idle = now - touchedAt.current > RESUME_AFTER_MS;
			if (!reducedMotion && !held.current && visible.current && idle) {
				carry += SPEED * dt;
				const step = Math.floor(carry);
				if (step > 0) {
					box.scrollLeft += step;
					carry -= step;
				}
			}
			frame = requestAnimationFrame(tick);
		};
		frame = requestAnimationFrame(tick);

		return () => {
			cancelAnimationFrame(frame);
			observer.disconnect();
			box.removeEventListener("scroll", wrap);
			box.removeEventListener("wheel", onHand);
			box.removeEventListener("touchstart", onHand);
			box.removeEventListener("pointerdown", onDown);
			box.removeEventListener("pointermove", onMove);
			box.removeEventListener("lostpointercapture", onDragEnd);
			box.removeEventListener("keydown", onHand);
		};
	}, [reducedMotion]);

	return (
		// The bottom padding is the space the old pause button took (its margin plus its height), so the hills below stay where they were.
		<div className="relative pb-[50px] lg:pb-[62px]">
			<div
				ref={scroller}
				role="region"
				aria-label={KEEPERS_COPY.carouselLabel}
				tabIndex={0}
				onPointerEnter={() => (held.current = true)}
				onPointerLeave={() => (held.current = false)}
				onFocus={() => (held.current = true)}
				onBlur={() => (held.current = false)}
				className="cq-no-scrollbar flex select-none overflow-x-auto overscroll-x-contain rounded-sm py-2 outline-none [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] focus-visible:ring-2 focus-visible:ring-cq-rolegold/70"
			>
				<RosterRow ref={firstCopy} />
				<RosterRow hidden />
			</div>
		</div>
	);
}

// One copy of the roster. pr-* matches the gap so the seam between the two copies looks like any other gap.
const RosterRow = forwardRef<HTMLUListElement, { hidden?: boolean }>(
	function RosterRow({ hidden }, ref) {
		return (
			<ul
				ref={ref}
				aria-hidden={hidden || undefined}
				className="flex shrink-0 gap-4 pr-4 lg:gap-6 lg:pr-6"
			>
				{ORGANIZERS.map((person) => (
					<li
						key={person.id}
						className="w-[150px] shrink-0 lg:w-[176px]"
					>
						<OrganizerWindow person={person} />
					</li>
				))}
			</ul>
		);
	},
);

// Window art at 150px wide on desktop (the Figma lead size), 136px on phones. Portrait is drawn at 150 and scaled with --s so the frame stays crisp.
const WINDOW_WIDTH = 150;
const WINDOW_HEIGHT = Math.round((WINDOW_WIDTH * 669) / 450);

function OrganizerWindow({ person }: { person: RosterMember }) {
	return (
		<figure className="flex flex-col items-center">
			<div
				className="relative [--s:0.907] lg:[--s:1]"
				style={{
					width: `calc(${WINDOW_WIDTH}px * var(--s))`,
					height: `calc(${WINDOW_HEIGHT}px * var(--s))`,
				}}
			>
				<div
					className="absolute left-0 top-0 origin-top-left"
					style={{ transform: "scale(var(--s))" }}
				>
					<Portrait
						name={person.name}
						photo={person.photo}
						glass={person.glass}
						shape="window"
						size={WINDOW_WIDTH}
					/>
				</div>
			</div>
			{/* Cream name, gold title for directors and leads, then every team. min-h keeps each caption the same height so the windows stay in one line. */}
			<figcaption className="mt-2 flex min-h-[64px] flex-col items-center text-center lg:mt-3 lg:min-h-[76px]">
				<span className="text-balance font-grenze text-[15px] font-semibold leading-tight text-cq-cream lg:text-lg">
					{person.name}
				</span>
				{person.title && (
					<span className="mt-0.5 text-balance font-grenze text-xs leading-snug text-cq-rolegold lg:text-[15px]">
						{person.title}
					</span>
				)}
				<span className="mt-0.5 font-grenze text-xs leading-snug text-cq-cream/75 lg:text-sm">
					{person.teams.join(" · ")}
				</span>
			</figcaption>
		</figure>
	);
}
