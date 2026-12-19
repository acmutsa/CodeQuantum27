import { SignIn } from "@clerk/nextjs";

export default function Page() {
	return (
		<div className="flex min-h-screen items-center justify-center">
			{/* Tri Nguyen: Hackers land on their Hacker Pass (/pass) after signing in. */}
			<SignIn fallbackRedirectUrl={"/pass"} />
		</div>
	);
}
