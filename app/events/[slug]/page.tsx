import { getEventBySlug, urlFor } from "@/lib/sanity";
import { notFound } from "next/navigation";
import LightboxImage from "@/components/LightboxImage";

export const revalidate = 60;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function EventDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);

  if (!event) {
    notFound();
  }

  return (
    <main className="bg-ivory text-charcoal">
      <section className="bg-charcoal text-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-4">
            {event.eventType} {event.eventType && event.location ? "·" : ""} {event.location}
          </p>
          <h1 className="font-heading text-4xl md:text-5xl leading-tight max-w-3xl">
            {event.name}
          </h1>
          {event.description && (
            <p className="font-body text-ivory/70 max-w-2xl mt-4 leading-relaxed">
              {event.description}
            </p>
          )}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 md:px-10 py-12">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 border-y border-charcoal/10 py-8">
          {event.eventType && (
            <div>
              <p className="font-body text-xs uppercase tracking-wider text-champagne mb-1">Event Type</p>
              <p className="font-body text-sm">{event.eventType}</p>
            </div>
          )}
          {event.location && (
            <div>
              <p className="font-body text-xs uppercase tracking-wider text-champagne mb-1">Location</p>
              <p className="font-body text-sm">{event.location}</p>
            </div>
          )}
          {event.guestCapacity && (
            <div>
              <p className="font-body text-xs uppercase tracking-wider text-champagne mb-1">Guest Capacity</p>
              <p className="font-body text-sm">{event.guestCapacity}</p>
            </div>
          )}
          {event.servicesProvided && event.servicesProvided.length > 0 && (
            <div>
              <p className="font-body text-xs uppercase tracking-wider text-champagne mb-1">Services Provided</p>
              <p className="font-body text-sm">{event.servicesProvided.join(", ")}</p>
            </div>
          )}
        </div>
      </section>

      {(event.beforeImage || event.setupImages?.length || event.afterImage) && (
        <section className="max-w-7xl mx-auto px-6 md:px-10 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <p className="font-body text-xs uppercase tracking-[0.2em] text-champagne mb-3">Before</p>
              <div className="aspect-[4/5] w-full bg-charcoal border border-charcoal/10 overflow-hidden">
                {event.beforeImage ? (
                  <LightboxImage
                    src={urlFor(event.beforeImage).width(800).height(1000).url()}
                    alt={`${event.name} - before`}
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-charcoal via-[#2a2520] to-charcoal" />
                )}
              </div>
              <p className="font-body text-sm text-stone mt-3">The empty venue, before any setup began.</p>
            </div>
            <div>
              <p className="font-body text-xs uppercase tracking-[0.2em] text-champagne mb-3">Setup</p>
              <div className="aspect-[4/5] w-full bg-charcoal border border-charcoal/10 overflow-hidden">
                {event.setupImages?.[0] ? (
                  <LightboxImage
                    src={urlFor(event.setupImages[0]).width(800).height(1000).url()}
                    alt={`${event.name} - setup`}
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-charcoal via-[#2a2520] to-charcoal" />
                )}
              </div>
              <p className="font-body text-sm text-stone mt-3">Tent installation, decor and logistics underway.</p>
            </div>
            <div>
              <p className="font-body text-xs uppercase tracking-[0.2em] text-champagne mb-3">After</p>
              <div className="aspect-[4/5] w-full bg-charcoal border border-charcoal/10 overflow-hidden">
                {event.afterImage ? (
                  <LightboxImage
                    src={urlFor(event.afterImage).width(800).height(1000).url()}
                    alt={`${event.name} - after`}
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-charcoal via-[#2a2520] to-charcoal" />
                )}
              </div>
              <p className="font-body text-sm text-stone mt-3">The finished event, ready for guests.</p>
            </div>
          </div>
        </section>
      )}

      {event.videoUrl && (
        <section className="max-w-7xl mx-auto px-6 md:px-10 pb-12">
          <a
            href={event.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-sm text-charcoal underline hover:text-champagne transition-colors"
          >
            Watch Event Video →
          </a>
        </section>
      )}

      <section className="bg-charcoal text-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20 text-center">
          <p className="font-heading text-2xl md:text-3xl mb-6">Planning an Event Like This?</p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://wa.me/254737518202"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-champagne hover:bg-champagne-dark text-charcoal font-body text-sm uppercase tracking-wider px-8 py-4 transition-colors"
            >
              WhatsApp Us
            </a>
            <a
              href="tel:+254737518202"
              className="inline-flex items-center justify-center border border-ivory/30 hover:border-champagne text-ivory hover:text-champagne font-body text-sm uppercase tracking-wider px-8 py-4 transition-colors"
            >
              Call Us
            </a>
            <a
              href="mailto:fonsialphonce@gmail.com"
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
