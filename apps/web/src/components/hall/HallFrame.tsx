import { SignOutButton } from "@clerk/nextjs";
import c from "config";
import { LogOut } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { POP_GROUP } from "@/components/storybook/pop";
import { ROUTES } from "@/components/storybook/routes";
import { HALL_COPY, HALL_EMBLEM } from "./content";
import { HallBottomNav, HallSideNav } from "./HallNav";

type HallFrameProps = {
	// Tri Nguyen: Display strings only (built in app/admin/layout.tsx from the keeper's user row), never the Clerk ID.
	name: string;
	role: string;
	photo: string | null;
	children: ReactNode;
};

// Tri Nguyen: Crest + "CodeQuantum" in light ink on the night bars, back to the landing page (/). Same logo and hover as StoryNav.
function Wordmark({ children }: { children?: ReactNode }) {
	return (
		<Link
			href={ROUTES.home}
			className="group flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-rolegold"
		>
			<Image
				src={c.icon.sm}
				alt=""
				width={36}
				height={36}
				className="size-8 transition-transform duration-200 ease-out motion-safe:group-hover:-rotate-6 lg:size-9"
			/>
			<span className="flex flex-col">
				<span
					className={`inline-block origin-bottom-left font-gotisch text-[22px] font-bold leading-tight ${POP_GROUP} text-cq-cream`}
				>
					{c.hackathonName}
				</span>
				{children}
			</span>
		</Link>
	);
}

// Tri Nguyen: Frame for every /admin page (the Hall home and every HackKit admin tool) (Figma "Admin / Mobile — 1 Hall" and "Admin / Desktop — Hall").
// Dusk look from Figma page 537:18 "Signed in · Dusk v2": night bars (bg-cq-night) over the dusk sky that app/admin/layout.tsx paints.
// Phones: top bar with the "Keeper" pill and a fixed bottom nav. Desktop (lg+): a 264px night sidebar that stays in view, with the keeper emblem, the keeper card and Sign out (→ /) at the bottom.
export default function HallFrame({
	name,
	role,
	photo,
	children,
}: HallFrameProps) {
	return (
		<div className="lg:flex">
			<aside className="sticky top-0 hidden h-dvh w-[264px] shrink-0 flex-col gap-8 overflow-y-auto border-r border-cq-rolegold/20 bg-cq-night px-4 pb-4 pt-7 lg:flex">
				<div className="px-2">
					<Wordmark>
						<span className="text-[11px] font-semibold tracking-[0.14em] text-cq-rolegold">
							{HALL_COPY.hallLabel}
						</span>
					</Wordmark>
				</div>
				<HallSideNav />
				{/* Tri Nguyen: Keeper emblem (key + lantern) above the keeper card. Decorative, so empty alt. */}
				<Image
					src={HALL_EMBLEM}
					alt=""
					width={120}
					height={138}
					className="mx-auto w-[120px]"
				/>
				{/* Tri Nguyen: Keeper card: photo (or first initial), name and role name from the roles table. */}
				<div className="flex items-center gap-3 rounded-xl bg-cq-dusk-7 p-3">
					<span className="relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-cq-rolegold bg-cq-dusk-5 font-bold text-cq-cream">
						{name.charAt(0)}
						{photo ? (
							// eslint-disable-next-line @next/next/no-img-element -- Tri Nguyen: plain img like the pass avatar (QuestScroll.tsx); photos are Clerk image URLs.
							<img
								src={photo}
								alt=""
								className="absolute inset-0 size-full object-cover"
							/>
						) : null}
					</span>
					<span className="min-w-0 flex-1">
						<span className="block truncate font-bold text-cq-cream">
							{name}
						</span>
						<span className="block truncate text-[13px] text-cq-rolegold">
							{role}
						</span>
					</span>
					<SignOutButton redirectUrl={ROUTES.home}>
						<button
							type="button"
							aria-label={HALL_COPY.signOut}
							className="flex size-11 items-center justify-center rounded-lg text-cq-cream/80 hover:bg-cq-cream/10 hover:text-cq-rolegold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-rolegold"
						>
							<LogOut aria-hidden className="size-5" />
						</button>
					</SignOutButton>
				</div>
			</aside>

			<div className="min-w-0 flex-1">
				<header className="flex h-16 items-center justify-between border-b border-cq-rolegold/30 bg-cq-night px-4 lg:hidden">
					<Wordmark />
					<span className="flex items-center gap-2">
						<span className="flex items-center gap-1.5 rounded-full border-[1.5px] border-cq-rolegold bg-cq-night px-3.5 py-1.5 text-[13px] font-semibold text-cq-rolegold">
							<Image
								src={HALL_EMBLEM}
								alt=""
								width={14}
								height={16}
								className="h-4 w-auto"
							/>
							{HALL_COPY.keeper}
						</span>
						{/* Tri Nguyen: Phone sign out (the desktop one is in the sidebar). Clerk signs out, then goes to /. */}
						<SignOutButton redirectUrl={ROUTES.home}>
							<button
								type="button"
								aria-label={HALL_COPY.signOut}
								className="flex size-11 items-center justify-center rounded-lg text-cq-cream hover:text-cq-rolegold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-rolegold"
							>
								<LogOut aria-hidden className="size-5" />
							</button>
						</SignOutButton>
					</span>
				</header>
				{/* Tri Nguyen: overflow-x-clip keeps wide HackKit tables (users, events) from stretching the page on phones. Their hidden sr-only labels are positioned against this relative main, so they escaped the table's own scroll box and widened the page to ~1000px, which made phones zoom out and push the bottom nav out of reach. clip (not hidden) keeps sticky headers working. */}
				<main className="relative mx-auto max-w-[1176px] overflow-x-clip px-4 pb-28 pt-6 lg:px-10 lg:pb-10 lg:pt-10">
					{children}
				</main>
			</div>

			<HallBottomNav />
		</div>
	);
}
