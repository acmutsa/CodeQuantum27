import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils/client/cn";

// Tri Nguyen: Official MLH trust badge for the 2027 season (MLH requires it on the event site). StoryNav hangs it from its bottom edge, centered under the Apply button.
// The art and link come straight from MLH; only the year and the utm_content color change between seasons.
const SEASON = 2027;

export default function MLHBadge({ className }: { className?: string }) {
	return (
		<Link
			id="mlh-trust-badge"
			href={`https://mlh.io/na?utm_source=na-hackathon&utm_medium=TrustBadge&utm_campaign=${SEASON}-season&utm_content=white`}
			target="_blank"
			rel="noopener noreferrer"
			className={cn("block w-[56px] lg:w-[76px]", className)}
		>
			<Image
				src={`https://s3.amazonaws.com/logged-assets/trust-badge/${SEASON}/mlh-trust-badge-${SEASON}-white.svg`}
				alt={`Major League Hacking ${SEASON} Hackathon Season`}
				width={393}
				height={688}
				unoptimized
				className="h-auto w-full"
			/>
		</Link>
	);
}
