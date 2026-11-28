import SnapSwitch from "./SnapSwitch";
import { DESIGN_WIDTH } from "./screen-math";

// Tri Nguyen: Put once at the top of a page that uses <Screen> sections (landing and organizers).
// The inline script runs before the sections paint and sets a first width-only zoom, so a 1280px laptop never flashes the 1440px stage sideways before React loads.
// Each Screen then replaces it with its own exact zoom. The script is a fixed string with no user data in it.
export default function ScreenScroll() {
	return (
		<>
			<script
				dangerouslySetInnerHTML={{
					__html: `document.documentElement.style.setProperty("--cq-zoom",String(document.documentElement.clientWidth/${DESIGN_WIDTH}))`,
				}}
			/>
			<SnapSwitch />
		</>
	);
}
