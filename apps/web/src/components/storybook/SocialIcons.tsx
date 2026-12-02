import type { ReactNode } from "react";
import { EXTERNAL_LINKS } from "./routes";
import SmartLink from "./SmartLink";

// Tri Nguyen: Brand glyphs drawn as single color inline SVG on a 24px grid. lucide-react has no Discord icon, so all five are drawn here to keep one look.
// They use currentColor, so the coin decides the color.
const ICONS = {
	twitter: (
		<path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93Zm-1.29 19.5h2.04L6.49 3.24H4.3Z" />
	),
	instagram: (
		<>
			<rect
				x="3"
				y="3"
				width="18"
				height="18"
				rx="5"
				fill="none"
				stroke="currentColor"
				strokeWidth="2.2"
			/>
			<circle
				cx="12"
				cy="12"
				r="4.1"
				fill="none"
				stroke="currentColor"
				strokeWidth="2.2"
			/>
			<circle cx="17.4" cy="6.6" r="1.35" />
		</>
	),
	facebook: (
		<path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.33-.04-1.56-.14-2.86-.14C11.93 2 10 3.66 10 6.7v2.8H7v4h3V22h4z" />
	),
	github: (
		<path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.82-.26.82-.57v-2.04c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.21.69.82.57A12 12 0 0 0 12 .3" />
	),
	discord: (
		<path d="M20.32 4.37a19.8 19.8 0 0 0-4.89-1.52.07.07 0 0 0-.08.04c-.21.38-.44.87-.6 1.25a18.27 18.27 0 0 0-5.49 0 12.64 12.64 0 0 0-.62-1.25.08.08 0 0 0-.08-.04 19.74 19.74 0 0 0-4.88 1.52.07.07 0 0 0-.03.03C.53 9.05-.32 13.58.1 18.06a.08.08 0 0 0 .03.06 19.9 19.9 0 0 0 5.99 3.03.08.08 0 0 0 .09-.03c.46-.63.87-1.3 1.22-1.99a.08.08 0 0 0-.04-.11 13.1 13.1 0 0 1-1.87-.89.08.08 0 0 1-.01-.13c.13-.09.25-.19.37-.29a.07.07 0 0 1 .08-.01c3.93 1.79 8.18 1.79 12.06 0a.07.07 0 0 1 .08.01c.12.1.25.2.37.29a.08.08 0 0 1 0 .13c-.6.35-1.22.65-1.87.89a.08.08 0 0 0-.04.11c.36.7.77 1.36 1.22 1.99a.08.08 0 0 0 .09.03 19.84 19.84 0 0 0 6-3.03.08.08 0 0 0 .03-.06c.5-5.18-.84-9.67-3.55-13.66a.06.06 0 0 0-.03-.03ZM8.02 15.33c-1.18 0-2.16-1.08-2.16-2.42 0-1.33.96-2.42 2.16-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.96 2.42-2.16 2.42Zm7.97 0c-1.18 0-2.15-1.08-2.15-2.42 0-1.33.95-2.42 2.15-2.42 1.21 0 2.18 1.1 2.16 2.42 0 1.34-.95 2.42-2.16 2.42Z" />
	),
} satisfies Record<string, ReactNode>;

// Tri Nguyen: Same order as the RowdyHacks footer. Each label is what a screen reader says, since the coins have no visible text.
const SOCIALS = [
	{ key: "twitter", label: "X (Twitter)", href: EXTERNAL_LINKS.twitter },
	{ key: "instagram", label: "Instagram", href: EXTERNAL_LINKS.instagram },
	{ key: "facebook", label: "Facebook", href: EXTERNAL_LINKS.facebook },
	{ key: "github", label: "GitHub", href: EXTERNAL_LINKS.github },
	{ key: "discord", label: "Discord", href: EXTERNAL_LINKS.discord },
] as const;

// Tri Nguyen: A row of round parchment coins with a gold rim, the same coin look as LinkedInCoin but with the plum glyph on parchment so it reads as a button. Hover or keyboard focus lifts, grows and glows the coin like the nav words (pop.ts).
// Tri Nguyen: The gold rim is a plain linear-gradient, not from-/to- utilities, so browser extensions that redefine the Tailwind gradient vars cannot blank it (see storybook README).
// Hover lifts the coin a little and adds a gold glow. The lift only runs when the visitor has not asked for reduced motion.
export default function SocialIcons({ className }: { className?: string }) {
	return (
		<ul aria-label="CodeQuantum on social media" className={className}>
			{SOCIALS.map((social) => (
				<li key={social.key}>
					<SmartLink
						href={social.href}
						ariaLabel={`CodeQuantum on ${social.label} (opens in a new tab)`}
						className="group block rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cq-gold focus-visible:ring-offset-2 focus-visible:ring-offset-cq-parchment"
					>
						<span
							aria-hidden
							className="flex size-11 items-center justify-center rounded-full border-[1.5px] border-[#5A3A22] bg-[linear-gradient(to_bottom,#F7D473,#C78F2B)] p-[3px] transition-[box-shadow] duration-200 group-hover:shadow-[0_0_14px_rgba(215,163,61,0.75)] motion-safe:transition-[box-shadow,transform] group-focus-visible:shadow-[0_0_14px_rgba(215,163,61,0.75)] motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:scale-110 motion-safe:group-focus-visible:-translate-y-0.5 motion-safe:group-focus-visible:scale-110 lg:size-12"
						>
							<span className="flex size-full items-center justify-center rounded-full bg-cq-parchment text-cq-plum group-hover:text-cq-title">
								<svg
									viewBox="0 0 24 24"
									fill="currentColor"
									className="size-[18px] lg:size-5"
									focusable="false"
								>
									{ICONS[social.key]}
								</svg>
							</span>
						</span>
					</SmartLink>
				</li>
			))}
		</ul>
	);
}
