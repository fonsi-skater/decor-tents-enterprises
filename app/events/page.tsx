import type { Metadata } from "next";
import { getAllEvents } from "@/lib/sanity";
import EventsFilter from "@/components/EventsFilter";

export const metadata: Metadata = {
  title: "Events We've Built",
  description: "A look at the weddings, corporate functions and celebrations Decor Tents Enterprises has brought to life.",
};

export const revalidate = 60;

export default async function EventsPage() {
  const events = await getAllEvents();
  return (
    <main className="bg-ivory text-charcoal">
      <section className="bg-charcoal text-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-4">Our Portfolio</p>
          <h1 className="font-heading text-4xl md:text-5xl leading-tight max-w-3xl">Events We&apos;ve Built</h1>
          <p className="font-body text-ivory/70 max-w-2xl mt-4 leading-relaxed">
            A look at the weddings, corporate functions and celebrations we have brought to life.
          </p>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
        {events.length === 0 ? (
          <p className="font-body text-stone">No events published yet. Add one in the Sanity Studio.</p>
        ) : (
          <EventsFilter events={events} />
        )}
      </section>
    </main>
  );
}
