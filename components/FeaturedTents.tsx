import Link from "next/link";
import TentIllustration from "@/components/TentIllustration";

const tents = [
  {
    name: "High Peak Tent",
    suitable: "Weddings · Large Gatherings",
    slug: "high-peak-tent",
    illustration: "high-peak" as const,
    color: "bg-[#e5d6b9]",
  },
  {
    name: "Clear Span Marquee",
    suitable: "Corporate Events · Exhibitions",
    slug: "clear-span-marquee",
    illustration: "clear-span" as const,
    color: "bg-[#fac7b5]",
  },
  {
    name: "Transparent Tent",
    suitable: "Weddings · Evening Events",
    slug: "transparent-tent",
    illustration: "transparent" as const,
    color: "bg-[#c9d9eb]",
  },
  {
    name: "A-Frame Structure",
    suitable: "Private Parties · Outdoor Functions",
    slug: "a-frame-structure",
    illustration: "a-frame" as const,
    color: "bg-[#f3d28d]",
  },
];

export default function FeaturedTents() {
  return (
    <section className="bg-ivory text-charcoal">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <div className="mb-12 flex flex-col gap-6 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-[740px]">
            <h2 className="font-heading text-[clamp(2.8rem,5.5vw,5.4rem)] font-extrabold leading-[0.98] tracking-[-0.075em]">
              Tents that shape
              <span className="text-stone"> the occasion.</span>
            </h2>
          </div>
          <Link
            href="/tents"
            className="inline-flex shrink-0 items-center gap-4 border-b border-charcoal pb-3 text-sm font-bold transition-colors hover:border-stone hover:text-stone"
          >
            View the full catalogue <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-14">
          {tents.map((tent, index) => {
            const span = index === 0 || index === 3 ? "lg:col-span-7" : "lg:col-span-5";

            return (
              <article key={tent.slug} className={`group ${span}`}>
                <Link
                  href={`/tents/${tent.slug}`}
                  className="block focus-visible:outline-offset-4"
                  aria-label={`Explore ${tent.name}`}
                >
                  <div
                    className={`relative flex aspect-[1.42/1] items-center justify-center overflow-hidden ${tent.color} transition-colors group-hover:bg-charcoal group-hover:text-champagne`}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-5 top-5 text-[10px] font-bold uppercase tracking-[0.12em] text-charcoal/65 group-hover:text-ivory/70 sm:left-7 sm:top-7"
                    >
                      {tent.suitable}
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute bottom-5 right-5 text-[10px] font-bold tracking-[0.12em] text-charcoal/60 group-hover:text-ivory/70 sm:bottom-7 sm:right-7"
                    >
                      VIEW STRUCTURE ↗
                    </span>
                    <div className="h-[78%] w-[75%] text-charcoal transition-transform duration-500 group-hover:scale-[1.04] group-hover:text-champagne sm:h-[84%]">
                      <TentIllustration
                        variant={tent.illustration}
                        label={tent.name}
                      />
                    </div>
                  </div>
                </Link>

                <div className="flex items-start justify-between gap-4 border-b border-charcoal/20 py-4">
                  <div>
                    <h3 className="font-heading text-lg font-extrabold tracking-[-0.04em] sm:text-xl">
                      {tent.name}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-stone sm:text-sm">
                      {tent.suitable}
                    </p>
                  </div>
                  <a
                    href="https://wa.me/254737518202"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Enquire about ${tent.name} on WhatsApp`}
                    className="mt-1 shrink-0 text-xs font-extrabold text-whatsapp underline decoration-whatsapp decoration-2 underline-offset-4 transition-colors hover:text-whatsapp-dark"
                  >
                    Enquire
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
