interface FormGroupWrapperProps {
	title: string;
	children: React.ReactNode;
}

// Tri Nguyen: A bordered group with its title as a chip on the top edge. Used by the /register form and the /settings registration form.
// The chip reads --legend when a page sets it (rolegold on the /register dusk card, globals.css .registration-form) and the card text color otherwise.
export default function FormGroupWrapper({
	children,
	title,
}: FormGroupWrapperProps) {
	return (
		<div className="relative rounded-lg border border-border p-5">
			<p className="absolute top-0 z-10 -translate-y-[10px] bg-card px-2 text-sm font-medium text-[hsl(var(--legend,var(--card-foreground)))]">
				{title}
			</p>
			<div className="relative top-0 space-y-6">{children}</div>
		</div>
	);
}
