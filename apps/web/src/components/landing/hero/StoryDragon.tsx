"use client";

import Image from "next/image";
import { type CSSProperties, useEffect, useState } from "react";
import { STORY_DRAGON } from "@/components/storybook/assets";
import {
	DRAGON_BOX,
	type DragonStop,
	castleStart,
	dragonStop,
} from "./dragon-math";

// Tri Nguyen: One flap: wings up, level, down, level. FLAP_MS must match the 0.6s of cq-flap and cq-hover in tailwind.config.js.
const FLAP = [
	STORY_DRAGON.up,
	STORY_DRAGON.mid,
	STORY_DRAGON.down,
	STORY_DRAGON.mid,
] as const;
const FLAP_MS = 600;
const FLY_IN_MS = 2000;
const FLY_MS = 700;
// Tri Nguyen: Desktop with motion only. Phones and reduced motion get the still dragon in HeroSection instead.
const MOTION_QUERY =
	"(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

// Tri Nguyen: The landing page dragon (Figma page "Hero · Dragon fly-in (concept)"), mounted once in LandingPage and fixed over the page. Decorative only: never clickable or read aloud.
// On load it flies from behind the castle to the top-left of the title. Then it follows the reader: when a new screen (Screen.tsx, .cq-screen) crosses the middle
// of the window, it flies to that screen's rest spot (dragon-math.ts) and hovers there, flapping, until the next one. It glides while flying.
// x and y move on separate wrappers with different easing, so each flight curves instead of going in a straight line.
export default function StoryDragon() {
	const [stop, setStop] = useState<DragonStop | null>(null);
	const [flying, setFlying] = useState(true);

	useEffect(() => {
		// Tri Nguyen: Measure the h1, not the title image: the image is still mid ink-in (rotated, shifted) on load, while the h1 is never transformed and hugs the image.
		const title = document.querySelector<HTMLElement>("#hero-title");
		const screens = Array.from(
			document.querySelectorAll<HTMLElement>(".cq-screen"),
		);
		if (!matchMedia(MOTION_QUERY).matches || !title || !screens.length)
			return;

		let index = 0;
		let nextMs = FLY_IN_MS;
		let landing = 0;
		const inBand = new Set<Element>();
		// Tri Nguyen: A screen can mark art the dragon should hover under (data-dragon-rest). Measured from the screen's top, so the result is the same mid-scroll as once the screen snaps into place.
		const restBelow = (screen: HTMLElement) => {
			const art = screen.querySelector("[data-dragon-rest]");
			return art
				? art.getBoundingClientRect().bottom -
						screen.getBoundingClientRect().top
				: undefined;
		};
		const place = (ms: number) =>
			setStop(
				dragonStop(
					index,
					title.getBoundingClientRect(),
					window.scrollY,
					document.documentElement.clientWidth,
					ms,
					restBelow(screens[index]),
				),
			);
		setStop(castleStart(window.innerWidth, window.innerHeight));

		// Tri Nguyen: Same middle band as Screen's data-active, so the dragon moves exactly when the page treats a new screen as current.
		const view = new IntersectionObserver(
			(entries) => {
				// Tri Nguyen: Track every screen in the band, so when the reader backs out of a screen the dragon returns to the one still in the middle.
				for (const entry of entries)
					inBand[entry.isIntersecting ? "add" : "delete"](
						entry.target,
					);
				const hit =
					entries.find((entry) => entry.isIntersecting)?.target ??
					inBand.values().next().value;
				const next = screens.indexOf(hit as HTMLElement);
				if (next < 0 || (next === index && nextMs === FLY_MS)) return;
				index = next;
				const ms = nextMs;
				nextMs = FLY_MS;
				setFlying(true);
				place(ms);
				window.clearTimeout(landing);
				landing = window.setTimeout(() => setFlying(false), ms);
			},
			{ rootMargin: "-45% 0px -45% 0px" },
		);
		// Tri Nguyen: Wait one frame so the castle start is painted before the first flight begins.
		const frame = requestAnimationFrame(() =>
			screens.forEach((screen) => view.observe(screen)),
		);
		const onResize = () => place(0);
		window.addEventListener("resize", onResize);
		return () => {
			cancelAnimationFrame(frame);
			window.clearTimeout(landing);
			view.disconnect();
			window.removeEventListener("resize", onResize);
		};
	}, []);

	if (!stop) return null;
	const move = (ease: string): CSSProperties => ({
		transition: `transform ${stop.ms}ms ${ease}`,
	});

	return (
		<div
			aria-hidden
			className="pointer-events-none fixed left-0 top-0 z-30 hidden lg:motion-safe:block"
			style={{
				transform: `translateX(${stop.x}px)`,
				...move("cubic-bezier(0.3, 0, 0.2, 1)"),
			}}
		>
			<div
				style={{
					transform: `translateY(${stop.y}px)`,
					...move("cubic-bezier(0.6, 0, 0.4, 1)"),
				}}
			>
				<div
					data-flying={flying}
					className="group relative origin-top-left"
					style={{
						width: DRAGON_BOX.width,
						height: DRAGON_BOX.height,
						transform: `scale(${stop.scale})`,
						...move("ease-in-out"),
					}}
				>
					<div
						className={`absolute inset-0 ${stop.flip ? "-scale-x-100" : ""}`}
					>
						<Pose
							src={STORY_DRAGON.glide}
							className="opacity-0 group-data-[flying=true]:opacity-100"
						/>
						<div className="absolute inset-0 animate-cq-hover group-data-[flying=true]:opacity-0">
							{FLAP.map((src, i) => (
								<Pose
									key={i}
									src={src}
									className="animate-cq-flap"
									style={{
										animationDelay: `${(-((FLAP.length - i) % FLAP.length) * FLAP_MS) / FLAP.length}ms`,
									}}
								/>
							))}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

function Pose({
	src,
	className,
	style,
}: {
	src: string;
	className: string;
	style?: CSSProperties;
}) {
	return (
		<Image
			src={src}
			alt=""
			fill
			sizes="300px"
			className={`object-contain ${className}`}
			style={style}
		/>
	);
}
