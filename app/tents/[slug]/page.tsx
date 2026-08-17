import { tents } from "@/lib/tents-data";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return tents.map((tent) => ({ slug: tent.slug }));
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function TentDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const tent = tents.find((t) => t.slug === slug);

  if (!tent) {
    notFound();
  }

  return (
    <main className="bg-ivory text-charcoal">
      <section className="bg-charcoal text-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-4">
            {tent.category}
          </p>
          <h1 className="font-heading text-4xl md:text-5xl leading-tight max-w-3xl">
            {tent.name}
          </h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
        <div>
          {/* TODO: replace with real tent photography gallery */}
          <div className="aspect-[4/5] w-full bg-gradient-to-br from-charcoal via-[#2a2520] to-charcoal border border-champagne/20" />
        </div>

        <div>
          <p className="font-body text-stone leading-relaxed mb-8">
            {tent.description}
          </p>

          <div className="grid grid-cols-2 gap-6 mb-8">
            <div>
              <p className="font-body text-xs uppercase tracking-wider text-champagne mb-1">
                Capacity
              </p>
              <p className="font-body text-sm text-charcoal">{tent.capacity}</p>
            </div>
            <div>
              <p className="font-body text-xs uppercase tracking-wider text-champagne mb-1">
                Available Sizes
              </p>
              <p className="font-body text-sm text-charcoal">
                {tent.sizes.join(", ")}
              </p>
            </div>
            <div>
              <p className="font-body text-xs uppercase tracking-wider text-champagne mb-1">
                Suitable For
              </p>
              <p className="font-body text-sm text-charcoal">{tent.suitable}</p>
            </div>
          </div>

          <p className="font-body text-xs uppercase tracking-wider text-champagne mb-3">
            Features
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-10">
            {tent.features.map((feature) => (
              <li
                key={feature}
                className="font-body text-sm text-stone flex items-start gap-2"
              >
                <span className="text-champagne mt-1">—</span>
                {feature}
              </li>
            ))}
          </ul>

          <div className="border-t border-charcoal/10 pt-8">
            <p className="font-heading text-xl mb-4">Interested in this Tent?</p>
            <div className="flex flex-wrap gap-4">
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
                className="inline-flex items-center justify-center border border-charcoal/20 hover:border-champagne text-charcoal hover:text-champagne font-body text-sm uppercase tracking-wider px-8 py-4 transition-colors"
              >
                Call Us
              </a>
              <a
                href="mailto:info@decortents.com"
                className="inline-flex items-center justify-center border border-charcoal/20 hover:border-champagne text-charcoal hover:text-champagne font-body text-sm uppercase tracking-wider px-8 py-4 transition-colors"
              >
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
