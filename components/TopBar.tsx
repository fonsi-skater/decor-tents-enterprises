export default function TopBar() {
  return (
    <div className="bg-charcoal text-ivory/80">
      <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-between px-5 text-[11px] sm:px-8 lg:px-12">
        <div className="flex items-center gap-5">
          <a
            href="tel:+254737518202"
            className="transition-colors hover:text-champagne"
          >
            +254 737 518 202
          </a>
          <span aria-hidden="true" className="hidden h-3 w-px bg-ivory/25 sm:block" />
          <a
            href="mailto:fonsialphonce@gmail.com"
            className="hidden transition-colors hover:text-champagne sm:block"
          >
            fonsialphonce@gmail.com
          </a>
        </div>
        <div className="flex items-center gap-5">
          <a
            href="https://facebook.com/YOURPAGE"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden transition-colors hover:text-champagne md:block"
          >
            Facebook
          </a>
          <a
            href="https://tiktok.com/@YOURPAGE"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden transition-colors hover:text-champagne md:block"
          >
            TikTok
          </a>
          <p className="hidden font-medium tracking-[0.08em] text-champagne sm:block">
            NAIROBI, KENYA
          </p>
        </div>
      </div>
    </div>
  );
}
