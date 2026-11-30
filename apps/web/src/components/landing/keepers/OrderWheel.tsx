"use client";

import {
	type KeyboardEvent,
	type PointerEvent,
	useEffect,
	useRef,
	useState,
} from "react";
import { GLASS_COLORS, WHEEL_MEMBERS } from "@/components/storybook/order";
import GoldStar from "@/components/storybook/GoldStar";
import Portrait from "@/components/storybook/Portrait";
import { cn } from "@/lib/utils/client/cn";
import { KEEPERS_COPY } from "../content";
import LinkedInCoin from "@/components/storybook/LinkedInCoin";
import {
	angleForIndex,
	clamp,
	nearestIndex,
	paneLayout,
	relativeAngle,
	rotationToIndex,
	snapRotation,
	wheelGeometry,
} from "./wheel-math";

const COUNT = WHEEL_MEMBERS.length;
const STEP = 360 / COUNT;
// Tri Nguyen: Figma opens on Pip Rivera ("4 of 12").
const START_INDEX = 3;
// Tri Nguyen: A press that moves less than this is a tap (brings the pane to the front), more is a drag.
const DRAG_THRESHOLD = 6;
// Tri Nguyen: Sparkles around the wheel from Figma, as a fraction of the spread (x) and px from the top (y).
const SPARKLES = [
	{ x: -0.56, y: 40, size: "size-4" },
	{ x: 0.62, y: 30, size: "size-3" },
	{ x: -0.2, y: 18, size: "size-2.5" },
];

type Drag = {
	pointerId: number;
	startX: number;
	startRotation: number;
	moved: boolean;
};

