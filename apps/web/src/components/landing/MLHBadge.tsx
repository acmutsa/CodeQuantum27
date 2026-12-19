import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils/client/cn";

// Tri Nguyen: Official MLH trust badge for the 2027 season (MLH requires it on the event site). StoryNav hangs it from its bottom edge, centered under the Apply button.
// Styled like YHack's: MLH's own one-color "gray" badge (s3.amazonaws.com/logged-assets/trust-badge/2027/mlh-trust-badge-2027-gray.svg), saved locally with only its three fills swapped to the site palette: navy to cq-plum, white to parchment, shadow to cq-ink.
// Next season: download the new gray badge, swap the same three fills, and bump SEASON.
const SEASON = 2027;

export default function MLHBadge({ className }: { className?: string }) {
	return (
		<Link
			id="mlh-trust-badge"
			href={`https://mlh.io/na?utm_source=na-hackathon&utm_medium=TrustBadge&utm_campaign=${SEASON}-season&utm_content=gray`}
			target="_blank"
			rel="noopener noreferrer"
			className={cn("block w-[72px] lg:w-[100px]", className)}
		>
			<Image
				src={`/img/mlh/mlh-trust-badge-${SEASON}-plum.svg`}
				alt={`Major League Hacking ${SEASON} Hackathon Season`}
				width={393}
				height={688}
				unoptimized
				className="h-auto w-full"
			/>
		</Link>
	);
}
