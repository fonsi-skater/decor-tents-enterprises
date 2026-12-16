"use client";

import Link from "next/link";
import { useState } from "react";
import { urlFor, type SanityTent } from "@/lib/sanity";

// Display order for the filter buttons. Must match studio/schemaTypes/tent.ts.
// Categories not listed here (or tents with no category) still appear under "All".
const CATEGORY_ORDER = [
  "High Peak",
  "Clear Span",
  "Clear/Transparent",
  "A-Frame",
  "Corporate",
  "Marquee",
  "Gazebo",
  "Camping & Ridge",
  "Exhibition & Booth",
  "Canopy & Carport",
  "Table & Chair Decor",
  "Custom",
];

export default function TentsFilter({ tents }: { tents: SanityTent[] }) {
  const [activeCategory, setActiveCategory] = useState("All");

  // Only show buttons for categories that have at least one published tent
  const present = new Set(tents.map((t) => t.category).filter(Boolean) as string[]);
  const known = CATEGORY_ORDER.filter((c) => present.has(c));
  const unknown = [...present].filter((c) => !CATEGORY_ORDER.includes(c));
  const buttons = ["All", ...known, ...unknown];

  const filtered =
    activeCategory === "All" ? tents : tents.filter((t) => t.category === activeCategory);

  return (
    <>
      {buttons.length > 2 && (
        <div className="flex flex-wrap gap-3 mb-12">
          {buttons.map((category) => (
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
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {filtered.map((tent) => {
          const image = tent.coverImage || tent.gallery?.[0];
          return (
            <div key={tent._id} className="group">
              <Link href={`/tents/${tent.slug.current}`} className="block">
                <div className="aspect-[4/5] w-full bg-charcoal border border-charcoal/10 group-hover:border-champagne/50 transition-colors overflow-hidden">
                  {image ? (
                    <img
                      src={urlFor(image).width(800).height(1000).url()}
                      alt={tent.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-panel" />
                  )}
                </div>
              </Link>
              <div className="pt-4">
                {tent.category && (
                  <p className="font-body text-[10px] uppercase tracking-[0.2em] text-accent-ink mb-1">
                    {tent.category}
                  </p>
                )}
                <h3 className="font-heading text-xl mb-1">{tent.name}</h3>
                {(tent.suitable || tent.capacity) && (
                  <p className="font-body text-xs text-stone uppercase tracking-wider mb-3">
                    {tent.suitable} {tent.suitable && tent.capacity ? "·" : ""} {tent.capacity}
                  </p>
                )}
                <Link
                  href={`/tents/${tent.slug.current}`}
                  className="font-body text-xs uppercase tracking-wider text-accent-ink hover:text-charcoal transition-colors"
                >
                  View Details →
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <p className="font-body text-stone">No tents found in this category yet.</p>
      )}
    </>
  );
}
