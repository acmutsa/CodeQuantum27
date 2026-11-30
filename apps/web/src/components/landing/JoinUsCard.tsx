const CONTACT_EMAIL = "admin@cqhacks.org";
const LEARN_MORE_URL = "https://cqhacks.org";

const button =
	"inline-flex min-w-[9rem] items-center justify-center rounded-xl border-2 px-6 py-3 font-serif text-base font-semibold transition duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#d7a33d]/60";

/** "Interested in partnering with us?" call-to-action under the sponsor grid. */
export default function JoinUsCard() {
	return (
		<div className="mt-12 w-full max-w-md rounded-2xl border-2 border-[#e3c98a] bg-[#fdf6e3] px-6 py-7 text-center shadow-[0_4px_20px_rgba(78,43,79,0.10)] sm:px-8">
			<h3 className="font-serif text-xl font-bold text-[#4e2b4f] sm:text-2xl">
				Interested in partnering with us?
			</h3>
			<p className="mt-3 font-serif text-sm leading-relaxed text-[#6b4a6c] sm:text-base">
				Join us in supporting innovation, students, and the tech
				community here at UTSA!
			</p>
			<div className="mt-6 flex flex-wrap justify-center gap-3 sm:gap-4">
				<a
					href={`mailto:${CONTACT_EMAIL}`}
					className={`${button} border-[#4e2b4f] bg-[#4e2b4f] text-[#f3d27a] hover:bg-[#5e3560]`}
				>
					Contact us
				</a>
				<a
					href={LEARN_MORE_URL}
					target="_blank"
					rel="noopener noreferrer"
					className={`${button} border-[#c9a96a] bg-transparent text-[#4e2b4f] hover:bg-[#f3e6c4]`}
				>
					Learn more
				</a>
			</div>
		</div>
	);
}
