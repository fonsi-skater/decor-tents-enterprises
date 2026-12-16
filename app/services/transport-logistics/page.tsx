import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Transport & Logistics",
  description: "Delivery, transportation, installation, collection and full event logistics coordination.",
};

const capabilities = [
  "Tent transportation",
  "Equipment delivery",
  "Furniture delivery",
  "Installation logistics",
  "Collection",
  "Setup and teardown",
  "Event logistics coordination",
];

export default function TransportLogisticsPage() {
  return (
    <main className="bg-ivory text-charcoal">
      <section className="bg-charcoal text-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-4">Transport & Logistics</p>
          <h1 className="font-heading text-4xl md:text-5xl leading-tight max-w-3xl">Event Logistics</h1>
          <p className="font-body text-ivory/70 max-w-2xl mt-4 leading-relaxed">
            Even the most beautifully designed event depends on flawless logistics. Our team handles delivery, installation, collection and teardown, so nothing is left to chance.
          </p>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
        <div>
          <p className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-6">What We Handle</p>
          <ul className="space-y-3">
            {capabilities.map((item) => (
              <li key={item} className="font-body text-stone flex items-start gap-3">
                <span className="text-champagne mt-1">—</span>{item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <img src="/images/transport-logistics.jpg" alt="White Mitsubishi delivery truck with a crew member on a lawn, ready to move tents and equipment" className="aspect-[4/3] w-full object-cover border border-charcoal/10" />
        </div>
      </section>
      <section className="bg-charcoal text-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24 text-center">
          <p className="font-heading text-2xl md:text-3xl mb-6 max-w-2xl mx-auto">Need Event Logistics?</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="https://wa.me/254737518202" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center bg-whatsapp hover:bg-whatsapp-dark text-white font-body text-sm uppercase tracking-wider px-8 py-4 transition-colors">
              WhatsApp Us
            </a>
            <a href="tel:+254737518202" className="inline-flex items-center justify-center border border-ivory/30 hover:border-champagne text-ivory hover:text-champagne font-body text-sm uppercase tracking-wider px-8 py-4 transition-colors">
              Call Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
