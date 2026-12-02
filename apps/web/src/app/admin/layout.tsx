import type { Metadata } from "next";
import { type ReactNode, Suspense } from "react";
import { HALL_COPY } from "@/components/hall/content";
import HallFrame from "@/components/hall/HallFrame";
import LightBody from "@/components/hall/LightBody";
import { currentKeeper } from "@/components/hall/load";
import NotKeeper from "@/components/hall/NotKeeper";
import { grenze, grenzeGotisch } from "@/components/schedule/sky/fonts";
import ClientToast from "@/components/shared/ClientToast";

export const metadata: Metadata = { title: HALL_COPY.pageTitle };

// Tri Nguyen: Keeper's Hall frame and admin guard for every /admin page. See components/hall/README.md.
// Routing: middleware.ts keeps /admin sign-in only (not in publicRoutes); currentKeeper (components/hall/load.ts) checks the ADMIN permission here on the server. /hall redirects to /admin (next.config.mjs).
// Non-admins get the "This hall is for Keepers" screen instead of the page. Each HackKit page below still runs its own finer permission check.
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
	const { user, keeper } = await currentKeeper();

	// Tri Nguyen: cq-light (globals.css) puts the parchment shadcn colors back on the HackKit forms and tables, since <body> carries the dark theme.
	return (
		<div
			className={`cq-light ${grenze.variable} ${grenzeGotisch.variable} min-h-dvh bg-cq-parchment font-grenze text-cq-ink`}
		>
			{keeper ? (
				<>
					<ClientToast duration={2500} position="top-right" />
					<LightBody />
					<HallFrame
						name={`${keeper.firstName} ${keeper.lastName}`}
						role={keeper.role?.name ?? HALL_COPY.keeper}
						photo={keeper.profilePhoto}
					>
						<Suspense
							fallback={
								<p className="text-cq-muted">
									{HALL_COPY.loading}
								</p>
							}
						>
							{children}
						</Suspense>
					</HallFrame>
				</>
			) : (
				<NotKeeper email={user?.email} />
			)}
		</div>
	);
}
