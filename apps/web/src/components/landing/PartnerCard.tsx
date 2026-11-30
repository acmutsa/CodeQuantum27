import Image from "next/image";
import type { Partner } from "./partnerList";

const card =
	"relative flex aspect-[2/1] w-full items-center justify-center rounded-xl border-2 border-dashed border-[#e3c98a] bg-[#fdf6e3] shadow-[0_2px_10px_rgba(78,43,79,0.06)]";

export default function PartnerCard({ partner }: { partner: Partner }) {
	const logo = (
		<div className="relative h-full w-full">
			<Image
				src={partner.logo}
				alt={partner.name}
				fill
				sizes="(min-width: 768px) 220px, 45vw"
				className="object-contain"
			/>
		</div>
	);

	if (!partner.url) {
		return (
			<div className={`${card} p-4 sm:p-6`} title={partner.name}>
				{logo}
			</div>
		);
	}

	return (
		<a
			href={partner.url}
			target="_blank"
			rel="noopener noreferrer"
			title={partner.name}
			className={`${card} p-4 transition-transform duration-200 ease-out hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(78,43,79,0.14)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#d7a33d]/60 sm:p-6`}
		>
			{logo}
		</a>
	);
}

export function PartnerPlaceholder() {
	return (
		<div className={card}>
			<span className="font-serif text-sm text-[#6b4a6c]">
				This is placeholder
			</span>
		</div>
	);
}
