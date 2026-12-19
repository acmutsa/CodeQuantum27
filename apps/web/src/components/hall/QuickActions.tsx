import { Calendar, ChevronRight, Settings, UserPlus } from "lucide-react";
import Link from "next/link";
import { HALL_ACTIONS, HALL_COPY } from "./content";

const ICONS = {
	userPlus: UserPlus,
	calendar: Calendar,
	settings: Settings,
};

// Tri Nguyen: Phone-only shortcuts to the HackKit admin pages (HALL_ACTIONS in content.ts). Desktop has the same links in the sidebar.
export default function QuickActions({
	className = "",
}: {
	className?: string;
}) {
	return (
		<section className={className}>
			<h2 className="font-metamorphous text-2xl font-bold text-cq-cream">
				{HALL_COPY.quickActions}
			</h2>
			<ul className="mt-3 divide-y divide-cq-rolegold/15 overflow-hidden rounded-2xl border border-cq-rolegold/25 bg-cq-dusk-7/[0.62]">
				{HALL_ACTIONS.map((action) => {
					const Icon = ICONS[action.icon];
					return (
						<li key={action.label}>
							<Link
								href={action.href}
								className="flex min-h-[72px] items-center gap-4 px-4 hover:bg-cq-cream/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cq-rolegold"
							>
								<span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-cq-night text-cq-rolegold">
									<Icon aria-hidden className="size-5" />
								</span>
								<span className="min-w-0 flex-1">
									<span className="block font-bold text-cq-cream">
										{action.label}
									</span>
									<span className="block text-[13px] text-cq-cream/70">
										{action.note}
									</span>
								</span>
								<ChevronRight
									aria-hidden
									className="size-5 text-cq-cream/70"
								/>
							</Link>
						</li>
					);
				})}
			</ul>
		</section>
	);
}
