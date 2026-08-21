import type { Metadata } from "next";
import { getTentBySlug, getAllTents, urlFor } from "@/lib/sanity";
import { notFound } from "next/navigation";
import LightboxImage from "@/components/LightboxImage";

export const revalidate = 60;

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tent = await getTentBySlug(slug);
  if (!tent) return { title: "Tent Not Found" };
  return {
    title: tent.name,
    description: tent.description || `${tent.name} — available for hire from Decor Tents Enterprises.`,
  };
}

export async function generateStaticParams() {
  const tents = await getAllTents();
  return tents.map((tent) => ({ slug: tent.slug.current }));
}

export default async function TentDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const tent = await getTentBySlug(slug);

  if (!tent) {
    notFound();
  }

  const mainImage = tent.coverImage || tent.gallery?.[0];

  return (
    <main className="bg-ivory text-charcoal">
      <section className="bg-charcoal text-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
          {tent.category && (
            <p className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-4">
              {tent.category}
            </p>
          )}
          <h1 className="font-heading text-4xl md:text-5xl leading-tight max-w-3xl">
            {tent.name}
          </h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
        <div>
          <div className="aspect-[4/5] w-full bg-charcoal border border-champagne/20 overflow-hidden">
            {mainImage ? (
              <LightboxImage
                src={urlFor(mainImage).width(1200).height(1500).url()}
                alt={tent.name}
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-charcoal via-[#2a2520] to-charcoal" />
            )}
          </div>

          {tent.gallery && tent.gallery.length > 1 && (
            <div className="grid grid-cols-4 gap-3 mt-4">
              {tent.gallery.slice(1, 5).map((img: any, i: number) => (
                <div key={i} className="aspect-square bg-charcoal overflow-hidden">
                  <LightboxImage
                    src={urlFor(img).width(300).height(300).url()}
                    alt={`${tent.name} photo ${i + 2}`}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          {tent.description && (
            <p className="font-body text-stone leading-relaxed mb-8">
              {tent.description}
            </p>
          )}

          <div className="grid grid-cols-2 gap-6 mb-8">
            {tent.capacity && (
              <div>
                <p className="font-body text-xs uppercase tracking-wider text-champagne mb-1">
                  Capacity
                </p>
                <p className="font-body text-sm text-charcoal">{tent.capacity}</p>
              </div>
            )}
            {tent.sizes && tent.sizes.length > 0 && (
              <div>
                <p className="font-body text-xs uppercase tracking-wider text-champagne mb-1">
                  Available Sizes
                </p>
                <p className="font-body text-sm text-charcoal">
                  {tent.sizes.join(", ")}
                </p>
              </div>
            )}
            {tent.suitable && (
              <div>
                <p className="font-body text-xs uppercase tracking-wider text-champagne mb-1">
                  Suitable For
                </p>
                <p className="font-body text-sm text-charcoal">{tent.suitable}</p>
              </div>
            )}
          </div>

          {tent.features && tent.features.length > 0 && (
            <>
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
            </>
          )}

          {tent.videoUrl && (
            <div className="mb-10">
              <p className="font-body text-xs uppercase tracking-wider text-champagne mb-3">
                Video
              </p>
              <a
                href={tent.videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-body text-sm text-charcoal underline hover:text-champagne transition-colors"
              >
                Watch Video →
              </a>
            </div>
          )}

          <div className="border-t border-charcoal/10 pt-8">
            <p className="font-heading text-xl mb-4">Interested in this Tent?</p>
            <div className="flex flex-wrap gap-4">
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
                className="inline-flex items-center justify-center border border-charcoal/20 hover:border-champagne text-charcoal hover:text-champagne font-body text-sm uppercase tracking-wider px-8 py-4 transition-colors"
              >
                Call Us
              </a>
              <a
                href="mailto:fonsialphonce@gmail.com"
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
