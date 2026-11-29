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
// Desktop: inside a Screen the footer is the closing page of the book. It fills the screen (--cq-screen-h from Screen), the brand and links sit in the upper part, and the castle art grows to fill the rest.
// Without a Screen (the var is unset) the min height falls back to auto and the art keeps its own aspect ratio, so it reads as a normal footer.
export default function StoryFooter() {
	return (
		<footer className="relative overflow-hidden bg-cq-parchment lg:flex lg:min-h-[var(--cq-screen-h,auto)] lg:flex-col lg:overflow-visible">
			<div className="relative z-10 flex flex-col items-center gap-4 px-5 pt-12 lg:gap-10 lg:pb-4 lg:pt-[110px]">
				<div className="flex items-center gap-2.5 lg:gap-5">
					<Image
						src={c.icon.sm}
						alt=""
						width={64}
						height={64}
						className="size-9 lg:size-16"
					/>
					<p className="font-gotisch text-[28px] font-bold text-cq-title lg:text-[60px] lg:leading-none">
						{c.hackathonName}
					</p>
				</div>
				<nav aria-label="Footer">
					<ul className="flex flex-wrap justify-center gap-x-8 gap-y-2 font-grenze text-[15px] font-medium text-cq-plum lg:gap-x-14 lg:gap-y-3 lg:text-[22px]">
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

			{/* Tri Nguyen: On desktop the art box takes the rest of the page height, and the art reaches 20cqw past each side so it meets the window edges when the screen shrinks to fit a short window. */}
			<div className="relative -mt-2 aspect-[1700/411] min-h-[220px] w-full lg:-mt-4 lg:flex-auto">
				<div
					aria-hidden
					className="absolute inset-0 lg:inset-x-[-20cqw]"
				>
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
				</div>
				<p className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-cq-title/90 px-4 py-1.5 font-grenze text-[13px] text-[#FFF7E5] lg:bottom-8 lg:px-6 lg:py-2 lg:text-lg">
					© {new Date().getFullYear()} {c.hackathonName} · ACM UTSA
				</p>
			</div>
		</footer>
	);
}
