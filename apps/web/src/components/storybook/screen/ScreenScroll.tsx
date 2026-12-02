import SnapSwitch from "./SnapSwitch";
import {
	DESIGN_WIDTH,
	MIN_FIT_RATIO,
	SCREEN_TARGET_HEIGHT,
} from "./screen-math";

// Tri Nguyen: Same rule as screenZoom() in screen-math.ts, inlined because it runs before any JavaScript bundle loads.
// --cq-zoom is the width zoom (flow sections), --cq-fit-zoom the guess for "screen" sections assuming they are SCREEN_TARGET_HEIGHT tall and fill the window (the first screen's share of the nav is left to Screen).
const FIRST_ZOOM_SCRIPT = `(function(){var d=document.documentElement,w=d.clientWidth/${DESIGN_WIDTH},h=innerHeight/${SCREEN_TARGET_HEIGHT},f=h>=w||h<w*${MIN_FIT_RATIO}?w:h;d.style.setProperty("--cq-zoom",String(w));d.style.setProperty("--cq-fit-zoom",String(f))})()`;

// Tri Nguyen: Put once at the top of a page that uses <Screen> sections (landing and organizers). snap={false} keeps normal scrolling (/organizers is one continuous page).
// The inline script runs before the sections paint and sets a first zoom guess, so a 1280px laptop never flashes the 1440px stage sideways and the page is already close to its final layout (anchor links like /#faq land in the right place).
// Each Screen then replaces it with its own exact zoom. The script is a fixed string with no user data in it. It writes to <html>, which is why app/layout.tsx sets suppressHydrationWarning there.
export default function ScreenScroll({ snap = true }: { snap?: boolean }) {
	return (
		<>
			<script
				dangerouslySetInnerHTML={{
					__html: FIRST_ZOOM_SCRIPT,
				}}
			/>
			<SnapSwitch snap={snap} />
		</>
	);
}
