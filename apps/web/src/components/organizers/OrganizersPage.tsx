import MLHBadge from "@/components/landing/MLHBadge";
import { grenze, grenzeGotisch } from "@/components/schedule/sky/fonts";
import StoryFooter from "@/components/storybook/StoryFooter";
import StoryNav from "@/components/storybook/StoryNav";
import { ROUTES } from "@/components/storybook/routes";
import Screen from "@/components/storybook/screen/Screen";
import ScreenScroll from "@/components/storybook/screen/ScreenScroll";
import CrownTier from "./CrownTier";
import GuildsTier from "./GuildsTier";
import JoinCta from "./JoinCta";
import OrderHeader from "./OrderHeader";

// Tri Nguyen: /organizers page (Figma "Organizers Page v2 · Illustrated banners", desktop and mobile). Rendered by app/organizers/page.tsx.
// Order: header with guild banners, Tier I (directors), Tier II (guilds joined by the magic road), the organizer call, then the night footer (StoryFooter night, only this page uses it).
// All people come from storybook/order.ts and all wording from ./content.ts.
// Tri Nguyen: Desktop is one continuous page like the Figma frame: the page sits on a single 1440 flow stage zoomed by width, with no snapping and no screen fade, so the sky and the magic road run unbroken.
// The footer gets its own fit="screen" Screen like the landing one, so the end of the page shows the whole footer in one window and nothing of the call above it.
export default function OrganizersPage() {
	return (
		<div
			className={`${grenze.variable} ${grenzeGotisch.variable} w-full overflow-x-clip bg-cq-parchment font-grenze text-cq-ink motion-safe:animate-cq-page-in`}
		>
			{/* Tri Nguyen: Dark nav to match the night sky. */}
			<StoryNav current={ROUTES.organizers} tone="night" />
			{/* Tri Nguyen: Official MLH trust badge, required on the site. Keep every z-index on this page below the badge (z-50). */}
			<MLHBadge />
			<ScreenScroll snap={false} />
			<Screen fit="flow" belowNav>
				<main>
					<OrderHeader />
					<CrownTier />
					<GuildsTier />
					<JoinCta />
				</main>
			</Screen>
			{/* Tri Nguyen: Night color behind the footer stage too, so a footer shrunk to fit a short window has no parchment bands beside it. */}
			<Screen className="bg-cq-ink">
				<StoryFooter night />
			</Screen>
		</div>
	);
}
