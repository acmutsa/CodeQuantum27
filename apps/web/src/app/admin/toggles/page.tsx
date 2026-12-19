export default async function Page() {
	return (
		<div className="min-h-[250px] w-full space-y-3 rounded-2xl border border-border bg-card p-5 lg:p-6">
			<h2 className="font-gotisch text-[32px] font-bold leading-tight text-foreground lg:text-[40px]">
				Toggles
			</h2>
			<p className="text-sm text-muted-foreground">
				Toggles allow you to control various dynamic options on the
				website. If you don't see an option here, chances are it can be
				changed in the <code>hackkit.config.ts</code> file or via
				enviroment variables. Visit the HackKit docs to learn more!
			</p>
		</div>
	);
}