// Tri Nguyen: Figma "Order Wheel": every member who is not a director or lead, as round panes on a gold ring.
// Turn it by dragging (mouse), swiping (touch), the ‹ › buttons, the arrow keys, or by tapping a pane.
// `rotation` is a continuous angle. Each pane's spot is computed from it (wheel-math.ts) and CSS transitions animate between spots.
// Transitions are off while dragging (the pane follows the finger) and for reduced motion (motion-safe), so the wheel jumps instead.
export default function OrderWheel() {
	const stageRef = useRef<HTMLDivElement>(null);
	const dragRef = useRef<Drag | null>(null);
	const [width, setWidth] = useState<number | null>(null);
	const [rotation, setRotation] = useState(angleForIndex(START_INDEX, COUNT));
	const [dragging, setDragging] = useState(false);

	// Tri Nguyen: The wheel sizes itself from its own width so it never overflows, from 320px phones to wide desktops.
	useEffect(() => {
		const stage = stageRef.current;
		if (!stage) return;
		const observer = new ResizeObserver(([entry]) =>
			setWidth(entry.contentRect.width),
		);
		observer.observe(stage);
		return () => observer.disconnect();
	}, []);

	const geometry = wheelGeometry(width ?? 1020);
	const featuredIndex = nearestIndex(rotation, COUNT);
	const featured = WHEEL_MEMBERS[featuredIndex];

	const turn = (steps: number) =>
		setRotation((current) => snapRotation(current, COUNT) + steps * STEP);
	const bringToFront = (index: number) =>
		setRotation((current) => rotationToIndex(current, index, COUNT));

	function onPointerDown(event: PointerEvent<HTMLDivElement>) {
		if (event.pointerType === "mouse" && event.button !== 0) return;
		dragRef.current = {
			pointerId: event.pointerId,
			startX: event.clientX,
			startRotation: rotation,
			moved: false,
		};
	}

	function onPointerMove(event: PointerEvent<HTMLDivElement>) {
		const drag = dragRef.current;
		if (!drag || drag.pointerId !== event.pointerId) return;
		const dx = event.clientX - drag.startX;
		if (!drag.moved) {
			if (Math.abs(dx) < DRAG_THRESHOLD) return;
			// Tri Nguyen: Capture only once it is a real drag, so a plain tap still clicks the pane under the pointer.
			drag.moved = true;
			setDragging(true);
			event.currentTarget.setPointerCapture(event.pointerId);
		}
		// Tri Nguyen: Dragging right pulls the panes right, so the member on the left comes to the front.
		setRotation(drag.startRotation - (dx / geometry.pxPerStep) * STEP);
	}

	function endDrag(event: PointerEvent<HTMLDivElement>) {
		const drag = dragRef.current;
		if (!drag || drag.pointerId !== event.pointerId) return;
		dragRef.current = null;
		if (!drag.moved) return;
		setDragging(false);
		setRotation((current) => snapRotation(current, COUNT));
	}

	function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
		if (event.key === "ArrowLeft") turn(-1);
		else if (event.key === "ArrowRight") turn(1);
		else return;
		event.preventDefault();
	}

	return (
		<div className="relative z-10">
			<div
				ref={stageRef}
				role="group"
				aria-roledescription="carousel"
				aria-label={KEEPERS_COPY.wheelLabel}
				tabIndex={0}
				onKeyDown={onKeyDown}
				onPointerDown={onPointerDown}
				onPointerMove={onPointerMove}
				onPointerUp={endDrag}
				onPointerCancel={endDrag}
				// Tri Nguyen: A press that leaves before it counts as a drag is not captured yet, so its pointerup lands elsewhere. A captured drag never leaves.
				onPointerLeave={endDrag}
				className={cn(
					"relative isolate mx-auto w-full max-w-[1440px] touch-pan-y select-none overflow-x-clip focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cq-gold",
					dragging ? "cursor-grabbing" : "cursor-grab",
				)}
				style={{ height: geometry.height }}
			>
				{/* Tri Nguyen: Soft glow and the solid elliptical track the panes ride on. */}
				<div
					aria-hidden
					className="pointer-events-none absolute left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,226,150,0.55),rgba(255,226,150,0.18)_70%,transparent)] blur-md"
					style={{
						top: geometry.trackCenterY,
						width: geometry.trackWidth + 24,
						height: geometry.trackHeight + 24,
					}}
				/>
				<svg
					aria-hidden
					className="pointer-events-none absolute left-1/2 -translate-x-1/2 -translate-y-1/2 overflow-visible"
					style={{ top: geometry.trackCenterY }}
					width={geometry.trackWidth}
					height={geometry.trackHeight}
				>
					<ellipse
						cx={geometry.trackWidth / 2}
						cy={geometry.trackHeight / 2}
						rx={geometry.trackWidth / 2 - 2}
						ry={geometry.trackHeight / 2 - 2}
						fill="rgba(255, 243, 214, 0.35)"
						stroke="#D7A33D"
						strokeOpacity={0.45}
						strokeWidth={2}
					/>
				</svg>
				{SPARKLES.map((sparkle) => (
					<GoldStar
						key={sparkle.x}
						className={cn(
							"absolute -translate-x-1/2 text-cq-gold motion-safe:animate-pulse",
							sparkle.size,
						)}
						style={{
							left: `calc(50% + ${sparkle.x * geometry.spread}px)`,
							top: sparkle.y,
						}}
					/>
				))}

				{width !== null &&
					WHEEL_MEMBERS.map((member, index) => {
						const angle = relativeAngle(index, rotation, COUNT);
						const pane = paneLayout(
							angle,
							geometry.spread,
							geometry.frontSize,
							geometry.compact,
						);
						// Tri Nguyen: Gold glow ring fades in as a pane reaches the front.
						const glow = clamp(1 - Math.abs(angle) / 20, 0, 1);
						return (
							<button
								key={member.id}
								type="button"
								tabIndex={-1}
								aria-label={member.name}
								onClick={() => bringToFront(index)}
								className={cn(
									"absolute left-1/2 rounded-full [&_img]:pointer-events-none",
									!dragging &&
										"motion-safe:transition-[transform,opacity] motion-safe:duration-500 motion-safe:ease-out",
								)}
								style={{
									top: geometry.frontCenterY,
									width: geometry.frontSize,
									height: geometry.frontSize,
									transform: `translate(-50%, -50%) translate(${pane.x}px, ${pane.y}px) scale(${pane.scale})`,
									opacity: pane.opacity,
									zIndex: pane.zIndex,
									pointerEvents:
										pane.opacity < 0.15
											? "none"
											: undefined,
								}}
							>
								<span
									aria-hidden
									className="absolute -inset-1.5 rounded-full border-2 border-cq-gold shadow-[0_0_16px_4px_rgba(215,163,61,0.55)]"
									style={{ opacity: glow }}
								/>
								<Portrait
									name={member.name}
									photo={member.photo}
									glass={member.glass}
									shape="pane"
									size={geometry.frontSize}
								/>
							</button>
						);
					})}
			</div>

			{/* Tri Nguyen: Featured member between the ‹ › buttons, then the position dots and the hint. */}
			<div className="mx-auto mt-2 flex max-w-[620px] items-start justify-between gap-3 px-4 lg:mt-2.5 lg:justify-center lg:gap-16">
				<WheelArrow
					label={KEEPERS_COPY.prev}
					symbol="‹"
					onClick={() => turn(-1)}
				/>
				<div className="flex min-w-0 flex-1 flex-col items-center gap-1 text-center lg:w-[360px] lg:flex-none">
					<p className="font-gotisch text-[28px] font-bold leading-tight text-cq-title lg:text-[32px]">
						{featured.name}
					</p>
					<p className="font-grenze text-base italic text-cq-muted lg:text-lg">
						{featured.role}
					</p>
					<p className="flex items-center gap-1.5 font-grenze text-[15px] font-semibold tracking-[0.06em] text-cq-muted">
						<span
							aria-hidden
							className="size-2.5 rounded-full border border-[#5A3A22]"
							style={{
								backgroundColor: GLASS_COLORS[featured.glass],
							}}
						/>
						{featured.guild}
					</p>
					<LinkedInCoin
						name={featured.name}
						handle={featured.linkedIn}
						className="mt-1"
					/>
				</div>
				<WheelArrow
					label={KEEPERS_COPY.next}
					symbol="›"
					onClick={() => turn(1)}
				/>
			</div>

			<div aria-hidden className="mt-5 flex justify-center gap-1.5">
				{WHEEL_MEMBERS.map((member, index) => (
					<span
						key={member.id}
						className={cn(
							"h-2 rounded-full motion-safe:transition-all motion-safe:duration-300",
							index === featuredIndex
								? "w-6 bg-cq-plum"
								: "w-2 bg-[#E2CC9C]",
						)}
					/>
				))}
			</div>
			<p className="mt-2.5 px-5 text-center font-grenze text-[13px] italic text-cq-muted lg:text-[15px]">
				<span className="lg:hidden">{KEEPERS_COPY.hintMobile}</span>
				<span className="hidden lg:inline">
					{KEEPERS_COPY.hintDesktop}
				</span>
				{" · "}
				{KEEPERS_COPY.position(featuredIndex + 1, COUNT)}
			</p>
			{/* Tri Nguyen: Read out once the wheel settles, not on every frame of a drag. */}
			<p className="sr-only" aria-live="polite">
				{dragging
					? ""
					: KEEPERS_COPY.announce(
							featured.name,
							featured.role,
							featured.guild,
						)}
			</p>
		</div>
	);
}

function WheelArrow({
	label,
	symbol,
	onClick,
}: {
	label: string;
	symbol: string;
	onClick: () => void;
}) {
	return (
		<button
			type="button"
			aria-label={label}
			onClick={onClick}
			className="mt-2 flex size-10 shrink-0 items-center justify-center rounded-full border-[2.5px] border-[#5A3A22] bg-[#FFF7E5] pb-1 font-grenze text-[26px] font-semibold leading-none text-cq-title shadow-[0_3px_0_rgba(90,58,34,0.3)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cq-parchment motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0.5 lg:mt-5 lg:size-14 lg:text-[34px]"
		>
			<span aria-hidden>{symbol}</span>
		</button>
	);
}
