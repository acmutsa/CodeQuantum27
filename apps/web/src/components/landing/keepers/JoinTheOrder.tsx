import { GLASS_COLORS } from "@/components/storybook/order";
import Reveal from "@/components/schedule/sky/Reveal";
import { KEEPERS_COPY } from "../content";

// Tri Nguyen: Figma "Join the Order (locked until after the event)". An empty plum pane with a "?", and a disabled button until applications open.
// To open it later, swap the <button disabled> for a ScrollButton pointing at the application route.
export default function JoinTheOrder() {
	const { join } = KEEPERS_COPY;

	return (
		<Reveal className="relative z-10 mx-auto flex max-w-[640px] flex-col items-center gap-2.5 px-5 text-center">
			<EmptyPane />
			<h3 className="font-gotisch text-[38px] font-bold leading-tight text-cq-title lg:text-[46px]">
				{join.title}
			</h3>
			<p className="max-w-[560px] font-grenze text-[17px] font-medium leading-snug text-cq-muted lg:text-[19px]">
				{join.text}
			</p>
			<button
				type="button"
				disabled
				aria-disabled="true"
				className="mt-2.5 inline-flex cursor-not-allowed items-center gap-2.5 rounded-xl border-2 border-dashed border-[#CCAD80] bg-[#E0D6C7] px-8 py-[13px] font-grenze text-lg font-semibold text-cq-muted"
			>
				<LockIcon />
				{join.button}
			</button>
			<p className="font-grenze text-sm italic text-[#B07F22]">
				{join.caption}
			</p>
		</Reveal>
	);
}

// Tri Nguyen: Same stone, glass, and parchment rings as a wheel pane, with a blackletter "?" for the seat still to fill.
function EmptyPane() {
	return (
		<div
			aria-hidden
			className="relative size-[104px] rounded-full border-[3px] border-[#5A3A22] bg-[#E3C99E] lg:size-[120px]"
		>
			<div
				className="absolute inset-[7%] rounded-full border-[2.5px] border-[#5A3A22]"
				style={{ backgroundColor: GLASS_COLORS.crown }}
			/>
			<div className="absolute inset-[17%] flex items-center justify-center rounded-full border-[2.5px] border-[#5A3A22] bg-[#FBF1DC] pb-1 font-gotisch text-[38px] font-bold text-cq-plum lg:text-[43px]">
				?
			</div>
		</div>
	);
}

function LockIcon() {
	return (
		<svg aria-hidden viewBox="0 0 16 20" className="h-5 w-4 shrink-0">
			<path
				d="M4 9V5a4 4 0 0 1 8 0v4"
				fill="none"
				stroke="#6E5270"
				strokeWidth="2"
			/>
			<rect x="0" y="8" width="16" height="11" rx="2" fill="#6E5270" />
		</svg>
	);
}
