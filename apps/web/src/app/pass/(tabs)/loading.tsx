import { PASS_COPY } from "@/components/pass/content";

// Tri Nguyen: Shown the moment a pass tab is clicked, while the server loads that tab's data. The nav, tab row and backdrop (layout.tsx) stay on screen; only this area swaps.
// Having a loading.tsx also lets Next prefetch each tab's shell from the tab links, so the switch feels instant.
export default function PassLoading() {
	return (
		<div
			role="status"
			aria-busy
			className="mx-auto flex w-full max-w-[560px] flex-col gap-4 py-6 motion-safe:animate-pulse lg:py-10"
		>
			<span className="sr-only">{PASS_COPY.loading}</span>
			<div className="h-10 w-2/3 rounded-lg bg-cq-dusk-7/40" />
			<div className="h-24 rounded-2xl bg-cq-dusk-7/40" />
			{[0, 1, 2, 3].map((row) => (
				<div key={row} className="h-14 rounded-xl bg-cq-dusk-7/40" />
			))}
		</div>
	);
}
