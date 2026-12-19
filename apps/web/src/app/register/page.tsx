import c from "config";
import RegisterForm from "@/components/registration/RegisterForm";
import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import StoryNav from "@/components/storybook/StoryNav";
import { ROUTES } from "@/components/storybook/routes";
import Link from "next/link";
import { redisMGet } from "@/lib/utils/server/redis";
import { parseRedisBoolean } from "@/lib/utils/server/redis";
import { Button } from "@/components/shadcn/ui/button";
import { getHacker } from "db/functions";
import PageDragon from "@/components/landing/PageDragon";
import FinaleTransition from "@/components/schedule/sky/FinaleTransition";
import ScheduleHero from "@/components/schedule/sky/ScheduleHero";
import {
	grenze,
	grenzeGotisch,
	metamorphous,
} from "@/components/schedule/sky/fonts";
import DuskBody from "@/components/storybook/DuskBody";
import StoryFooter from "@/components/storybook/StoryFooter";

// Tri Nguyen: /register (sign-in required by middleware.ts). Signed-out visitors go to /sign-up and registered hackers go to /pass before anything renders.
// When registration is open (redis config:registration:registrationEnabled, set in /admin/toggles/registration) it shows the dusk page (Figma option B, 563:564 desktop and 563:840 phones):
// the /schedule hero titled "Register", the welcome lines, RegisterForm on a dusk card, and the /schedule finale and dusk footer. Otherwise it shows the closed message below.
export default async function Page() {
	const { userId } = await auth();
	if (!userId) return redirect("/sign-up");

	const user = await currentUser();
	if (!user) return redirect("/sign-up");

	const registration = await getHacker(userId);
	// Tri Nguyen: Already registered (hackerData row, which /pass requires) → straight to the Hacker Pass (no approval or RSVP step for CodeQuantum).
	if (registration?.hackerData) return redirect("/pass");

	const [defaultRegistrationEnabled]: (string | null)[] = await redisMGet(
		"config:registration:registrationEnabled",
	);

	if (parseRedisBoolean(defaultRegistrationEnabled, true) === true) {
		return (
			<div
				className={`${grenze.variable} ${grenzeGotisch.variable} ${metamorphous.variable} overflow-x-clip bg-cq-dusk-2 font-grenze text-cq-cream motion-safe:animate-cq-page-in`}
			>
				{/* Tri Nguyen: Selects, comboboxes and dialogs in the form mount on <body>, so DuskBody gives them the dusk colors too. */}
				<DuskBody />
				<StoryNav current={ROUTES.register} dusk />
				<main>
					<ScheduleHero title="Register" headingId="register-title" />
					<div className="relative mx-auto max-w-[1440px] px-5">
						{/* Tri Nguyen: Bank dragon in the top right margin, as on /schedule (Figma 563:739, 240 x 137 at 1120, 120). Desktop only. */}
						<PageDragon
							pose="fly"
							from="right"
							flip
							sizes="240px"
							className="right-[5.56%] top-[120px] z-20 hidden aspect-[240/137] w-[16.67%] lg:block"
						/>
						{/* Tri Nguyen: Figma 563:761 to 563:763 (desktop) and 563:1024 to 563:1026 (phones). */}
						<div className="pt-[34px] text-center lg:pt-10">
							<h2 className="font-metamorphous text-[30px] leading-tight text-cq-rolegold lg:text-[44px]">
								Welcome Hacker!
							</h2>
							<p className="mx-auto mt-1 max-w-[342px] text-[15px] font-medium lg:mt-4 lg:max-w-none lg:text-xl">
								Please fill out the form below to complete your
								registration for {c.hackathonName}.
							</p>
							<p className="mt-4 text-sm text-cq-cream/80 lg:mt-3 lg:text-base">
								Psttt... Running into an issue? Let us know on{" "}
								<Link
									className="text-cq-rolegold underline"
									href={c.links.discord}
								>
									Discord
								</Link>
								!
							</p>
						</div>
						{/* Tri Nguyen: Dusk form card (Figma 563:764, 800 wide on desktop). .cq-dusk plus .registration-form (globals.css) restyle every shadcn input, select, checkbox and error message inside it. */}
						<div className="registration-form cq-dusk relative z-10 mx-auto mt-7 max-w-[800px] rounded-xl border border-cq-rolegold/45 bg-card p-5 text-lg text-card-foreground shadow-xl lg:mt-9 lg:p-10">
							<RegisterForm
								defaultEmail={
									user.emailAddresses[0]?.emailAddress || ""
								}
							/>
						</div>
					</div>
					{/* Tri Nguyen: The schedule's finale scene (meadow, sleeping dragon, sword, ridge) closes the page into the footer, without the waving goodbye dragon. */}
					<div className="mt-12 lg:mt-[110px]">
						<FinaleTransition goodbye={false} />
					</div>
				</main>
				<StoryFooter />
			</div>
		);
	}

	return (
		<main className="flex min-h-screen flex-col items-center justify-center px-2">
			<div className="max-w-screen fixed left-1/2 top-[calc(50%+7rem)] h-[40vh] w-[800px] -translate-x-1/2 -translate-y-1/2 scale-150 overflow-x-hidden bg-hackathon opacity-30 blur-[100px] will-change-transform" />
			<h2 className="text-4xl font-extrabold">{c.hackathonName}</h2>
			<h1 className="mb-10 pb-5 text-6xl font-extrabold text-hackathon dark:bg-gradient-to-t dark:from-hackathon/80 dark:to-white dark:bg-clip-text dark:text-transparent md:text-8xl">
				Registration
			</h1>
			<div className="relative z-10 flex aspect-video w-full max-w-[500px] flex-col items-center justify-center gap-y-4 rounded-xl bg-white px-5 py-4 backdrop-blur transition dark:bg-white/[0.08]">
				<h2 className="text-center text-2xl font-black">
					Registration Is Currently Closed
				</h2>
				<p className="text-center font-bold">
					If you believe this is a mistake or have any questions, feel
					free to reach out to us at {c.issueEmail}!
				</p>

				<Link href={"/"}>
					<Button>Return Home</Button>
				</Link>
				<p className="text-center text-sm">
					Already registered?
					<Link className="pl-1 underline" href={"/sign-in"}>
						Sign-in.
					</Link>
				</p>
			</div>
		</main>
	);
}
