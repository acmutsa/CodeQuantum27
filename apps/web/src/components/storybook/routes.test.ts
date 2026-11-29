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

const { ROUTES, SECTION_IDS, isExternal } = await import("./routes");
const { CTA_CLOUDS } = await import("@/components/landing/content");
const { GUILDS, WHEEL_MEMBERS, linkedInUrl } = await import("./order");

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
	it("has exactly the four clouds, with only Apply wired up", () => {
		expect(Object.keys(CTA_CLOUDS)).toEqual([
			"apply",
			"mentor",
			"judge",
			"volunteer",
		]);
		expect(CTA_CLOUDS.apply.href).toBe(ROUTES.register);
		expect(CTA_CLOUDS.mentor.href).toBeNull();
		expect(CTA_CLOUDS.judge.href).toBeNull();
		expect(CTA_CLOUDS.volunteer.href).toBeNull();
	});
});

describe("the Order", () => {
	it("has four guilds and twelve wheel members", () => {
		expect(GUILDS.map((g) => g.label)).toEqual([
			"Tech",
			"Design & Media",
			"PR & Finance",
			"Logistics",
		]);
		expect(WHEEL_MEMBERS).toHaveLength(12);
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
