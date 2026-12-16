import type { Metadata } from "next";
import Link from "next/link";
import { getAllTents } from "@/lib/sanity";
import TentsFilter from "@/components/TentsFilter";

export const metadata: Metadata = {
  title: "Tent Catalogue",
  description: "Browse our full range of event tents — high peak, clear span, transparent, A-frame, marquee, gazebo, camping, exhibition and custom structures, plus canopies and table decor.",
};

export const revalidate = 60;

export default async function TentsPage() {
  const tents = await getAllTents();
  return (
    <main className="bg-ivory text-charcoal">
      <section className="bg-charcoal text-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-4">Our Structures</p>
          <h1 className="font-heading text-4xl md:text-5xl leading-tight max-w-3xl">Tent Catalogue</h1>
          <p className="font-body text-ivory/70 max-w-2xl mt-4 leading-relaxed">
            From intimate gatherings to large-scale corporate productions, explore the structures we manufacture and hire for every type of event.
          </p>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
        {tents.length === 0 ? (
          <p className="font-body text-stone">No tents published yet. Add one in the Sanity Studio.</p>
        ) : (
          <TentsFilter tents={tents} />
        )}
      </section>
    </main>
  );
}
