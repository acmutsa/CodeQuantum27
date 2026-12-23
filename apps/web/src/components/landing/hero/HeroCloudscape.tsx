import Image from "next/image";
import { HERO_CLOUD_ART } from "@/components/storybook/assets";

type Cloud = {
	art: keyof typeof HERO_CLOUD_ART;
	// Tailwind position and width classes. Desktop values are 1440-stage px measured from the page center (calc(50% ± x)), so the formation stays balanced when the stage widens into the gutters.
	className: string;
	flip?: boolean;
};

// The art's own size, for next/image's aspect box.
const SIZE = {
	bank: { width: 3600, height: 2074 },
	trio: { width: 2600, height: 1179 },
	pair: { width: 2200, height: 972 },
} as const;

// One cloud: the darker pair in the top-left sky behind the flying dragon, desktop only. Add more entries here to build a formation; the other cloud art (bank, trio) is in HERO_CLOUD_ART.
const CLOUDS: Cloud[] = [
	{
		art: "pair",
		className:
			"hidden lg:block lg:left-[calc(50%-920px)] lg:top-[-10px] lg:w-[640px]",
	},
];

// The clouds in the hero (hand drawn cloud art from the design team), layered between the backdrop and the hero content. Decorative only. It sits 56px lower on desktop with the backdrop and hill (.cq-sink), and is clipped to the hero so nothing spills into the next section; the dusk hill is drawn after it, so the hill's crest cuts across the clouds.
export default function HeroCloudscape() {
	return (
		<div
			aria-hidden
			className="cq-sink pointer-events-none absolute inset-x-0 bottom-0 top-[-64px] overflow-hidden lg:left-[calc(var(--cq-gutter)*-1)] lg:top-[-35px] lg:w-[calc(100%+var(--cq-gutter)*2)]"
		>
			{CLOUDS.map((cloud, i) => (
				<Image
					key={i}
					src={HERO_CLOUD_ART[cloud.art]}
					alt=""
					width={SIZE[cloud.art].width}
					height={SIZE[cloud.art].height}
					unoptimized
					priority
					className={`absolute h-auto max-w-none select-none ${cloud.flip ? "-scale-x-100" : ""} ${cloud.className}`}
				/>
			))}
		</div>
	);
}
