import { type KeyboardEvent, type PointerEvent, useRef } from "react";
import { keyToIndex, swipeDirection, type TurnDirection } from "./book-pages";

// Tri Nguyen: Swipe handlers for a page. Touch and pen only, so dragging a mouse to select text never turns the page.
// Pair with `touch-action: pan-y` on the element so the browser still scrolls vertically and hands sideways drags to us.
export function useSwipe(onTurn: (dir: TurnDirection) => void) {
	const start = useRef<{ x: number; y: number } | null>(null);

	return {
		onPointerDown(e: PointerEvent) {
			if (e.pointerType === "mouse") return;
			start.current = { x: e.clientX, y: e.clientY };
		},
		onPointerUp(e: PointerEvent) {
			const from = start.current;
			start.current = null;
			if (!from) return;
			const dir = swipeDirection(e.clientX - from.x, e.clientY - from.y);
			if (dir) onTurn(dir);
		},
		onPointerCancel() {
			start.current = null;
		},
	};
}

// Tri Nguyen: Arrow, Home, and End keys for a ribbon tablist. Selecting follows focus, as in the WAI-ARIA tabs pattern.
// stopPropagation keeps the book's own arrow key handler from turning the page a second time.
export function useTabKeys(
	index: number,
	count: number,
	onSelect: (next: number) => void,
) {
	const tabs = useRef<(HTMLButtonElement | null)[]>([]);

	function onKeyDown(e: KeyboardEvent) {
		const next = keyToIndex(e.key, index, count);
		if (next === null) return;
		e.preventDefault();
		e.stopPropagation();
		onSelect(next);
		tabs.current[next]?.focus();
	}

	return { tabs, onKeyDown };
}

// Tri Nguyen: Left and right arrows turn the page while the book (or anything inside it) has focus.
export function bookKeyDown(
	e: KeyboardEvent,
	onTurn: (dir: TurnDirection) => void,
) {
	if (e.key === "ArrowRight") onTurn(1);
	else if (e.key === "ArrowLeft") onTurn(-1);
	else return;
	e.preventDefault();
}

export function prefersReducedMotion() {
	return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
