"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface ToggleItemProps {
	name: string;
	path: string;
}

export default function ToggleItem({ name, path }: ToggleItemProps) {
	const currPath = usePathname();
	return (
		<Link href={path}>
			{/* Tri Nguyen: Toggles side menu on the dusk Hall (Figma page 537:18 "Signed in · Dusk v2"): the open page gets a night chip with rolegold text, the rest read muted cream from .cq-dusk. */}
			<div
				className={`w-full rounded-xl px-3 py-3 transition-all duration-100 hover:bg-accent hover:text-accent-foreground ${
					(currPath.startsWith(path) &&
						path !== "/admin" &&
						path !== "/dash" &&
						path !== "/admin/toggles") ||
					currPath === path
						? "bg-muted font-semibold text-cq-rolegold"
						: "text-muted-foreground"
				}`}
			>
				<p className="whitespace-nowrap text-sm">{name}</p>
			</div>
		</Link>
	);
}
