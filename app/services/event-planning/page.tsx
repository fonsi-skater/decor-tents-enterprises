import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Event Planning",
  description: "Professional planning and coordination for private and corporate events, from first concept to final walkthrough.",
};

const offerings = [
  "Concept development and event design",
  "Vendor coordination and scheduling",
  "Day-of event management",
  "Timeline and logistics planning",
  "Budget guidance and planning support",
];

export default function EventPlanningPage() {
  return (
    <main className="bg-ivory text-charcoal">
      <section className="bg-charcoal text-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-4">Event Planning</p>
          <h1 className="font-heading text-4xl md:text-5xl leading-tight max-w-3xl">Planning and Coordination, Handled End to End</h1>
          <p className="font-body text-ivory/70 max-w-2xl mt-4 leading-relaxed">
            From first concept to final walkthrough, our planning team coordinates every detail so your event runs smoothly, whether private or corporate.
          </p>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
        <div>
          <p className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-6">What's Included</p>
          <ul className="space-y-3">
            {offerings.map((item) => (
              <li key={item} className="font-body text-stone flex items-start gap-3">
                <span className="text-champagne mt-1">—</span>{item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <img src="/images/event-planning.jpg" alt="Banquet hall laid out with gold and black chair covers and flower centrepieces" className="aspect-[4/3] w-full object-cover border border-charcoal/10" />
        </div>
      </section>
      <section className="bg-charcoal text-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24 text-center">
          <p className="font-heading text-2xl md:text-3xl mb-6 max-w-2xl mx-auto">Ready to Start Planning Your Event?</p>
          <a href="https://wa.me/254737518202" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center bg-whatsapp hover:bg-whatsapp-dark text-white font-body text-sm uppercase tracking-wider px-8 py-4 transition-colors">
            WhatsApp Us
          </a>
        </div>
      </section>
    </main>
  );
}
