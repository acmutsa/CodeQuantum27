import type { Metadata } from "next";
import OrganizersPage from "@/components/organizers/OrganizersPage";

export const metadata: Metadata = {
	title: "The Order",
	description: "Meet the organizers behind CodeQuantum.",
};

// Tri Nguyen: /organizers ("Meet the whole order"). Linked from the Keepers section on the landing page.
export default function Page() {
	return <OrganizersPage />;
}
