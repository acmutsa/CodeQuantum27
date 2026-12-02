import { SignOutButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { ROUTES } from "@/components/storybook/routes";
import { HALL_COPY, HALL_SEAL } from "./content";
import { Wordmark } from "./HallFrame";

const BUTTON =
	"flex min-h-[52px] w-full items-center justify-center rounded-[14px] border-[1.5px] border-cq-ink font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cq-parchment";

// Tri Nguyen: "This hall is for Keepers" (Figma "Admin / Mobile — 11 Not a Keeper"). app/admin/layout.tsx shows it to signed-in accounts without the ADMIN permission.
// "Back to my pass" goes to /pass (which itself sends unregistered accounts to /register); "Switch account" signs out to /sign-in.
export default function NotKeeper({ email }: { email?: string }) {
	const copy = HALL_COPY.notKeeper;
	return (
		<div className="relative flex min-h-dvh flex-col overflow-hidden">
			<header className="flex h-16 items-center border-b border-[#D9C49A] bg-[#FBF5E6] px-4 lg:px-12">
				<Wordmark />
			</header>
			<main className="relative z-10 mx-auto flex w-full max-w-[400px] flex-1 flex-col items-center justify-center gap-5 px-8 pb-40 text-center">
				<Image
					src={HALL_SEAL}
					alt=""
					width={150}
					height={150}
					className="size-[140px]"
				/>
				<h1 className="font-gotisch text-[32px] font-bold leading-tight text-cq-ink">
					{copy.title}
				</h1>
				<p className="text-[17px] leading-snug text-cq-muted">
					{email ? copy.body(email) : copy.bodyNoEmail}
				</p>
				<div className="mt-2 flex w-full flex-col gap-4">
					<Link
						href={ROUTES.pass}
						className={`${BUTTON} bg-cq-ink text-[#FFFCF4] hover:bg-cq-title`}
					>
						{copy.backToPass}
					</Link>
					<SignOutButton redirectUrl="/sign-in">
						<button
							type="button"
							className={`${BUTTON} text-cq-ink hover:bg-cq-sand`}
						>
							{copy.switchAccount}
						</button>
					</SignOutButton>
				</div>
			</main>
			{/* Tri Nguyen: Faint peaks at the bottom, the same art as the pass backdrop (public/img/schedule). */}
			<Image
				src="/img/schedule/peaks-a.png"
				alt=""
				aria-hidden
				width={600}
				height={235}
				unoptimized
				className="pointer-events-none absolute -bottom-6 left-1/2 w-[600px] max-w-none -translate-x-1/2 opacity-50"
			/>
		</div>
	);
}
