import LandingPage from "@/components/landing/LandingPage";

// Tri Nguyen: Home route (/). The storybook landing page lives in components/landing.
export default function Home() {
	return <LandingPage />;
}

export const revalidate = 30;
