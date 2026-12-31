import localFont from "next/font/local";

// Tri Nguyen: Every site font is read from apps/web/src/assets/fonts (latin woff2 from Google Fonts, SIL OFL, see OFL.txt there) instead of next/font/google, which downloads them at build time; a failed font download broke the Cloudflare build.
// Grenze, Grenze Gotisch and Oswald are variable fonts, so one file covers all the weights listed.

// Tri Nguyen: Body font for the schedule and hacker pass pages. Weights match the Figma text styles (Regular, Medium, SemiBold, Bold, Italic).
export const grenze = localFont({
	src: [
		{
			path: "../../../assets/fonts/grenze.woff2",
			weight: "400 700",
			style: "normal",
		},
		{
			path: "../../../assets/fonts/grenze-italic.woff2",
			weight: "400 700",
			style: "italic",
		},
	],
	variable: "--font-grenze",
});

// Tri Nguyen: Blackletter display font for big titles like "Schedule" and "Hack Day".
export const grenzeGotisch = localFont({
	src: "../../../assets/fonts/grenze-gotisch.woff2",
	weight: "600 700",
	variable: "--font-grenze-gotisch",
});

// Tri Nguyen: Title font of the Dusk landing design (Figma "Landing · Dusk v2"), used by ChapterHeading with the dusk prop.
export const metamorphous = localFont({
	src: "../../../assets/fonts/metamorphous.woff2",
	weight: "400",
	variable: "--font-metamorphous",
});

// Tri Nguyen: Heading font of the older HackKit pages (shared Navbar, /contact).
export const oswald = localFont({
	src: "../../../assets/fonts/oswald.woff2",
	weight: "200 700",
	variable: "--font-oswald",
});
