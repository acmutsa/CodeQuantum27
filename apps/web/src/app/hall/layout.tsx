import type { Metadata } from "next";
import type { ReactNode } from "react";
import { HALL_COPY } from "@/components/hall/content";
import HallFrame from "@/components/hall/HallFrame";
import { currentKeeper } from "@/components/hall/load";
import NotKeeper from "@/components/hall/NotKeeper";
import { grenze, grenzeGotisch } from "@/components/schedule/sky/fonts";

export const metadata: Metadata = { title: HALL_COPY.pageTitle };

// Tri Nguyen: Frame and admin guard for every /hall page (Keeper's Hall, the admin home). See components/hall/README.md.
// Routing: middleware.ts keeps /hall sign-in only (not in publicRoutes); currentKeeper (components/hall/load.ts) then checks the ADMIN permission here on the server.
// Non-admins get the "This hall is for Keepers" screen instead of the page. The tools themselves stay in the HackKit /admin pages, which the Hall links to.
export default async function HallLayout({
	children,
}: {
	children: ReactNode;
}) {
	const { user, keeper } = await currentKeeper();

	return (
		<div
			className={`${grenze.variable} ${grenzeGotisch.variable} min-h-dvh bg-cq-parchment font-grenze text-cq-ink`}
		>
			{keeper ? (
				<HallFrame
					name={`${keeper.firstName} ${keeper.lastName}`}
					role={keeper.role?.name ?? HALL_COPY.keeper}
					photo={keeper.profilePhoto}
				>
					{children}
				</HallFrame>
			) : (
				<NotKeeper email={user?.email} />
			)}
		</div>
	);
}
