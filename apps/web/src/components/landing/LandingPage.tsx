import {
	grenze,
	grenzeGotisch,
	metamorphous,
} from "@/components/schedule/sky/fonts";
import StoryFooter from "@/components/storybook/StoryFooter";
import StoryNav from "@/components/storybook/StoryNav";
import { ROUTES } from "@/components/storybook/routes";
import Screen from "@/components/storybook/screen/Screen";
import ScreenScroll from "@/components/storybook/screen/ScreenScroll";
import AboutSection from "./AboutSection";
import { TRACKS_COPY } from "./content";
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
				{/* Tri Nguyen: Each screen is painted behind its stage so the dark page canvas never shows around a zoomed stage: its own dusk color on the top half and the next section's color on the bottom half, the color its bottom ridge fills with (dusk-1 to dusk-7, top to bottom). That hides the empty band above or below a stage and the sub-pixel seam where two screens meet. */}
				{/* The hero screen's top half is the flat sky color along the top edge of the hero backdrop art (#9291B0, same as HeroSection's desktop color) instead of dusk-1, so the band above a short stage and the strip beside the sky in the gutters blend into the sky. Change both if the backdrop art changes. */}
				<Screen
					belowNav
					className="bg-gradient-to-b from-cq-dusk-1 from-50% to-cq-dusk-2 to-50% lg:from-[#9291B0]"
				>
					<HeroSection />
				</Screen>
				<Screen className="bg-gradient-to-b from-cq-dusk-2 from-50% to-cq-dusk-3 to-50%">
					<AboutSection />
				</Screen>
				{TRACKS_COPY.published && (
					<Screen className="bg-gradient-to-b from-cq-dusk-3 from-50% to-cq-dusk-4 to-50%">
						<TracksSection />
					</Screen>
				)}
				{/* Tri Nguyen: flow, because the four sponsor tiers make this section taller than one screen. */}
				<Screen
					fit="flow"
					className={`bg-gradient-to-b ${TRACKS_COPY.published ? "from-cq-dusk-4" : "from-cq-dusk-3"} from-50% to-cq-dusk-5 to-50%`}
				>
					<PatronsSection blendTop={!TRACKS_COPY.published} />
				</Screen>
				<Screen
					fit="flow"
					className="bg-gradient-to-b from-cq-dusk-5 from-50% to-cq-dusk-6 to-50%"
				>
					<KeepersSection />
				</Screen>
				<Screen
					fit="flow"
					className="bg-gradient-to-b from-cq-dusk-6 from-50% to-cq-dusk-7 to-50%"
				>
					<FaqSection />
				</Screen>
			</main>
			<Screen className="bg-cq-dusk-7">
				{/* Tri Nguyen: Dusk footer, Figma "Footer (plain)" (481:279 desktop, 486:277 phone): no goodbye dragon, since Figma draws none here. */}
				<StoryFooter />
			</Screen>
		</div>
	);
}
