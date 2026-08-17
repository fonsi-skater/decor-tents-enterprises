import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative h-[92vh] min-h-[640px] w-full overflow-hidden bg-charcoal">
      {/* TODO: replace this placeholder with <Image src="/images/hero.jpg" fill priority className="object-cover" alt="..." /> once the real photo is added to public/images */}
      <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-[#2a2520] to-charcoal" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/50 to-charcoal/10" />

      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 md:px-10 flex flex-col justify-end pb-16 md:pb-24">
        <p className="font-body text-xs md:text-sm uppercase tracking-[0.3em] text-champagne mb-4">
          Event Planning · Manufacturing · Decor · Logistics
        </p>

        <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-ivory leading-[1.05] max-w-4xl">
          We Build the Space.
          <br />
          You Create the Moment.
        </h1>

        <p className="font-body text-base md:text-lg text-ivory/80 max-w-xl mt-6">
          Event planning, tent manufacturing, decor and logistics for memorable events of every scale.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <a
            href="https://wa.me/YOURNUMBER"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-champagne hover:bg-champagne-dark text-charcoal font-body text-sm uppercase tracking-wider px-8 py-4 transition-colors"
          >
            WhatsApp Us
          </a>
          <Link
            href="/tents"
            className="inline-flex items-center justify-center border border-ivory/40 hover:border-champagne text-ivory hover:text-champagne font-body text-sm uppercase tracking-wider px-8 py-4 transition-colors"
          >
            Explore Our Tents
          </Link>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2 mt-8 font-body text-xs uppercase tracking-wider text-ivory/60">
          <a href="tel:+254700000000" className="hover:text-champagne transition-colors">Call Us</a>
          <a href="mailto:info@decortents.com" className="hover:text-champagne transition-colors">Email Us</a>
          <a href="https://facebook.com/YOURPAGE" target="_blank" rel="noopener noreferrer" className="hover:text-champagne transition-colors">Facebook</a>
          <a href="https://tiktok.com/@YOURPAGE" target="_blank" rel="noopener noreferrer" className="hover:text-champagne transition-colors">TikTok</a>
        </div>
      </div>
    </section>
  );
}
