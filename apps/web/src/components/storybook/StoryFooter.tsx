import c from "config";
import Image from "next/image";
import { SHARED_ART } from "./assets";
import { EXTERNAL_LINKS, ROUTES } from "./routes";
import SmartLink from "./SmartLink";

// Tri Nguyen: Footer links from Figma "Footer · Finale". External ones open in a new tab (SmartLink).
const FOOTER_LINKS = [
	{ label: "Schedule", href: ROUTES.schedule },
	{ label: "Hacker Pass", href: ROUTES.pass },
	{ label: "Discord", href: EXTERNAL_LINKS.discord },
	{ label: "Instagram", href: EXTERNAL_LINKS.instagram },
	{ label: "Code of Conduct", href: EXTERNAL_LINKS.codeOfConduct },
	{ label: "Contact", href: ROUTES.contact },
];

// Tri Nguyen: Last chapter of the storybook pages. Brand and links on parchment, then the castle on the lake from the schedule finale with the copyright pill on top.
export default function StoryFooter() {
	return (
		<footer className="relative overflow-hidden bg-cq-parchment">
			<div className="relative z-10 flex flex-col items-center gap-4 px-5 pt-12 lg:pt-16">
				<div className="flex items-center gap-2.5">
					<Image
						src={c.icon.sm}
						alt=""
						width={40}
						height={40}
						className="size-9 rounded-lg lg:size-10"
					/>
					<p className="font-gotisch text-[28px] font-bold text-cq-title lg:text-[34px]">
						{c.hackathonName}
					</p>
				</div>
				<nav aria-label="Footer">
					<ul className="flex flex-wrap justify-center gap-x-8 gap-y-2 font-grenze text-[15px] font-medium text-cq-plum lg:gap-x-10 lg:text-base">
						{FOOTER_LINKS.map((link) => (
							<li key={link.label}>
								<SmartLink
									href={link.href}
									className="underline-offset-4 hover:underline"
								>
									{link.label}
								</SmartLink>
							</li>
						))}
					</ul>
				</nav>
			</div>

			<div className="relative -mt-2 aspect-[1700/411] min-h-[220px] w-full">
				<Image
					src={SHARED_ART.finale}
					alt=""
					fill
					sizes="100vw"
					className="object-cover object-top"
					style={{
						maskImage:
							"linear-gradient(to bottom, transparent, black 22%)",
						WebkitMaskImage:
							"linear-gradient(to bottom, transparent, black 22%)",
					}}
				/>
				<p className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-cq-title/90 px-4 py-1.5 font-grenze text-[13px] text-[#FFF7E5] lg:bottom-6 lg:text-sm">
					© {new Date().getFullYear()} {c.hackathonName} · ACM UTSA
				</p>
			</div>
		</footer>
	);
}
