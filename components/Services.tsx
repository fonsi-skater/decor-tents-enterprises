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
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24 lg:px-12 lg:py-32">
        <div className="max-w-[520px] lg:sticky lg:top-32 lg:self-start">
          <h2 className="font-heading text-[clamp(2.8rem,5.5vw,5.4rem)] font-extrabold leading-[0.98] tracking-[-0.075em]">
            Everything your event needs,
            <span className="text-champagne"> under one roof.</span>
          </h2>
          <p className="mt-6 max-w-[48ch] text-base leading-7 text-ivory/75">
            Planning, structures, decor and logistics — brought together to
            make the whole experience easier.
          </p>
          <Link
            href="/services"
            className="mt-8 inline-flex items-center gap-4 border-b border-champagne pb-3 text-sm font-bold text-champagne transition-colors hover:text-ivory"
          >
            Explore all services <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="border-t border-ivory/20">
          {services.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="group grid gap-3 border-b border-ivory/20 py-6 transition-colors hover:bg-ivory/[0.045] sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)_24px] sm:items-center sm:gap-6 sm:py-7"
            >
              <h3 className="font-heading text-xl font-bold tracking-[-0.045em] text-ivory transition-colors group-hover:text-champagne sm:text-2xl">
                {service.title}
              </h3>
              <p className="max-w-[46ch] text-sm leading-6 text-ivory/70">
                {service.description}
              </p>
              <span
                aria-hidden="true"
                className="hidden text-xl text-champagne transition-transform group-hover:translate-x-1 sm:block"
              >
                ↗
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
