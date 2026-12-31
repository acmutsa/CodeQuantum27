import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it, vi } from "vitest";

// Tri Nguyen: config reads env and Next.js modules, so tests use a tiny stand in with the social links routes.ts needs.
vi.mock("config", () => ({
	default: {
		links: {
			discord: "https://discord.gg/example",
			instagram: "https://instagram.com/example",
			twitter: "https://twitter.com/example",
			facebook: "https://facebook.com/example",
			github: "https://github.com/example",
		},
	},
}));

const { REGISTER_CTA, ROUTES, SECTION_IDS, isExternal } = await import(
	"./routes"
);
const { CTA_CLOUDS } = await import("@/components/landing/content");
const { DIRECTORS, GUILDS, LANDING_WINDOWS, WHEEL_MEMBERS, linkedInUrl } =
	await import("./order");

describe("storybook routes", () => {
	it("tells outside links from site routes", () => {
		expect(isExternal("https://discord.gg/x")).toBe(true);
		expect(isExternal("mailto:team@example.com")).toBe(true);
		expect(isExternal("/register")).toBe(false);
		expect(isExternal("/#faq")).toBe(false);
	});

	it("points every landing anchor at a real section id", () => {
		const anchors = Object.values(ROUTES).filter((r) => r.startsWith("/#"));
		const ids = Object.values(SECTION_IDS) as string[];
		for (const anchor of anchors) expect(ids).toContain(anchor.slice(2));
	});
});

describe("hero clouds", () => {
	// Tri Nguyen: Apply follows the registration switch (REGISTER_CTA in routes.ts), so it is /register only while REGISTRATION_OPEN is true.
	it("has exactly the four clouds; Apply follows REGISTER_CTA", () => {
		expect(Object.keys(CTA_CLOUDS)).toEqual([
			"apply",
			"mentor",
			"judge",
			"volunteer",
		]);
		expect(CTA_CLOUDS.apply.href).toBe(REGISTER_CTA.href);
		expect(CTA_CLOUDS.mentor.href).toBeNull();
		expect(CTA_CLOUDS.judge.href).toBeNull();
		expect(CTA_CLOUDS.volunteer.href).toBeNull();
	});

	// Tri Nguyen: Each cloud's art and its "Coming Soon" twin must exist in public/, or the hover swap shows a broken image.
	it("ships both art files for every cloud", () => {
		for (const { art, soonArt } of Object.values(CTA_CLOUDS)) {
			expect(existsSync(join(process.cwd(), "public", art))).toBe(true);
			expect(existsSync(join(process.cwd(), "public", soonArt))).toBe(
				true,
			);
		}
	});
});

describe("the Order", () => {
	it("has four guilds, seven lead windows and sixteen wheel members", () => {
		expect(GUILDS.map((g) => g.label)).toEqual([
			"Tech",
			"Design & Media",
			"PR & Finance",
			"Logistics",
		]);
		expect(LANDING_WINDOWS).toHaveLength(7);
		expect(WHEEL_MEMBERS).toHaveLength(16);
	});

	// Tri Nguyen: Every organizer's id must be unique and their photo must exist in public/, so a typo in a name never ships a broken portrait.
	it("gives everyone a unique id and a photo that exists", () => {
		const everyone = [...DIRECTORS, ...LANDING_WINDOWS, ...WHEEL_MEMBERS];
		const unique = new Map(everyone.map((p) => [p.id, p]));
		expect(unique.size).toBe(23);
		for (const { photo } of unique.values()) {
			expect(photo).toMatch(/^\/img\/organizers\/[a-z0-9-]+\.webp$/);
			expect(existsSync(join(process.cwd(), "public", photo!))).toBe(
				true,
			);
		}
	});

	it("builds LinkedIn links that cannot break out of the profile path", () => {
		expect(linkedInUrl("averylin")).toBe(
			"https://www.linkedin.com/in/averylin",
		);
		expect(linkedInUrl("../evil?x=1")).toBe(
			"https://www.linkedin.com/in/..%2Fevil%3Fx%3D1",
		);
	});
});
