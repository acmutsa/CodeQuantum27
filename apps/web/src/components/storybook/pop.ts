// Tri Nguyen: The hover "pop" from the Figma nav, shared by StoryNav, StoryFooter and the Hacker Pass tabs (components/pass/PassTabs.tsx).
// The word lifts, grows a little and gets a soft gold glow so it stands off the parchment. Only transform, color and text-shadow change, so nothing around it shifts; with reduced motion only the color and glow change.
// The element also needs inline-block (or flex) and an origin-* class: origin-bottom for words in a row, origin-left for a column so it stays lined up.
// Tailwind only sees full class names, so both strings are written out in full (no template building).

// Tri Nguyen: Pops when the element itself is hovered or keyboard focused.
export const POP =
	"transition-[transform,color,text-shadow] duration-200 ease-out hover:[text-shadow:0_2px_0_rgba(215,163,61,0.4),0_0_12px_rgba(215,163,61,0.3)] focus-visible:[text-shadow:0_2px_0_rgba(215,163,61,0.4),0_0_12px_rgba(215,163,61,0.3)] motion-safe:hover:-translate-y-0.5 motion-safe:hover:scale-110 motion-safe:focus-visible:-translate-y-0.5 motion-safe:focus-visible:scale-110";

// Tri Nguyen: Pops when a parent with the `group` class is hovered or focused. Used when the link's own box must stay still (the wordmark, the pass tabs' underline).
export const POP_GROUP =
	"transition-[transform,color,text-shadow] duration-200 ease-out group-hover:[text-shadow:0_2px_0_rgba(215,163,61,0.4),0_0_12px_rgba(215,163,61,0.3)] group-focus-visible:[text-shadow:0_2px_0_rgba(215,163,61,0.4),0_0_12px_rgba(215,163,61,0.3)] motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:scale-110 motion-safe:group-focus-visible:-translate-y-0.5 motion-safe:group-focus-visible:scale-110";
