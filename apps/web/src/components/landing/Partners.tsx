import { Grenze_Gotisch } from "next/font/google";
import Image from "next/image";
import JoinUsCard from "./JoinUsCard";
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
			className={`${gothic.variable} relative w-full bg-gradient-to-b from-[#f3e6c4] via-[#ead7ad] to-[#f6ebd0] pt-24 sm:pt-32`}
		>
			{/* Bunting art goes here once it's ready. */}

			<div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-4">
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

				<JoinUsCard />
			</div>

			{/* Rose border: full-bleed along the bottom of the section. The
			    empty middle of the art tucks up under the sponsor grid. */}
			<div
				aria-hidden
				className="pointer-events-none relative mx-auto -mt-[3vw] w-full max-w-[1100px] select-none md:-mt-[5vw] md:w-[70%] xl:-mt-16"
			>
				<Image
					src="/img/roses/rose-border.webp"
					alt=""
					width={1920}
					height={848}
					sizes="(min-width: 768px) 70vw, 100vw"
					className="block h-auto w-full"
				/>
			</div>
		</section>
	);
}
