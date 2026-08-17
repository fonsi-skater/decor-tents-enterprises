import Link from "next/link";

const services = [
  {
    title: "Event Planning",
    description:
      "Professional planning and coordination for private and corporate events, from first concept to final walkthrough.",
    href: "/services/event-planning",
  },
  {
    title: "Tent Manufacturing",
    description:
      "Custom event tents and temporary structures, built in-house to fit the scale and style of your event.",
    href: "/services/tent-manufacturing",
  },
  {
    title: "Tent Hire",
    description:
      "Professional tents suitable for weddings, corporate functions and outdoor celebrations of every capacity.",
    href: "/services/tent-hire",
  },
  {
    title: "Event Decor",
    description:
      "Venue styling, furniture, lighting, draping, staging and decorative elements that transform a space.",
    href: "/services/event-decor",
  },
  {
    title: "Transport & Logistics",
    description:
      "Delivery, transportation, installation, collection and full event logistics coordination.",
    href: "/services/transport-logistics",
  },
  {
    title: "Corporate Events",
    description:
      "Professional event infrastructure and production for companies, NGOs, banks and institutions.",
    href: "/services/corporate-events",
  },
];

export default function Services() {
  return (
    <section className="bg-charcoal text-ivory">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="max-w-2xl mb-14">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-4">
            What We Do
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl leading-tight">
            Everything Your Event Needs, Under One Roof
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="group block border border-ivory/10 hover:border-champagne/50 transition-colors"
            >
              {/* TODO: replace with real service photography */}
              <div className="aspect-[4/3] w-full bg-gradient-to-br from-[#2a2520] via-charcoal to-[#2a2520]" />
              <div className="p-6">
                <h3 className="font-heading text-xl mb-2 group-hover:text-champagne transition-colors">
                  {service.title}
                </h3>
                <p className="font-body text-sm text-ivory/65 leading-relaxed mb-4">
                  {service.description}
                </p>
                <span className="font-body text-xs uppercase tracking-wider text-champagne">
                  Learn More →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
