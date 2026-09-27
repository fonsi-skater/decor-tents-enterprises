import Link from "next/link";

const services = [
  { label: "Event planning", href: "/services/event-planning" },
  { label: "Tent manufacturing", href: "/services/tent-manufacturing" },
  { label: "Event decor", href: "/services/event-decor" },
  { label: "Transport & logistics", href: "/services/transport-logistics" },
];

export default function Hero() {
  return (
    <section className="relative isolate min-h-[690px] overflow-hidden bg-charcoal text-ivory sm:min-h-[740px]">
      <img
        src="https://images.unsplash.com/photo-1641834807478-d3294ea5bbbc?fm=jpg&q=85&w=2400&auto=format&fit=crop"
        alt="A large event tent illuminated for an evening celebration"
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(24,42,69,0.94)_0%,rgba(24,42,69,0.81)_43%,rgba(24,42,69,0.22)_100%)]" />

      <div className="relative mx-auto flex min-h-[690px] w-full max-w-[1440px] min-w-0 flex-col justify-center px-5 pb-40 pt-20 sm:min-h-[740px] sm:px-8 sm:pb-44 lg:px-12">
        <div className="w-full min-w-0 max-w-[780px]">
          <h1 className="font-heading max-w-full text-[clamp(3rem,12vw,7rem)] font-extrabold leading-[0.96] tracking-[-0.075em] text-ivory">
            We build the
            <span className="block text-champagne">space.</span>
            <span className="block text-ivory">You create the</span>
            <span className="block text-ivory">moment.</span>
          </h1>
          <p className="mt-7 w-full max-w-[560px] text-base leading-7 text-ivory/85 sm:text-lg sm:leading-8">
            Event planning, tent manufacturing, decor and logistics for
            memorable events of every scale.
          </p>
          <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href="https://wa.me/254737518202"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-14 items-center justify-center gap-4 bg-whatsapp px-7 text-sm font-extrabold text-white transition-colors hover:bg-whatsapp-dark"
            >
              Plan your event
              <span aria-hidden="true" className="text-lg leading-none">↗</span>
            </a>
            <Link
              href="/tents"
              className="inline-flex min-h-14 items-center justify-center border border-ivory/65 px-7 text-sm font-bold text-ivory transition-colors hover:border-champagne hover:text-champagne"
            >
              Explore our tents
            </Link>
          </div>
        </div>

        <a
          href="https://wa.me/254737518202"
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-[133px] right-6 hidden items-center gap-4 border border-whatsapp/60 bg-charcoal/70 px-5 py-4 text-ivory backdrop-blur-[2px] transition-colors hover:border-whatsapp sm:flex lg:right-12"
        >
          <span className="flex h-10 w-10 items-center justify-center bg-whatsapp text-xl text-white">
            ↗
          </span>
          <span>
            <span className="block text-xs font-extrabold">Let&apos;s make room</span>
            <span className="mt-1 block text-[11px] text-ivory/75">
              Talk to our team in Nairobi
            </span>
          </span>
        </a>
      </div>

      <nav
        aria-label="Explore our services"
        className="absolute inset-x-0 bottom-0 border-t border-ivory/25 bg-charcoal/90 backdrop-blur-[2px]"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 sm:grid-cols-4">
          {services.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="group flex min-h-[67px] items-center justify-between border-b border-r border-ivory/15 px-5 text-[11px] font-bold text-ivory transition-colors hover:bg-champagne hover:text-charcoal sm:border-b-0 sm:px-6 sm:text-xs lg:px-8"
            >
              <span>{service.label}</span>
              <span
                aria-hidden="true"
                className="ml-2 text-champagne transition-transform group-hover:translate-x-1 group-hover:text-charcoal"
              >
                ↗
              </span>
            </Link>
          ))}
        </div>
      </nav>
    </section>
  );
}
