"use client";

import Link from "next/link";
import { useState } from "react";
import { events } from "@/lib/events-data";

const categories = ["All", "Weddings", "Corporate", "Parties"];

export default function EventsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredEvents =
    activeCategory === "All"
      ? events
      : events.filter((event) => event.type === activeCategory);

  return (
    <main className="bg-ivory text-charcoal">
      <section className="bg-charcoal text-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-4">
            Our Portfolio
          </p>
          <h1 className="font-heading text-4xl md:text-5xl leading-tight max-w-3xl">
            Events We&apos;ve Built
          </h1>
          <p className="font-body text-ivory/70 max-w-2xl mt-4 leading-relaxed">
            A look at the weddings, corporate functions and celebrations we have brought to life.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="flex flex-wrap gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`font-body text-xs uppercase tracking-wider px-5 py-2 border transition-colors ${
                activeCategory === category
                  ? "bg-champagne border-champagne text-charcoal"
                  : "border-charcoal/20 text-charcoal hover:border-champagne"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
          {filteredEvents.map((event) => (
            <Link
              key={event.slug}
              href={`/events/${event.slug}`}
              className="group block"
            >
              {/* TODO: replace with real event photography */}
              <div className="aspect-[16/10] w-full bg-gradient-to-br from-charcoal via-[#2a2520] to-charcoal border border-charcoal/10 group-hover:border-champagne/50 transition-colors" />
              <div className="pt-4">
                <p className="font-body text-[10px] uppercase tracking-[0.2em] text-champagne mb-1">
                  {event.type} · {event.location}
                </p>
                <h3 className="font-heading text-xl mb-1">{event.name}</h3>
                <p className="font-body text-xs text-stone uppercase tracking-wider">
                  {event.guestCapacity}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {filteredEvents.length === 0 && (
          <p className="font-body text-stone">No events found in this category yet.</p>
        )}
      </section>
    </main>
  );
}
