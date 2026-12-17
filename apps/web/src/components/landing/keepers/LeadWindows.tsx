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

// Tri Nguyen: The seven stained glass windows (LANDING_WINDOWS). Desktop: one row (leads, the two directors in the middle, leads), all the same size.
// Phones: directors on top (CSS order moves them first), then the five leads two per row, the last one centered on its own row.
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
							"last:odd:col-span-2 lg:last:odd:col-span-1",
						)}
					>
						<Reveal delayMs={index * 80}>
							<LeadWindow person={person} />
						</Reveal>
					</li>
				);
			})}
		</ul>
	);
}

// Tri Nguyen: Every window, directors included, is drawn at the Figma lead size so the row reads as one even set. Figma draws the window 196 x 312; leads use it 156 wide.
const WINDOW_WIDTH = 156;
const WINDOW_HEIGHT = Math.round((WINDOW_WIDTH * 312) / 196);

// Tri Nguyen: Portrait is drawn at WINDOW_WIDTH and scaled with --s, so the frame stays crisp and every breakpoint is one CSS variable.
// Phones: 118 wide. Desktop: full size, since the 1440 stage has room for all seven.
function LeadWindow({ person }: { person: Organizer }) {
	return (
		<figure className="flex flex-col items-center">
			<div
				className="relative [--s:0.756] lg:[--s:1]"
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
			{/* Tri Nguyen: Plaque under the sill. A little wider than the window, like Figma. Moonlit gold because the windows sit on the night sky.
				Names wrap below lg so a long one ("Marcopolo Agostadero") never runs off a 320px phone; desktop always has room for one line. */}
			<figcaption className="-mx-5 mt-4 flex flex-col items-center gap-0.5 text-center">
				<span
					className={cn(
						"text-balance font-gotisch text-[21px] font-bold leading-tight lg:whitespace-nowrap lg:text-2xl",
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
