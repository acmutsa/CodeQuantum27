/** @type {import('tailwindcss').Config} */
const plugin = require("tailwindcss/plugin");

module.exports = {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	theme: {
		container: {
			center: true,
			padding: "2rem",
			screens: {
				"2xl": "1400px",
			},
		},
		extend: {
			backgroundImage: {
				"gradient-radial":
					"radial-gradient(ellipse_at_center, var(--gradient-color-stops))",
			},
			colors: {
				border: "hsl(var(--border))",
				input: "hsl(var(--input))",
				ring: "hsl(var(--ring))",
				background: "hsl(var(--background))",
				foreground: "hsl(var(--foreground))",
				primary: {
					DEFAULT: "hsl(var(--primary))",
					foreground: "hsl(var(--primary-foreground))",
				},
				nav: "hsl(var(--nav))",
				hackathon: "hsl(var(--hackathon-primary))",
				secondary: {
					DEFAULT: "hsl(var(--secondary))",
					foreground: "hsl(var(--secondary-foreground))",
				},
				destructive: {
					DEFAULT: "hsl(var(--destructive))",
					foreground: "hsl(var(--destructive-foreground))",
				},
				muted: {
					DEFAULT: "hsl(var(--muted))",
					foreground: "hsl(var(--muted-foreground))",
				},
				accent: {
					DEFAULT: "hsl(var(--accent))",
					foreground: "hsl(var(--accent-foreground))",
				},
				popover: {
					DEFAULT: "hsl(var(--popover))",
					foreground: "hsl(var(--popover-foreground))",
				},
				card: {
					DEFAULT: "hsl(var(--card))",
					foreground: "hsl(var(--card-foreground))",
				},
				sidebar: {
					DEFAULT: "hsl(var(--sidebar-background))",
					foreground: "hsl(var(--sidebar-foreground))",
					primary: "hsl(var(--sidebar-primary))",
					"primary-foreground":
						"hsl(var(--sidebar-primary-foreground))",
					accent: "hsl(var(--sidebar-accent))",
					"accent-foreground":
						"hsl(var(--sidebar-accent-foreground))",
					border: "hsl(var(--sidebar-border))",
					ring: "hsl(var(--sidebar-ring))",
				},
				// Tri Nguyen: CodeQuantum 27 storybook palette used by the sky schedule page.
				cq: {
					plum: "#68396B",
					ink: "#3D2340",
					title: "#4E2B4F",
					muted: "#6E5270",
					gold: "#D7A33D",
					parchment: "#F6ECD6",
					night: "#8F75A3",
					moon: "#F6E3A8",
					sand: "#EBDDBF",
					path: "#FFFDF3",
					rope: "#E2CC9C",
					// Tri Nguyen: Dusk palette from Figma "Landing · Dusk v2 · scenes" (481:29). One shade per section, lightest at the hero, darkest at the footer.
					"dusk-1": "#8C89B3",
					"dusk-2": "#7F7CAB",
					"dusk-3": "#726FA2",
					"dusk-4": "#67649A",
					"dusk-5": "#5C5990",
					"dusk-6": "#514E85",
					"dusk-7": "#3E3A63",
					// Tri Nguyen: Bar color for the signed-in pages (pass tab bars, Keeper's Hall sidebar and top bar), one step darker than the dusk sky.
					night: "#2E2B4C",
					cream: "#FBF1D8",
					rolegold: "#F6C77B",
				},
			},
			borderRadius: {
				lg: "var(--radius)",
				md: "calc(var(--radius) - 2px)",
				sm: "calc(var(--radius) - 4px)",
			},
			keyframes: {
				"accordion-down": {
					from: {
						height: 0,
					},
					to: {
						height: "var(--radix-accordion-content-height)",
					},
				},
				"accordion-up": {
					from: {
						height: "var(--radix-accordion-content-height)",
					},
					to: {
						height: 0,
					},
				},
				// Tri Nguyen: Gentle up and down hover with a tiny tilt for dragons.
				"cq-float": {
					"0%, 100%": { transform: "translateY(0) rotate(0deg)" },
					"50%": { transform: "translateY(-12px) rotate(-1.5deg)" },
				},
				// Tri Nguyen: Slow sideways drift for the small background clouds.
				"cq-drift": {
					"0%, 100%": { transform: "translateX(0)" },
					"50%": { transform: "translateX(24px)" },
				},
				// Tri Nguyen: Soft bob so event clouds feel like they are floating.
				"cq-bob": {
					"0%, 100%": { transform: "translateY(0)" },
					"50%": { transform: "translateY(-6px)" },
				},
				// Tri Nguyen: Fade and rise used when content first appears.
				"cq-rise": {
					from: { opacity: "0", transform: "translateY(24px)" },
					to: { opacity: "1", transform: "translateY(0)" },
				},
				// Tri Nguyen: One letter being inked onto the page: fades in from a small blur while it rises and straightens (InkText).
				"cq-ink": {
					from: {
						opacity: "0",
						filter: "blur(4px)",
						transform: "translateY(0.12em) rotate(-6deg)",
					},
					to: {
						opacity: "1",
						filter: "blur(0)",
						transform: "translateY(0) rotate(0deg)",
					},
				},
				// Tri Nguyen: Soft fade when a storybook page first loads, so moving between /, /organizers, /schedule, and /register never pops.
				"cq-page-in": {
					from: { opacity: "0" },
					to: { opacity: "1" },
				},
				// Tri Nguyen: Sword click. Raises the tip a little, chops down fast, then snaps straight back, like an attack in a game.
				"cq-sword-swing": {
					"0%, 100%": { transform: "rotate(0deg)" },
					"15%": { transform: "rotate(18deg)" },
					"45%": { transform: "rotate(-32deg)" },
				},
				// Tri Nguyen: Staff click. Same quick press with a small glow pulse at the end.
				"cq-staff-cast": {
					"0%, 100%": { transform: "rotate(0deg) scale(1)" },
					"40%": { transform: "rotate(-8deg) scale(0.88)" },
					"75%": { transform: "rotate(2deg) scale(1.06)" },
				},
				// Tri Nguyen: Slash sprite. Steps through the 4 frames in sword-slash.svg and ends on empty space, so it cuts in and out with no fading.
				"cq-slash": {
					from: { objectPosition: "0 0" },
					to: { objectPosition: "-256px 0" },
				},
				// Tri Nguyen: Magic burst at the click point. Grows, spins a quarter turn, fades out.
				"cq-spark": {
					"0%": {
						opacity: "1",
						transform: "scale(0.3) rotate(0deg)",
					},
					"100%": {
						opacity: "0",
						transform: "scale(1.4) rotate(45deg)",
					},
				},
				// Tri Nguyen: Gold sparkles beside the magic roads gently brighten and grow, then settle back.
				"cq-twinkle": {
					"0%, 100%": { opacity: "0.55", transform: "scale(0.85)" },
					"50%": { opacity: "1", transform: "scale(1.1)" },
				},
				// Tri Nguyen: Landing dragon flap (PageDragon.tsx). Each pose image is visible for the first quarter of the loop; its negative animation-delay picks which quarter.
				"cq-flap": {
					"0%": { opacity: "1" },
					"25%, 100%": { opacity: "0" },
				},
				// Tri Nguyen: Storybook dragon fly-in on the landing and schedule pages (PageDragon.tsx). Starts small and off to the side at (--cq-fly-x, --cq-fly-y), swoops up past its spot, then settles. PageDragon sets the variables per edge.
				"cq-fly-in": {
					"0%": {
						opacity: "0",
						transform:
							"translate(var(--cq-fly-x), var(--cq-fly-y)) scale(var(--cq-fly-s, 0.4))",
					},
					"25%": { opacity: "1" },
					"60%": {
						transform:
							"translate(calc(var(--cq-fly-x) * 0.3), -3cqw) scale(0.85)",
					},
					"100%": { opacity: "1", transform: "none" },
				},
				// Tri Nguyen: The About scroll rolling open (landing/AboutSection.tsx). A roll starts pulled toward the middle of the scroll by --cq-roll-x / --cq-roll-y (set on each roll, in % of the box it sits in) and slides out to its place (--cq-roll-x1 / --cq-roll-y1, 0 when not set); the parchment is revealed from the middle by --cq-clip while the rolls move; the words fade in over the last third.
				"cq-roll-in": {
					from: {
						left: "var(--cq-roll-x, 0px)",
						top: "var(--cq-roll-y, 0px)",
					},
					to: {
						left: "var(--cq-roll-x1, 0px)",
						top: "var(--cq-roll-y1, 0px)",
					},
				},
				"cq-unroll": {
					from: { clipPath: "var(--cq-clip)" },
					to: { clipPath: "inset(0)" },
				},
				"cq-words-in": {
					"0%, 65%": { opacity: "0" },
					"100%": { opacity: "1" },
				},
				// Tri Nguyen: Sponsor paintings popping in (landing/PatronsSection.tsx), like the HackTX sponsor pillows. Drops in small and tilted, overshoots its size, then settles. Pair it with an origin near the bottom so it lands on its base.
				"cq-pop-in": {
					"0%": {
						opacity: "0",
						transform:
							"translateY(-2.5rem) scale(0.15) rotate(-7deg)",
					},
					"20%": { opacity: "1" },
					"58%": {
						transform:
							"translateY(0.3rem) scale(1.12) rotate(2deg)",
					},
					"78%": {
						transform:
							"translateY(-0.12rem) scale(0.96) rotate(-1deg)",
					},
					"100%": { opacity: "1", transform: "none" },
				},
				// Tri Nguyen: Quest board falling out of the sky (landing/TracksSection.tsx). Falls fast, squashes a little on landing, settles. The notes then pop in with cq-pop-in (HackTX pillow timing).
				"cq-board-drop": {
					"0%": { opacity: "0", transform: "translateY(-60vh) rotate(-2deg)" },
					"15%": { opacity: "1" },
					"70%": { transform: "translateY(2%) rotate(0.5deg) scaleY(0.97)" },
					"86%": { transform: "translateY(-1%) scaleY(1.01)" },
					"100%": { opacity: "1", transform: "none" },
				},
			},
			animation: {
				"accordion-down": "accordion-down 0.2s ease-out",
				"accordion-up": "accordion-up 0.2s ease-out",
				"cq-float": "cq-float 7s ease-in-out infinite",
				"cq-float-slow": "cq-float 10s ease-in-out infinite",
				"cq-drift": "cq-drift 18s ease-in-out infinite",
				"cq-bob": "cq-bob 6s ease-in-out infinite",
				"cq-rise": "cq-rise 0.8s ease-out both",
				"cq-rise-quick": "cq-rise 0.4s ease-out both",
				"cq-ink": "cq-ink 350ms cubic-bezier(0.2, 0.7, 0.3, 1) both",
				"cq-page-in": "cq-page-in 0.45s ease-out both",
				"cq-sword-swing":
					"cq-sword-swing 170ms cubic-bezier(0.2, 0.9, 0.3, 1)",
				"cq-staff-cast": "cq-staff-cast 180ms ease-out",
				"cq-slash": "cq-slash 140ms steps(4, end) forwards",
				"cq-spark": "cq-spark 320ms ease-out forwards",
				"cq-twinkle": "cq-twinkle 2.4s ease-in-out infinite",
				"cq-flap": "cq-flap 0.6s step-end infinite",
				"cq-fly-in": "cq-fly-in var(--cq-fly-t, 0.9s) ease-out both",
				"cq-board-drop": "cq-board-drop 0.6s cubic-bezier(0.22, 0.78, 0.3, 1.12) both",
				"cq-pop-in":
					"cq-pop-in 0.56s cubic-bezier(0.2, 0.85, 0.3, 1.25) both",
				"cq-roll-in": "cq-roll-in 0.9s ease-out both",
				"cq-unroll": "cq-unroll 0.9s ease-out both",
				"cq-words-in": "cq-words-in 0.9s ease-out both",
			},
			fontFamily: {
				oswald: ["var(--font-oswald)"],
				grenze: ["var(--font-grenze)"],
				gotisch: ["var(--font-grenze-gotisch)"],
				metamorphous: ["var(--font-metamorphous)"],
			},
		},
	},
	plugins: [
		require("tailwindcss-animate"),
		plugin(function ({ matchUtilities, theme }) {
			matchUtilities(
				{
					"translate-z": (value) => ({
						"--tw-translate-z": value,
						transform: ` translate3d(var(--tw-translate-x), var(--tw-translate-y), var(--tw-translate-z)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))`,
					}), // this is actual CSS
				},
				{ values: theme("translate"), supportsNegativeValues: true },
			);
		}),
	],
};
