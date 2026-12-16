import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Corporate Events",
  description: "Professional event infrastructure and production for companies, NGOs, banks, universities, government institutions and embassies.",
};

const serviceList = ["Conferences", "AGMs", "Product Launches", "Award Ceremonies", "Corporate Parties", "Exhibitions", "Outdoor Corporate Functions"];

const emphasis = [
  { title: "Professionalism", description: "A polished, corporate-grade presentation from setup to teardown." },
  { title: "Reliability", description: "We show up on schedule, every time, for organizations that cannot afford delays." },
  { title: "Branding", description: "Structures and spaces that can carry your organization's branding seamlessly." },
  { title: "Scale", description: "From boardroom-sized gatherings to structures for a thousand-plus guests." },
  { title: "Safety", description: "Professional installation and structural standards you can rely on." },
  { title: "Professional Teams", description: "Experienced crews trained to work within corporate environments." },
];

export default function CorporateEventsPage() {
  return (
    <main className="bg-ivory text-charcoal">
      <section className="bg-charcoal text-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-4">For Organizations</p>
          <h1 className="font-heading text-4xl md:text-5xl leading-tight max-w-3xl">Corporate Events</h1>
          <p className="font-body text-ivory/70 max-w-2xl mt-4 leading-relaxed">
            Trusted by companies, NGOs, universities, government institutions, banks and embassies for events that demand professionalism at scale.
          </p>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
        <div>
          <p className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-6">Services</p>
          <div className="flex flex-wrap gap-3">
            {serviceList.map((service) => (
              <span key={service} className="font-body text-xs uppercase tracking-wider border border-charcoal/20 px-4 py-2">{service}</span>
            ))}
          </div>
        </div>
        <img
          src="/images/corporate-events.jpg"
          alt="Branded exhibition tent with pink draping and corporate banners at a stadium event"
          className="aspect-[4/3] w-full object-cover border border-charcoal/10"
        />
      </section>
      <section className="bg-charcoal text-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-10">What We Bring</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {emphasis.map((item) => (
              <div key={item.title} className="border-t-2 border-champagne pt-4">
                <h3 className="font-heading text-lg mb-2">{item.title}</h3>
                <p className="font-body text-sm text-ivory/70 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24 text-center">
        <p className="font-heading text-2xl md:text-3xl mb-6 max-w-2xl mx-auto">Planning a Corporate Function?</p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="https://wa.me/254737518202" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center bg-whatsapp hover:bg-whatsapp-dark text-white font-body text-sm uppercase tracking-wider px-8 py-4 transition-colors">
            WhatsApp Us
          </a>
          <a href="mailto:fonsialphonce@gmail.com" className="inline-flex items-center justify-center border border-charcoal/20 hover:border-champagne text-charcoal hover:text-champagne font-body text-sm uppercase tracking-wider px-8 py-4 transition-colors">
            Email Us
          </a>
        </div>
      </section>
    </main>
  );
}
