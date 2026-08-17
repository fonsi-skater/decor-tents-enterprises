import Link from "next/link";
import { tents } from "@/lib/tents-data";

export default function TentsPage() {
  return (
    <main className="bg-ivory text-charcoal">
      {/* Page header */}
      <section className="bg-charcoal text-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-4">
            Our Structures
          </p>
          <h1 className="font-heading text-4xl md:text-5xl leading-tight max-w-3xl">
            Tent Catalogue
          </h1>
          <p className="font-body text-ivory/70 max-w-2xl mt-4 leading-relaxed">
            From intimate gatherings to large-scale corporate productions, explore the structures we manufacture and hire for every type of event.
          </p>
        </div>
      </section>

      {/* Tent grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {tents.map((tent) => (
            <div key={tent.slug} className="group">
              {/* TODO: replace with real tent photography */}
              <Link href={`/tents/${tent.slug}`} className="block">
                <div className="aspect-[4/5] w-full bg-gradient-to-br from-charcoal via-[#2a2520] to-charcoal border border-charcoal/10 group-hover:border-champagne/50 transition-colors" />
              </Link>
              <div className="pt-4">
                <p className="font-body text-[10px] uppercase tracking-[0.2em] text-champagne mb-1">
                  {tent.category}
                </p>
                <h3 className="font-heading text-xl mb-1">{tent.name}</h3>
                <p className="font-body text-xs text-stone uppercase tracking-wider mb-3">
                  {tent.suitable} · {tent.capacity}
                </p>
                <Link
                  href={`/tents/${tent.slug}`}
                  className="font-body text-xs uppercase tracking-wider text-champagne hover:text-champagne-dark transition-colors"
                >
                  View Details →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
