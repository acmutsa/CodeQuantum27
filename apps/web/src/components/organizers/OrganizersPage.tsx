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
// Tri Nguyen: Desktop shows one section per screen (storybook/screen). The guild cards and the footer are taller than a screen, so they scroll as "flow" sections.
export default function OrganizersPage() {
	return (
		<div
			className={`${grenze.variable} ${grenzeGotisch.variable} w-full overflow-x-clip bg-cq-parchment font-grenze text-cq-ink motion-safe:animate-cq-page-in`}
		>
			<StoryNav current={ROUTES.organizers} />
			{/* Tri Nguyen: Official MLH trust badge, required on the site. Keep every z-index on this page below the badge (z-50). */}
			<MLHBadge />
			<ScreenScroll />
			<main>
				<Screen>
					<OrderHeader />
				</Screen>
				<Screen>
					<CrownTier />
				</Screen>
				<Screen fit="flow">
					<GuildsTier />
				</Screen>
				<Screen>
					<JoinCta />
				</Screen>
			</main>
			<Screen>
				<StoryFooter night />
			</Screen>
		</div>
	);
}
