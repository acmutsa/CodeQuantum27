"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { cn } from "@/lib/utils/client/cn";
import {
	DESIGN_WIDTH,
	DESKTOP_QUERY,
	type ScreenFit,
	screenHeight,
	screenZoom,
} from "./screen-math";

type ScreenProps = {
	children: ReactNode;
	// Tri Nguyen: "screen" fits the section in one screen, "flow" lets it be taller (see screen-math.ts).
	fit?: ScreenFit;
	// Tri Nguyen: The first screen of a page, right under the nav. It fills the window minus the bar, so bar and screen show together.
	belowNav?: boolean;
	className?: string;
};

// Tri Nguyen: One snap stop on the desktop landing page, wrapped around each top level section (see ScreenScroll for the page side). /organizers wraps its page in one flow Screen and its footer in another.
// Desktop: the section is laid out on the 1440px stage (.cq-stage in globals.css) and zoomed to fill the screen, recalculated on resize and when its content changes height (an FAQ opening).
// It also marks itself data-active while it is the screen in view, which drives the slide-in transition in globals.css.
// Phones: zoom stays 1 and the stage is full width, so the mobile layout is untouched. .cq-stage is also a size container, so sections use cqw instead of vw.
export default function Screen({
	children,
	fit = "screen",
	belowNav = false,
	className,
}: ScreenProps) {
	const screen = useRef<HTMLDivElement>(null);
	const stage = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const screenEl = screen.current;
		const stageEl = stage.current;
		if (!screenEl || !stageEl) return;

		const update = () => {
			const viewportWidth = document.documentElement.clientWidth;
			const height = screenHeight(window.innerHeight, belowNav);
			const rect = stageEl.getBoundingClientRect();
			// Tri Nguyen: The stage is always 1440 design px wide, so height / width * 1440 is its height in design px whatever zoom is applied now.
			const contentHeight =
				rect.width > 0 ? (rect.height / rect.width) * DESIGN_WIDTH : 0;
			const { zoom, fits } = screenZoom({
				desktop: matchMedia(DESKTOP_QUERY).matches,
				viewportWidth,
				screenHeight: height,
				contentHeight,
				fit,
			});
			stageEl.style.zoom = String(zoom);
			screenEl.dataset.fits = String(fits);
			// Tri Nguyen: Screen height in design px, so a short section can stretch to fill the screen with lg:min-h-[var(--cq-screen-h)].
			stageEl.style.setProperty("--cq-screen-h", `${height / zoom}px`);
			// Tri Nguyen: Empty space beside a stage that fits by height, in design px, so edge art can reach the window edge with lg:left-[calc(var(--cq-gutter)*-1)]. 0 on phones.
			stageEl.style.setProperty(
				"--cq-gutter",
				`${Math.max(0, (viewportWidth / zoom - DESIGN_WIDTH) / 2)}px`,
			);
		};

		update();
		const resize = new ResizeObserver(update);
		resize.observe(stageEl);
		window.addEventListener("resize", update);

		// Tri Nguyen: Active while the section crosses the middle of the screen. Only snapping pages (html.cq-snap) dim the inactive ones.
		const view = new IntersectionObserver(
			([entry]) => {
				screenEl.dataset.active = String(entry.isIntersecting);
			},
			{ rootMargin: "-45% 0px -45% 0px" },
		);
		view.observe(screenEl);

		return () => {
			resize.disconnect();
			view.disconnect();
			window.removeEventListener("resize", update);
		};
	}, [fit, belowNav]);

	return (
		<div
			ref={screen}
			data-fit={fit}
			data-below-nav={belowNav || undefined}
			className={cn("cq-screen relative", className)}
		>
			<div ref={stage} className="cq-stage">
				{children}
			</div>
		</div>
	);
}
