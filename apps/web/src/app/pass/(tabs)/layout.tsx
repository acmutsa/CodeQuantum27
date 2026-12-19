import type { CSSProperties, ReactNode } from "react";
import { requirePass } from "@/components/pass/load";
import PassBackdrop from "@/components/pass/PassBackdrop";
import PassTabs from "@/components/pass/PassTabs";
import { grenze, grenzeGotisch, metamorphous } from "@/components/schedule/sky/fonts";
import { ROUTES } from "@/components/storybook/routes";
import StoryNav from "@/components/storybook/StoryNav";

// Tri Nguyen: Shared frame for the four Hacker Pass tabs. "(tabs)" is a route group, so URLs stay /pass, /pass/quests, /pass/leaderboard, /pass/points.
// Routing: middleware.ts keeps /pass/* sign-in only (not in publicRoutes); requirePass (components/pass/load.ts) then sends unregistered users to /register.
// Dusk v2 look (Figma page 537:18 "Signed in · Dusk v2"): the landing sky gradient with cream text. --accent is the hacker's class color, now only used for the class title on the parchment card.
export default async function PassLayout({ children }: { children: ReactNode }) {
	const { hackerClass } = await requirePass();

	return (
		<div
			className={`${grenze.variable} ${grenzeGotisch.variable} ${metamorphous.variable} min-h-dvh bg-gradient-to-b from-cq-dusk-1 via-cq-dusk-2 to-cq-dusk-4 font-grenze text-cq-cream`}
			style={{ "--accent": hackerClass.accent } as CSSProperties}
		>
			<StoryNav current={ROUTES.pass} dusk />
			<PassTabs />
			<main className="relative min-h-[calc(100dvh-4rem)] overflow-hidden pb-28 lg:pb-10">
				<PassBackdrop dragon={hackerClass.dragon} />
				<div className="relative mx-auto max-w-[1104px] px-3 lg:px-6 xl:px-0">
					{children}
				</div>
			</main>
		</div>
	);
}
