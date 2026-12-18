import { grenze, grenzeGotisch, metamorphous } from "@/components/schedule/sky/fonts";
import StoryFooter from "@/components/storybook/StoryFooter";
import StoryNav from "@/components/storybook/StoryNav";
import { ROUTES } from "@/components/storybook/routes";
import Screen from "@/components/storybook/screen/Screen";
import ScreenScroll from "@/components/storybook/screen/ScreenScroll";
import AboutSection from "./AboutSection";
import FaqSection from "./FaqSection";
import HeroSection from "./HeroSection";
import KeepersSection from "./KeepersSection";
import PatronsSection from "./PatronsSection";
import TracksSection from "./TracksSection";

// Tri Nguyen: Storybook landing page (Figma "Landing · Dusk v2 · scenes", desktop and mobile). Rendered by app/page.tsx.
// Chapters in order: Hero, About, Quest Board (tracks), Patrons (sponsors), Keepers (The Team), FAQ, Footer. Routing notes are in components/storybook/README.md.
export default function LandingPage() {
	return (
		<div
			className={`${grenze.variable} ${grenzeGotisch.variable} ${metamorphous.variable} w-full overflow-x-clip bg-cq-dusk-1 font-grenze text-cq-cream motion-safe:animate-cq-page-in`}
		>
			{/* Tri Nguyen: The nav carries the official MLH trust badge, which MLH requires on the site. */}
			<StoryNav current={ROUTES.home} mlhBadge dusk />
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
			{/* Tri Nguyen: The screen centers the footer in a full window, so it takes the footer color too; otherwise the light page canvas shows as a band above and below it. */}
			<Screen className="bg-cq-dusk-7">
				{/* Tri Nguyen: Dusk footer, Figma "Footer (plain)" (481:279 desktop, 486:277 phone): no castle strip and no goodbye dragon, since Figma draws neither here. */}
				<StoryFooter dusk landscape={false} />
			</Screen>
		</div>
	);
}
