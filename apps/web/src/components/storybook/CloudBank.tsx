import Image from "next/image";
import { cn } from "@/lib/utils/client/cn";
import { SCENERY_ART, SHARED_ART } from "./assets";

type CloudBankProps = {
	withTrees?: boolean;
	className?: string;
};

// Tri Nguyen: Gold cloud bank (Figma "Cloud Divider") that sits along the bottom edge of a section, so one chapter melts into the next instead of meeting at a hard line.
// Place it inside a `relative` section as the last child. It is decorative only, so screen readers skip it.
export default function CloudBank({ withTrees, className }: CloudBankProps) {
	return (
		<div
			aria-hidden
			className={cn(
				"pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[24vw] max-h-[340px] min-h-[110px] translate-y-[38%] overflow-hidden",
				className,
			)}
		>
			{withTrees && (
				<>
					<div className="absolute bottom-[42%] left-[-1%] aspect-[224/270] w-[15.5%] min-w-[90px]">
						<Image
							src={SCENERY_ART.treesLeft}
							alt=""
							fill
							sizes="16vw"
							className="object-contain object-bottom"
						/>
					</div>
					<div className="absolute bottom-[42%] right-[-1%] aspect-[213/195] w-[14.8%] min-w-[86px]">
						<Image
							src={SCENERY_ART.treesRight}
							alt=""
							fill
							sizes="15vw"
							className="object-contain object-bottom"
						/>
					</div>
				</>
			)}
			<div
				className="absolute inset-x-[-3%] bottom-0 top-0"
				style={{
					maskImage:
						"linear-gradient(to bottom, black 70%, transparent)",
					WebkitMaskImage:
						"linear-gradient(to bottom, black 70%, transparent)",
				}}
			>
				<Image
					src={SHARED_ART.cloudBank}
					alt=""
					fill
					sizes="106vw"
					className="object-cover object-top"
				/>
			</div>
		</div>
	);
}
