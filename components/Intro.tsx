export default function Intro() {
  return (
    <section className="bg-ivory text-charcoal">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
        <div className="order-2 md:order-1">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-4">
            Who We Are
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl leading-tight mb-6 text-charcoal">
            More Than Tents.
            <br />
            We Build Event Experiences.
          </h2>
          <p className="font-body text-stone leading-relaxed mb-4">
            Decor Tents Enterprises brings event planning, tent manufacturing,
            decor, equipment and transportation together into one integrated
            service — so you never have to coordinate multiple vendors to
            bring a venue to life.
          </p>
          <p className="font-body text-stone leading-relaxed">
            From the first idea to the finished venue, we handle the
            infrastructure and the details, so you can focus on the moment
            itself.
          </p>
        </div>

        <div className="order-1 md:order-2">
          {/* TODO: replace with <Image src="/images/intro.jpg" ... /> once real photography is available */}
          <div className="aspect-[4/5] w-full bg-gradient-to-br from-charcoal via-[#2a2520] to-charcoal border border-champagne/20" />
        </div>
      </div>
    </section>
  );
}
