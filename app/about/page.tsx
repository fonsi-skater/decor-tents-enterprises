import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Decor Tents Enterprises — our story, mission, vision, values, and what makes us different as an event infrastructure company.",
};

const values = [
  {
    title: "Reliability",
    description: "We show up, on time, every time — because your event only happens once.",
  },
  {
    title: "Craftsmanship",
    description: "From manufacturing to final styling, we care about how things are built and how they look.",
  },
  {
    title: "Integration",
    description: "Planning, structure, decor and logistics working as one system, not scattered vendors.",
  },
  {
    title: "Partnership",
    description: "We work alongside you, not just for you, from first concept to final teardown.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-ivory text-charcoal">
      <section className="bg-charcoal text-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-4">
            Who We Are
          </p>
          <h1 className="font-heading text-4xl md:text-5xl leading-tight max-w-3xl">
            An Event Infrastructure and Experience Company
          </h1>
          <p className="font-body text-ivory/70 max-w-2xl mt-4 leading-relaxed">
            Decor Tents Enterprises brings planning, manufacturing, decor and logistics
            together under one roof, so your event moves from idea to reality without
            friction.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
        <div>
          <p className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-4">
            Our Story
          </p>
          <p className="font-body text-stone leading-relaxed">
            Decor Tents Enterprises began with a simple observation: event clients were
            forced to coordinate separate planners, tent hire companies, decor vendors and
            transport providers just to bring one event to life. We built a company that
            does all of it — planning, in-house tent manufacturing, decor, equipment and
            logistics — as a single, accountable team.
          </p>
        </div>
        <div>
          <img src="/images/about-team.jpg" alt="Decor Tents Enterprises crew member working at the company delivery truck" className="aspect-[4/3] w-full object-cover border border-champagne/20" />
        </div>
      </section>

      <section className="bg-charcoal text-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <p className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-4">
              Our Mission
            </p>
            <p className="font-heading text-2xl md:text-3xl leading-snug">
              To build the physical and creative foundation on which memorable events are made.
            </p>
          </div>
          <div>
            <p className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-4">
              Our Vision
            </p>
            <p className="font-heading text-2xl md:text-3xl leading-snug">
              To be the most trusted end-to-end event infrastructure company in the region.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
        <p className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-4">
          Our Values
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-6">
          {values.map((value) => (
            <div key={value.title} className="border-t-2 border-champagne pt-4">
              <h3 className="font-heading text-lg mb-2">{value.title}</h3>
              <p className="font-body text-sm text-stone leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-charcoal text-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-4">
            What Makes Us Different
          </p>
          <h2 className="font-heading text-3xl md:text-4xl leading-tight max-w-3xl mb-6">
            Planning, Manufacturing, Decor and Logistics — Under One Team
          </h2>
          <p className="font-body text-ivory/70 max-w-2xl leading-relaxed">
            Most companies in this space specialize in one piece of the puzzle. We build
            the tents ourselves, style the space ourselves, and move everything ourselves —
            which means fewer handoffs, fewer surprises, and one team accountable for the
            entire outcome.
          </p>
        </div>
      </section>
    </main>
  );
}
