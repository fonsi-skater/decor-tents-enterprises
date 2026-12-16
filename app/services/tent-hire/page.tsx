import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tent Hire",
  description: "Professional tents suitable for weddings, corporate functions and outdoor celebrations of every capacity.",
};

const offerings = [
  "Flexible short-term and multi-day hire",
  "Tents suited to weddings, corporate events and private parties",
  "Optional flooring, lighting and side walls",
  "Delivery, setup and collection included",
];

export default function TentHirePage() {
  return (
    <main className="bg-ivory text-charcoal">
      <section className="bg-charcoal text-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-4">Tent Hire</p>
          <h1 className="font-heading text-4xl md:text-5xl leading-tight max-w-3xl">Professional Tents for Every Occasion</h1>
          <p className="font-body text-ivory/70 max-w-2xl mt-4 leading-relaxed">
            Whether it's an intimate garden party or a large corporate function, our hire fleet covers a full range of sizes, styles and capacities.
          </p>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
        <div>
          <img src="/images/tent-hire.jpg" alt="White draped gazebo tent on a garden lawn with a lectern and flowers" className="aspect-[4/3] w-full object-cover border border-charcoal/10" />
        </div>
        <div>
          <p className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-6">What's Included</p>
          <ul className="space-y-3 mb-8">
            {offerings.map((item) => (
              <li key={item} className="font-body text-stone flex items-start gap-3">
                <span className="text-champagne mt-1">—</span>{item}
              </li>
            ))}
          </ul>
          <a href="/tents" className="inline-flex items-center justify-center border border-charcoal/20 hover:border-champagne text-charcoal hover:text-champagne font-body text-sm uppercase tracking-wider px-8 py-4 transition-colors">
            Browse Tent Catalogue →
          </a>
        </div>
      </section>
      <section className="bg-charcoal text-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24 text-center">
          <p className="font-heading text-2xl md:text-3xl mb-6 max-w-2xl mx-auto">Interested in Hiring a Tent?</p>
          <a href="https://wa.me/254737518202" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center bg-whatsapp hover:bg-whatsapp-dark text-white font-body text-sm uppercase tracking-wider px-8 py-4 transition-colors">
            WhatsApp Us
          </a>
        </div>
      </section>
    </main>
  );
}
