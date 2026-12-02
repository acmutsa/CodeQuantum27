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
			<div
				className={`w-full rounded-xl px-3 py-3 transition-all duration-100 hover:bg-[#F3E6CC] hover:text-cq-ink ${
					(currPath.startsWith(path) &&
						path !== "/admin" &&
						path !== "/dash" &&
						path !== "/admin/toggles") ||
					currPath === path
						? "bg-[#F3E6CC] font-semibold text-cq-ink"
						: "text-cq-muted"
				}`}
			>
				<p className="whitespace-nowrap text-sm">{name}</p>
			</div>
		</Link>
	);
}
