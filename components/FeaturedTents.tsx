import Link from "next/link";

const tents = [
  {
    name: "High Peak Tent",
    suitable: "Weddings · Large Gatherings",
    slug: "high-peak-tent",
  },
  {
    name: "Clear Span Marquee",
    suitable: "Corporate Events · Exhibitions",
    slug: "clear-span-marquee",
  },
  {
    name: "Transparent Tent",
    suitable: "Weddings · Evening Events",
    slug: "transparent-tent",
  },
  {
    name: "A-Frame Structure",
    suitable: "Private Parties · Outdoor Functions",
    slug: "a-frame-structure",
  },
];

export default function FeaturedTents() {
  return (
    <section className="bg-ivory text-charcoal">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <p className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-4">
              Explore Our Tents
            </p>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl leading-tight text-charcoal">
              Structures for Every Kind of Event
            </h2>
          </div>
          <Link
            href="/tents"
            className="font-body text-sm uppercase tracking-wider text-champagne hover:text-champagne-dark transition-colors whitespace-nowrap"
          >
            View Full Catalogue →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {tents.map((tent) => (
            <div key={tent.slug} className="group">
              {/* TODO: replace with real tent photography */}
              <Link href={`/tents/${tent.slug}`} className="block">
                <div className="aspect-[3/4] w-full bg-gradient-to-br from-charcoal via-[#2a2520] to-charcoal border border-charcoal/10 group-hover:border-champagne/50 transition-colors" />
              </Link>
              <div className="pt-4">
                <h3 className="font-heading text-lg mb-1">{tent.name}</h3>
                <p className="font-body text-xs text-stone uppercase tracking-wider mb-3">
                  {tent.suitable}
                </p>
                <div className="flex items-center gap-4">
                  <Link
                    href={`/tents/${tent.slug}`}
                    className="font-body text-xs uppercase tracking-wider text-champagne hover:text-champagne-dark transition-colors"
                  >
                    Explore
                  </Link>
                  <a
                    href="https://wa.me/254737518202"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-xs uppercase tracking-wider text-stone hover:text-champagne transition-colors"
                  >
                    Enquire
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
