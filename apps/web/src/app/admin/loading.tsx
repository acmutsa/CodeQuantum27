import Loading from "@/components/shared/Loading";

// Tri Nguyen: Shown inside the Hall frame (app/admin/layout.tsx) while an /admin page loads, so it fills the content area instead of the whole screen.
export default function AdminLoading() {
	return (
		<div className="flex min-h-[60dvh] items-center justify-center">
			<Loading />
		</div>
	);
}
