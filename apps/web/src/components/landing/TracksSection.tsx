import ChapterHeading from "@/components/storybook/ChapterHeading";
import { SECTION_IDS } from "@/components/storybook/routes";
import { TRACKS_COPY } from "./content";
import TracksBook from "./tracks/TracksBook";

const HEADING_ID = "tracks-title";

// Tri Nguyen: Chapter II, The Book of Tracks (Figma 182:322 desktop, 182:519 mobile). The interactive book lives in tracks/TracksBook.
// It has no cloud bank of its own (too many clouds on the page), so it ends on plain parchment that runs straight into the Journey chapter.
export default function TracksSection() {
	return (
		<section
			id={SECTION_IDS.tracks}
			aria-labelledby={HEADING_ID}
			className="relative scroll-mt-16 overflow-x-clip pb-16 pt-14 lg:scroll-mt-[72px] lg:overflow-x-visible lg:pb-6 lg:pt-6"
		>
			<ChapterHeading
				id={HEADING_ID}
				title={TRACKS_COPY.title}
				subtitle={
					<>
						<span className="hidden lg:inline">
							{TRACKS_COPY.subtitle}
						</span>
						<span className="lg:hidden">
							{TRACKS_COPY.subtitleMobile}
						</span>
					</>
				}
			/>
			<div className="relative z-20">
				<TracksBook />
			</div>
		</section>
	);
}
