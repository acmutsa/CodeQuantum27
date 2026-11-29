import Reveal from "@/components/schedule/sky/Reveal";
import {
	DIRECTORS,
	LANDING_WINDOWS,
	type Organizer,
} from "@/components/storybook/order";
import { MOONLIT_TEXT } from "@/components/storybook/NightValley";
import Portrait from "@/components/storybook/Portrait";
import { cn } from "@/lib/utils/client/cn";

const DIRECTOR_IDS = new Set(DIRECTORS.map((director) => director.id));

// Tri Nguyen: The six stained glass windows. Desktop: one row (leads, the two bigger directors in the middle, leads).
// Phones: directors on top, then the four leads in a 2 x 2 grid (CSS order moves the directors first).
export default function LeadWindows() {
	return (
		<ul className="relative z-10 mx-auto grid w-fit grid-cols-2 justify-items-center gap-x-8 gap-y-12 px-5 lg:flex lg:items-end lg:gap-[34px]">
			{LANDING_WINDOWS.map((person, index) => {
				const isDirector = DIRECTOR_IDS.has(person.id);
				return (
					<li
						key={person.id}
						className={cn(
							isDirector && "order-first lg:order-none",
						)}
					>
						<Reveal delayMs={index * 80}>
							<LeadWindow
								person={person}
								isDirector={isDirector}
							/>
						</Reveal>
					</li>
				);
			})}
		</ul>
	);
}

// Tri Nguyen: Portrait is drawn at its Figma desktop width (196 or 156) and scaled with --s, so the frame stays crisp and every breakpoint is one CSS variable.
// Phones: 140 and 118 wide. Desktop: Figma size, since the 1440 stage always has room for all six.
function LeadWindow({
	person,
	isDirector,
}: {
	person: Organizer;
	isDirector: boolean;
}) {
	const width = isDirector ? 196 : 156;
	const height = Math.round((width * 312) / 196);

	return (
		<figure className="flex flex-col items-center">
			<div
				className={cn(
					"relative",
					isDirector
						? "[--s:0.714] lg:[--s:1]"
						: "[--s:0.756] lg:[--s:1]",
				)}
				style={{
					width: `calc(${width}px * var(--s))`,
					height: `calc(${height}px * var(--s))`,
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
						size={width}
					/>
				</div>
			</div>
			{/* Tri Nguyen: Plaque under the sill. A little wider than the window, like Figma. Moonlit gold because the windows sit on the night sky. */}
			<figcaption className="-mx-5 mt-4 flex flex-col items-center gap-0.5 text-center">
				<span
					className={cn(
						"whitespace-nowrap font-gotisch text-[21px] font-bold leading-tight lg:text-2xl",
						MOONLIT_TEXT,
					)}
				>
					{person.name}
				</span>
				<span
					className={cn(
						"whitespace-nowrap font-grenze text-sm italic lg:text-base",
						MOONLIT_TEXT,
					)}
				>
					{person.role}
				</span>
			</figcaption>
		</figure>
	);
}
