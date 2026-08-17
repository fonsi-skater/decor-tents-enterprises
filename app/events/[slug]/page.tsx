import { events } from "@/lib/events-data";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return events.map((event) => ({ slug: event.slug }));
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function EventDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const event = events.find((e) => e.slug === slug);

  if (!event) {
    notFound();
  }

  return (
    <main className="bg-ivory text-charcoal">
      <section className="bg-charcoal text-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-4">
            {event.type} · {event.location}
          </p>
          <h1 className="font-heading text-4xl md:text-5xl leading-tight max-w-3xl">
            {event.name}
          </h1>
          <p className="font-body text-ivory/70 max-w-2xl mt-4 leading-relaxed">
            {event.description}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 md:px-10 py-12">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-y border-charcoal/10 py-8">
          <div>
            <p className="font-body text-xs uppercase tracking-wider text-champagne mb-1">
              Event Type
            </p>
            <p className="font-body text-sm">{event.type}</p>
          </div>
          <div>
            <p className="font-body text-xs uppercase tracking-wider text-champagne mb-1">
              Location
            </p>
            <p className="font-body text-sm">{event.location}</p>
          </div>
          <div>
            <p className="font-body text-xs uppercase tracking-wider text-champagne mb-1">
              Guest Capacity
            </p>
            <p className="font-body text-sm">{event.guestCapacity}</p>
          </div>
          <div>
            <p className="font-body text-xs uppercase tracking-wider text-champagne mb-1">
              Services Provided
            </p>
            <p className="font-body text-sm">{event.servicesProvided.join(", ")}</p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 md:px-10 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <p className="font-body text-xs uppercase tracking-[0.2em] text-champagne mb-3">
              Before
            </p>
            {/* TODO: replace with real "before" photo of the empty venue */}
            <div className="aspect-[4/5] w-full bg-gradient-to-br from-charcoal via-[#2a2520] to-charcoal border border-charcoal/10" />
            <p className="font-body text-sm text-stone mt-3">
              The empty venue, before any setup began.
            </p>
          </div>
          <div>
            <p className="font-body text-xs uppercase tracking-[0.2em] text-champagne mb-3">
              Setup
            </p>
            {/* TODO: replace with real setup/installation photo */}
            <div className="aspect-[4/5] w-full bg-gradient-to-br from-charcoal via-[#2a2520] to-charcoal border border-charcoal/10" />
            <p className="font-body text-sm text-stone mt-3">
              Tent installation, decor and logistics underway.
            </p>
          </div>
          <div>
            <p className="font-body text-xs uppercase tracking-[0.2em] text-champagne mb-3">
              After
            </p>
            {/* TODO: replace with real finished-event photo */}
            <div className="aspect-[4/5] w-full bg-gradient-to-br from-charcoal via-[#2a2520] to-charcoal border border-charcoal/10" />
            <p className="font-body text-sm text-stone mt-3">
              The finished event, ready for guests.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-charcoal text-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20 text-center">
          <p className="font-heading text-2xl md:text-3xl mb-6">
            Planning an Event Like This?
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://wa.me/YOURNUMBER"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-champagne hover:bg-champagne-dark text-charcoal font-body text-sm uppercase tracking-wider px-8 py-4 transition-colors"
            >
              WhatsApp Us
            </a>
            <a
              href="tel:+254700000000"
              className="inline-flex items-center justify-center border border-ivory/30 hover:border-champagne text-ivory hover:text-champagne font-body text-sm uppercase tracking-wider px-8 py-4 transition-colors"
            >
              Call Us
            </a>
            <a
              href="mailto:info@decortents.com"
              className="inline-flex items-center justify-center border border-ivory/30 hover:border-champagne text-ivory hover:text-champagne font-body text-sm uppercase tracking-wider px-8 py-4 transition-colors"
            >
              Email Us
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
