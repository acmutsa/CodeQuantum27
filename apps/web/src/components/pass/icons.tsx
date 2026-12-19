// Tri Nguyen: Lucide icons for the four pass tabs (same as the Figma Hackers page). Used by PassTabs and the phone menu card in StoryNavMenu.
const PATHS = {
	pass: (
		<>
			<rect x="3" y="3" width="5" height="5" rx="1" />
			<rect x="16" y="3" width="5" height="5" rx="1" />
			<rect x="3" y="16" width="5" height="5" rx="1" />
			<path d="M21 16h-3a2 2 0 0 0-2 2v3M12 7v3a2 2 0 0 1-2 2H7M16 12h1M12 21v-1" />
		</>
	),
	quests: <path d="m3 17 2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8" />,
	leaderboard: (
		<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2Z" />
	),
	points: (
		<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" />
	),
};

export type PassIconName = keyof typeof PATHS;

// Tri Nguyen: Decorative, the tab label next to it says the same thing.
export function PassIcon({
	name,
	className = "size-5",
}: {
	name: PassIconName;
	className?: string;
}) {
	return (
		<svg
			aria-hidden
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="2"
			strokeLinecap="round"
			strokeLinejoin="round"
			className={className}
		>
			{PATHS[name]}
		</svg>
	);
}
