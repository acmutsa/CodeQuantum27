import { fileURLToPath } from "node:url";
import createJiti from "jiti";
const jiti = createJiti(fileURLToPath(import.meta.url));

jiti("./src/env");

/** @type {import('next').NextConfig} */
const nextConfig = {
	swcMinify: true,
	transpilePackages: ["db"],
	// Tri Nguyen: The old dashboard is replaced by the Hacker Pass tabs. 307 (not permanent) so it can be undone without browsers remembering it.
	// app/dash is kept in the repo for now but is no longer reachable.
	async redirects() {
		return [
			{ source: "/dash/:path*", destination: "/pass", permanent: false },
			// Tri Nguyen: The old HackKit RSVP page is gone; RSVP now opens as a sheet on the pass (components/pass RsvpSheet).
			{ source: "/rsvp", destination: "/pass?rsvp=1", permanent: false },
			// Tri Nguyen: The Keeper's Hall moved to /admin (app/admin). :path* also matches bare /hall.
			{ source: "/hall/:path*", destination: "/admin", permanent: false },
			// Tri Nguyen: The /organizers page is gone; old shared links land on the landing Organizers section (SECTION_IDS.keepers in components/storybook/routes.ts).
			{ source: "/organizers", destination: "/#keepers", permanent: false },
		];
	},
	images: {
		remotePatterns: [
			{
				hostname: "**.blob.vercel-storage.com",
			},
			{ hostname: "images.clerk.dev" },
			{ hostname: "www.gravatar.com" },
			{ hostname: "img.clerk.com" },
			{ hostname: "api.dicebear.com" },
			{ hostname: "cdn.discordapp.com" },
		],
	},
	experimental: {
		outputFileTracingIncludes: {
			"/*": [
				"../../node_modules/.pnpm/@libsql+isomorphic-ws@0.1.5/node_modules/@libsql/isomorphic-ws/**/*",
			],
		},
		serverActions: {
			allowedOrigins: ["localhost:3000"],
		},
	},
};

export default nextConfig;
