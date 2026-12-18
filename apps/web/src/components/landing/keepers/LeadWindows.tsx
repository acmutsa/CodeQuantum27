import Reveal from "@/components/schedule/sky/Reveal";
import { LANDING_WINDOWS, type Organizer } from "@/components/storybook/order";
import Portrait from "@/components/storybook/Portrait";
import { cn } from "@/lib/utils/client/cn";

// Tri Nguyen: The seven stained glass windows (LANDING_WINDOWS), Figma Dusk v2 481:189 (desktop) and 486:188 (phones). Desktop: one row, 182px between centers, the director dead center and drawn bigger than the leads (the co-director is lead sized).
// Phones: the director on top alone (CSS order moves it first), then the six leads two per row.
export default function LeadWindows() {
	return (
		<ul className="relative z-10 mx-auto grid w-fit grid-cols-2 justify-items-center gap-y-8 lg:flex lg:items-start lg:gap-0">
			{LANDING_WINDOWS.map((person, index) => {
				const isDirector = person.role === "Director";
				return (
					<li
						key={person.id}
						className={cn(
							"w-[174px] lg:w-[182px]",
							// Tri Nguyen: The director's window is 20px taller each side, so the leads sit 20px lower on desktop to share its middle line.
							isDirector
								? "order-first col-span-2 w-full lg:order-none lg:w-[182px]"
								: "lg:mt-5",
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

// Tri Nguyen: Window widths from Figma: leads 150 (136 on phones), the director 172 (160 on phones). Portrait is drawn at the desktop width and scaled with --s, so the frame stays crisp and every breakpoint is one CSS variable.
const LEAD_WIDTH = 150;
const DIRECTOR_WIDTH = 172;

function LeadWindow({ person }: { person: Organizer }) {
	const isDirector = person.role === "Director";
	const width = isDirector ? DIRECTOR_WIDTH : LEAD_WIDTH;
	const height = Math.round((width * 669) / 450);
	return (
		<figure className="flex flex-col items-center">
			<div
				className={cn(
					"relative lg:[--s:1]",
					isDirector ? "[--s:0.93]" : "[--s:0.907]",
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
			{/* Tri Nguyen: Plaque under the sill: cream name, gold role, like Figma. Names wrap below lg so a long one ("Marcopolo Agostadero") never runs off a 320px phone; desktop always has room for one line. */}
			<figcaption className="-mx-5 mt-2 flex flex-col items-center text-center lg:mt-3">
				<span className="text-balance font-grenze text-[15px] font-semibold leading-snug text-cq-cream lg:whitespace-nowrap lg:text-lg">
					{person.name}
				</span>
				<span className="whitespace-nowrap font-grenze text-xs leading-snug text-cq-rolegold lg:text-[15px]">
					{person.role}
				</span>
			</figcaption>
		</figure>
	);
}
