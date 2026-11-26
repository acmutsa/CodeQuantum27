import Portrait from "@/components/storybook/Portrait";
import type { Organizer } from "@/components/storybook/order";

type FluidPortraitProps = {
	person: Organizer;
	shape: "window" | "pane";
	// Tri Nguyen: Width in px for phones, and optionally from lg (1024px) and from "wide" (1400px, where the 4 guild cards reach Figma's 316px) up.
	sizes: { base: number; lg?: number; wide?: number };
	priority?: boolean;
};

// Tri Nguyen: Portrait takes one pixel size, so this renders one copy per breakpoint and shows only the right one with CSS (hidden copies are display:none, so screen readers skip them).
export default function FluidPortrait({
	person,
	shape,
	sizes,
	priority,
}: FluidPortraitProps) {
	const { base, lg, wide } = sizes;
	const copies = [
		{
			size: base,
			className: lg ? "lg:hidden" : wide ? "min-[1400px]:hidden" : "",
		},
		lg && {
			size: lg,
			className: `hidden lg:block ${wide ? "min-[1400px]:hidden" : ""}`,
		},
		wide && { size: wide, className: "hidden min-[1400px]:block" },
	].filter((copy): copy is { size: number; className: string } =>
		Boolean(copy),
	);

	return (
		<>
			{copies.map((copy) => (
				<Portrait
					key={copy.size}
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
