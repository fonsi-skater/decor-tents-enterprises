import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative h-[85vh] min-h-[600px] w-full overflow-hidden bg-charcoal">
      {/* Temporary placeholder photo (Unsplash, free license) — replace via Sanity when real photography is ready */}
      <img
        src="https://images.unsplash.com/photo-1641834807478-d3294ea5bbbc?fm=jpg&q=80&w=2400&auto=format&fit=crop"
        alt="Event tents at dusk"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-charcoal/70" />

      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-center">
        <div className="max-w-2xl text-center">
          <p className="font-body text-xs md:text-sm uppercase tracking-[0.3em] text-champagne mb-4">
            Event Planning · Manufacturing · Decor · Logistics
          </p>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl text-ivory leading-[1.05]">
            We Build the Space.
            <br />
            You Create the Moment.
          </h1>

          <p className="font-body text-base md:text-lg text-ivory/80 mt-6 mx-auto">
            Event planning, tent manufacturing, decor and logistics for memorable events of every scale.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
            <a
              href="https://wa.me/254737518202"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-champagne hover:bg-champagne-dark text-charcoal font-body text-sm uppercase tracking-wider px-8 py-4 transition-colors"
            >
              WhatsApp Us
            </a>
            <Link
              href="/tents"
              className="inline-flex items-center justify-center border border-ivory/40 hover:border-champagne text-ivory hover:text-champagne font-body text-sm uppercase tracking-wider px-8 py-4 transition-colors"
            >
              Explore Our Tents
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
