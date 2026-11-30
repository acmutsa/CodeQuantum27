import { Grenze_Gotisch } from "next/font/google";
import PartnerCard, { PartnerPlaceholder } from "./PartnerCard";
import { MIN_SLOTS, partners } from "./partnerList";

const gothic = Grenze_Gotisch({
	subsets: ["latin"],
	weight: ["700"],
	variable: "--font-gothic",
});

export default function Partners() {
	const placeholders = Math.max(MIN_SLOTS - partners.length, 0);

	return (
		<section
			id="partners"
			className={`${gothic.variable} relative w-full bg-gradient-to-b from-[#f3e6c4] via-[#ead7ad] to-[#f6ebd0] px-4 py-24 sm:py-32`}
		>
			{/* Bunting art goes here once it's ready. */}

			<div className="mx-auto flex max-w-5xl flex-col items-center">
				<h2 className="text-center font-[family-name:var(--font-gothic)] text-5xl font-bold text-[#4e2b4f] sm:text-6xl">
					Our Partners
				</h2>
				<p className="mt-3 text-center font-serif text-base text-[#6b4a6c] sm:text-lg">
					The noble houses who make the realm possible.
				</p>

				<ul className="mt-10 grid w-full grid-cols-2 gap-4 sm:gap-5 md:grid-cols-4">
					{partners.map((p) => (
						<li key={p.name}>
							<PartnerCard partner={p} />
						</li>
					))}
					{Array.from({ length: placeholders }, (_, i) => (
						<li key={`placeholder-${i}`} aria-hidden>
							<PartnerPlaceholder />
						</li>
					))}
				</ul>
			</div>
		</section>
	);
}
