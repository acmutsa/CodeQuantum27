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
import PatronsSection from "./PatronsSection";
import TracksSection from "./TracksSection";
import StoryDragon from "./hero/StoryDragon";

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
			{/* Tri Nguyen: The dragon that flies in and follows the reader down the page (desktop with motion only). */}
			<StoryDragon />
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
				<Screen>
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
				<StoryFooter />
			</Screen>
		</div>
	);
}
