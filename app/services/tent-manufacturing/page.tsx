import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tent Manufacturing",
  description: "Custom event tents and temporary structures designed and manufactured in-house by Decor Tents Enterprises.",
};

const steps = [
  { step: "01", title: "Design", description: "Every structure starts with a design tailored to the event, the site, and the client's vision." },
  { step: "02", title: "Material Preparation", description: "Durable, weather-resistant materials are selected and prepared to exact specifications." },
  { step: "03", title: "Fabrication", description: "Frames and canvas are fabricated in-house, engineered for strength and a clean finish." },
  { step: "04", title: "Sewing & Assembly", description: "Panels are sewn, reinforced and assembled to the required dimensions." },
  { step: "05", title: "Quality Inspection", description: "Every structure is inspected for durability, safety and finish before it leaves our workshop." },
  { step: "06", title: "Transportation", description: "Structures are transported securely to site, ready for professional installation." },
  { step: "07", title: "Installation", description: "Our teams install on-site, ensuring the structure is safe, secure and event-ready." },
];

export default function TentManufacturingPage() {
  return (
    <main className="bg-ivory text-charcoal">
      <section className="bg-charcoal text-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-4">Tent Manufacturing</p>
          <h1 className="font-heading text-4xl md:text-5xl leading-tight max-w-3xl">Built By Us</h1>
          <p className="font-body text-ivory/70 max-w-2xl mt-4 leading-relaxed">
            Unlike companies that only hire out tents made elsewhere, Decor Tents Enterprises designs and manufactures its own structures in-house — giving us full control over quality, customization and turnaround.
          </p>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
        <img
          src="/images/tent-manufacturing.jpg"
          alt="Steel tent pipes, joints and a fabricated frame in front of the Decor Tents Enterprises workshop wall"
          className="aspect-[4/3] w-full object-cover border border-charcoal/10"
        />
        <div>
          <p className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-6">In-House Fabrication</p>
          <p className="font-heading text-2xl md:text-3xl leading-snug">
            Frames and canvas are fabricated in-house, engineered for strength and a clean finish.
          </p>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
        <p className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-10">Our Process</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {steps.map((s) => (
            <div key={s.step} className="border-t-2 border-champagne pt-4">
              <p className="font-heading text-3xl text-champagne mb-2">{s.step}</p>
              <h3 className="font-heading text-lg mb-2">{s.title}</h3>
              <p className="font-body text-sm text-stone leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-charcoal text-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24 text-center">
          <p className="font-heading text-2xl md:text-3xl mb-6 max-w-2xl mx-auto">Need a Custom Structure Built to Your Specifications?</p>
          <a href="https://wa.me/254737518202" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center bg-whatsapp hover:bg-whatsapp-dark text-white font-body text-sm uppercase tracking-wider px-8 py-4 transition-colors">
            WhatsApp Us
          </a>
        </div>
      </section>
    </main>
  );
}
