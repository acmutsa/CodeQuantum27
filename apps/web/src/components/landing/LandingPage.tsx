import MLHBadge from "@/components/landing/MLHBadge";
import { grenze, grenzeGotisch } from "@/components/schedule/sky/fonts";
import StoryFooter from "@/components/storybook/StoryFooter";
import StoryNav from "@/components/storybook/StoryNav";
import { ROUTES } from "@/components/storybook/routes";
import Screen from "@/components/storybook/screen/Screen";
import ScreenScroll from "@/components/storybook/screen/ScreenScroll";
import AboutSection from "./AboutSection";
import FaqSection from "./FaqSection";
import HeroSection from "./HeroSection";
import JourneySection from "./JourneySection";
import KeepersSection from "./KeepersSection";
import PageDragon from "./PageDragon";
import PatronsSection from "./PatronsSection";
import TracksSection from "./TracksSection";

// Tri Nguyen: Storybook landing page (Figma "Idea C · Book + Organizers", desktop and mobile). Rendered by app/page.tsx.
// Chapters in order: Hero, I About, II Tracks (book), III Journey, Patrons, V Keepers (organizers), FAQ, Footer. Routing notes are in components/storybook/README.md.
export default function LandingPage() {
	return (
		<div
			className={`${grenze.variable} ${grenzeGotisch.variable} w-full overflow-x-clip bg-cq-parchment font-grenze text-cq-ink motion-safe:animate-cq-page-in`}
		>
			<StoryNav current={ROUTES.home} />
			{/* Tri Nguyen: Official MLH trust badge, required on the site. Keep every z-index on this page below the badge (z-50). */}
			<MLHBadge />
			<ScreenScroll />
			<main>
				<Screen belowNav>
					<HeroSection />
				</Screen>
				<Screen>
					<AboutSection />
				</Screen>
				<Screen>
					<TracksSection />
				</Screen>
				<Screen>
					<JourneySection />
				</Screen>
				{/* Tri Nguyen: flow, because the four sponsor tiers make this section taller than one screen. */}
				<Screen fit="flow">
					<PatronsSection />
				</Screen>
				<Screen fit="flow">
					<KeepersSection />
				</Screen>
				<Screen fit="flow">
					<FaqSection />
				</Screen>
			</main>
			<Screen>
				{/* Tri Nguyen: StoryFooter is shared, so the landing page adds its own dragon around it: waving goodbye over the lake, right of the castle (desktop). */}
				<div className="relative">
					<StoryFooter />
					<PageDragon
						pose="goodbye"
						from="right"
						sizes="160px"
						className="hidden aspect-[297/192] w-[160px] lg:left-[940px] lg:top-[470px] lg:block"
					/>
				</div>
			</Screen>
		</div>
	);
}
