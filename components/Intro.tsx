export default function Intro() {
  return (
    <section className="overflow-hidden bg-ivory text-charcoal">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-12 px-5 py-20 sm:px-8 sm:py-24 md:grid-cols-[1.05fr_0.95fr] md:gap-16 lg:px-12 lg:py-32">
        <div className="max-w-[620px]">
          <h2 className="font-heading text-[clamp(2.7rem,5vw,5.1rem)] font-extrabold leading-[1.02] tracking-[-0.075em]">
            More than tents.
            <span className="mt-2 block text-stone">
              We build event experiences.
            </span>
          </h2>
          <p className="mt-7 max-w-[58ch] text-base leading-7 text-stone">
            Decor Tents Enterprises brings event planning, tent manufacturing,
            decor, equipment and transportation together into one integrated
            service — so you never have to coordinate multiple vendors to bring
            a venue to life.
          </p>
          <p className="mt-4 max-w-[58ch] text-base leading-7 text-stone">
            From the first idea to the finished venue, we handle the
            infrastructure and the details, so you can focus on the moment
            itself.
          </p>
        </div>

        <div className="relative min-h-[360px] overflow-hidden bg-panel sm:min-h-[440px]">
          <svg
            aria-hidden="true"
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 660 500"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
          >
            <path
              d="M-36 401 195 117l235 284H-36Z"
              fill="var(--color-champagne)"
              fillOpacity=".08"
              stroke="var(--color-champagne)"
              strokeWidth="2"
            />
            <path
              d="M195 117v284M107 224h266M64 277h354M20 331h443"
              stroke="var(--color-ivory)"
              strokeOpacity=".48"
              strokeWidth="1.5"
            />
            <path
              d="m354 400 160-216 181 216H354Z"
              fill="var(--color-coral)"
              fillOpacity=".14"
              stroke="var(--color-coral)"
              strokeWidth="2"
            />
            <path
              d="M514 184v216m-92-106h179m-216 54h263"
              stroke="var(--color-ivory)"
              strokeOpacity=".48"
              strokeWidth="1.5"
            />
            <path
              d="M64 442h506M80 458h472"
              stroke="var(--color-ivory)"
              strokeOpacity=".35"
              strokeWidth="1"
            />
            <circle cx="195" cy="117" r="6" fill="var(--color-champagne)" />
            <circle cx="514" cy="184" r="6" fill="var(--color-coral)" />
          </svg>
          <div className="absolute left-5 top-5 border border-ivory/30 px-3 py-2 text-[9px] font-bold tracking-[0.16em] text-ivory sm:left-7 sm:top-7">
            SPACES, MADE FOR THE MOMENT
          </div>
          <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between bg-champagne px-5 py-4 text-charcoal sm:px-7">
            <span className="text-[11px] font-extrabold tracking-[0.08em]">
              PLAN · BUILD · BRING IT TO LIFE
            </span>
            <span aria-hidden="true" className="text-xl">↗</span>
          </div>
        </div>
      </div>
    </section>
  );
}
