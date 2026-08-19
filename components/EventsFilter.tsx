"use client";

import Link from "next/link";
import { useState } from "react";
import { urlFor, type SanityEvent } from "@/lib/sanity";

const categories = [
  "All",
  "Weddings",
  "Corporate",
  "Conferences",
  "Parties",
  "Graduations",
  "Exhibitions",
  "Outdoor Events",
  "Traditional Events",
  "Other",
];

export default function EventsFilter({ events }: { events: SanityEvent[] }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const presentCategories = ["All", ...new Set(events.map((e) => e.eventType).filter(Boolean) as string[])];

  const filteredEvents =
    activeCategory === "All"
      ? events
      : events.filter((event) => event.eventType === activeCategory);

  return (
    <>
      <div className="flex flex-wrap gap-3 mb-12">
        {presentCategories.map((category) => (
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
        {filteredEvents.map((event) => {
          const image = event.coverImage || event.gallery?.[0] || event.afterImage;
          return (
            <Link
              key={event._id}
              href={`/events/${event.slug.current}`}
              className="group block"
            >
              <div className="aspect-[16/10] w-full bg-charcoal border border-charcoal/10 group-hover:border-champagne/50 transition-colors overflow-hidden">
                {image ? (
                  <img
                    src={urlFor(image).width(900).height(560).url()}
                    alt={event.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-charcoal via-[#2a2520] to-charcoal" />
                )}
              </div>
              <div className="pt-4">
                <p className="font-body text-[10px] uppercase tracking-[0.2em] text-champagne mb-1">
                  {event.eventType} {event.eventType && event.location ? "·" : ""} {event.location}
                </p>
                <h3 className="font-heading text-xl mb-1">{event.name}</h3>
                {event.guestCapacity && (
                  <p className="font-body text-xs text-stone uppercase tracking-wider">
                    {event.guestCapacity}
                  </p>
                )}
              </div>
            </Link>
          );
        })}
      </div>

      {filteredEvents.length === 0 && (
        <p className="font-body text-stone">No events found in this category yet.</p>
      )}
    </>
  );
}
