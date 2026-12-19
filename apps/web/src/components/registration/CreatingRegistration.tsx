import { ThreeCircles } from "react-loader-spinner";
import { CircleCheckBig } from "lucide-react";

interface CreatingRegistrationProps {
	hasSuccess: boolean | undefined;
	isLoading: boolean;
}
export default function CreatingRegistration(props: CreatingRegistrationProps) {
	const { hasSuccess, isLoading } = props;

	const isLoadingState = isLoading && !hasSuccess;
	const hasSuccessState = hasSuccess && isLoading;

	const message = isLoadingState
		? "Creating Your Registration..."
		: hasSuccessState
			? "Registration successfully created! Redirecting to the dashboard..."
			: "Something Went Wrong. Please Try Again.";

	// Tri Nguyen: fixed, so the panel covers the whole window instead of hanging off the /register form card (the card is position: relative).
	return (
		<main className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-y-20 bg-background">
			<h1 className="w-full px-2 text-center text-3xl font-black md:px-0">
				{message}
			</h1>
			{hasSuccessState ? (
				<CircleCheckBig size={80} color="#16a34a" />
			) : (
				<ThreeCircles
					height="80"
					width="80"
					color="hsl(var(--primary))"
					ariaLabel="bars-loading"
					wrapperStyle={{}}
					wrapperClass=""
					visible={true}
				/>
			)}
		</main>
	);
}
