import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { type ReactNode, Suspense } from "react";
import { HALL_COPY } from "@/components/hall/content";
import DuskBody from "@/components/storybook/DuskBody";
import HallFrame from "@/components/hall/HallFrame";
import { currentKeeper } from "@/components/hall/load";
import {
	grenze,
	grenzeGotisch,
	metamorphous,
} from "@/components/schedule/sky/fonts";
import ClientToast from "@/components/shared/ClientToast";
import { ROUTES } from "@/components/storybook/routes";

export const metadata: Metadata = { title: HALL_COPY.pageTitle };

// Tri Nguyen: Keeper's Hall frame and admin guard for every /admin page. See components/hall/README.md.
// Routing: middleware.ts keeps /admin sign-in only (not in publicRoutes); currentKeeper (components/hall/load.ts) checks the ADMIN permission here on the server. /hall redirects to /admin (next.config.mjs).
// Non-admins are sent to /pass (which itself sends unregistered accounts to /register), so hackers never see any Hall screen.
// That redirect is only UX: pages render alongside this layout, so the real protection is the server-side checks in each page (app/admin/page.tsx re-checks currentKeeper,
// the HackKit pages check their own permission), in every server action (lib/safe-action.ts adminAction) and in every API route.
// Routes in this frame:
// /admin                       Hall home (page.tsx)
// /admin/users, /users/[slug]  hackers list and one hacker
// /admin/events, /events/new, /events/edit/[slug]  events
// /admin/roles                 keeper roles
// /admin/toggles, /toggles/landing, /toggles/registration, /toggles/dashboard  settings
// /admin/check-in              door check-in scanner
// /admin/scanner/[id]          scanner for one event
export default async function AdminLayout({
	children,
}: {
	children: ReactNode;
}) {
	const { keeper } = await currentKeeper();
	if (!keeper) redirect(ROUTES.pass);

	// Tri Nguyen: Dusk sky of the Hall (Figma page 537:18 "Signed in · Dusk v2"). cq-dusk (globals.css) gives the HackKit forms and tables dusk shadcn colors, and DuskBody does the same for portals on <body>.
	return (
		<div
			className={`cq-dusk ${grenze.variable} ${grenzeGotisch.variable} ${metamorphous.variable} min-h-dvh bg-gradient-to-b from-cq-dusk-5 via-cq-dusk-6 to-cq-dusk-7 font-grenze text-cq-cream`}
		>
			<ClientToast duration={2500} position="top-right" />
			<DuskBody />
			<HallFrame
				name={`${keeper.firstName} ${keeper.lastName}`}
				role={keeper.role?.name ?? HALL_COPY.keeper}
				photo={keeper.profilePhoto}
			>
				<Suspense
					fallback={
						<p className="text-cq-cream/70">{HALL_COPY.loading}</p>
					}
				>
					{children}
				</Suspense>
			</HallFrame>
		</div>
	);
}
