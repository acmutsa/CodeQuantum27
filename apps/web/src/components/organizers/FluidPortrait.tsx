import Portrait from "@/components/storybook/Portrait";
import type { Organizer } from "@/components/storybook/order";

type FluidPortraitProps = {
	person: Organizer;
	shape: "window" | "pane";
	// Tri Nguyen: Width in px for phones, and optionally for desktop (lg, 1024px up), where the page is laid out on the 1440px Figma stage (see storybook/screen).
	sizes: { base: number; lg?: number };
	priority?: boolean;
};

// Tri Nguyen: Portrait takes one pixel size, so this renders a phone copy and a desktop copy and shows only the right one with CSS (hidden copies are display:none, so screen readers skip them).
export default function FluidPortrait({
	person,
	shape,
	sizes,
	priority,
}: FluidPortraitProps) {
	const { base, lg } = sizes;
	const copies = lg
		? [
				{ size: base, className: "lg:hidden" },
				{ size: lg, className: "hidden lg:block" },
			]
		: [{ size: base, className: "" }];

	return (
		<>
			{copies.map((copy) => (
				<Portrait
					key={copy.className}
					name={person.name}
					photo={person.photo}
					glass={person.glass}
					shape={shape}
					size={copy.size}
					priority={priority}
					className={copy.className}
				/>
			))}
		</>
	);
}
