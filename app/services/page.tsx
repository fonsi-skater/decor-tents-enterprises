import Link from "next/link";

const services = [
  {
    title: "Event Planning",
    description: "Professional planning and coordination for private and corporate events, from first concept to final walkthrough.",
    href: "/services/event-planning",
  },
  {
    title: "Tent Manufacturing",
    description: "Custom event tents and temporary structures, built in-house to fit the scale and style of your event.",
    href: "/services/tent-manufacturing",
  },
  {
    title: "Tent Hire",
    description: "Professional tents suitable for weddings, corporate functions and outdoor celebrations of every capacity.",
    href: "/services/tent-hire",
  },
  {
    title: "Event Decor",
    description: "Venue styling, furniture, lighting, draping, staging and decorative elements that transform a space.",
    href: "/services/event-decor",
  },
  {
    title: "Transport & Logistics",
    description: "Delivery, transportation, installation, collection and full event logistics coordination.",
    href: "/services/transport-logistics",
  },
  {
    title: "Corporate Events",
    description: "Professional event infrastructure and production for companies, NGOs, banks and institutions.",
    href: "/services/corporate-events",
  },
];

export default function ServicesPage() {
  return (
    <main className="bg-ivory text-charcoal">
      <section className="bg-charcoal text-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-4">
            What We Do
          </p>
          <h1 className="font-heading text-4xl md:text-5xl leading-tight max-w-3xl">
            Everything Your Event Needs, Under One Roof
          </h1>
          <p className="font-body text-ivory/70 max-w-2xl mt-4 leading-relaxed">
            Event planning, tent manufacturing, decor, hire and logistics — six services, one accountable team.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="group block border border-charcoal/10 hover:border-champagne/50 transition-colors"
            >
              <div className="aspect-[4/3] w-full bg-gradient-to-br from-charcoal via-[#2a2520] to-charcoal" />
              <div className="p-6">
                <h3 className="font-heading text-xl mb-2 group-hover:text-champagne transition-colors">
                  {service.title}
                </h3>
                <p className="font-body text-sm text-stone leading-relaxed mb-4">
                  {service.description}
                </p>
                <span className="font-body text-xs uppercase tracking-wider text-champagne">
                  Learn More →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
