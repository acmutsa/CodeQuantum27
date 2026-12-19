interface UserInfoSectionProps {
	children?: React.ReactNode;
	title: string;
	subtitle?: string;
}

export default function UserInfoSection({
	children,
	title,
}: UserInfoSectionProps) {
	return (
		<div className="pb-8 last:pb-0">
			<div className="flex items-center justify-start pb-4">
				<h2 className="font-gotisch text-2xl font-bold text-foreground">
					{title}
				</h2>
				{/* <div className="ml-auto">
                <NavItemDialog />
            </div> */}
			</div>
			{children ? children : null}
		</div>
	);
}
