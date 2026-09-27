import Link from "next/link";

const serviceLinks = [
  { label: "Event Planning", href: "/services/event-planning" },
  { label: "Tent Manufacturing", href: "/services/tent-manufacturing" },
  { label: "Tent Hire", href: "/services/tent-hire" },
  { label: "Event Decor", href: "/services/event-decor" },
  { label: "Transport & Logistics", href: "/services/transport-logistics" },
];

const companyLinks = [
  { label: "About", href: "/about" },
  { label: "Events", href: "/events" },
  { label: "Tents", href: "/tents" },
  { label: "Contact", href: "/contact" },
];

const linkClass =
  "transition-colors hover:text-champagne focus-visible:text-champagne";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-ivory">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.3fr_1fr_0.8fr_1fr] lg:px-12 lg:py-20">
        <div className="max-w-[330px]">
          <Link href="/" className="inline-flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center bg-champagne text-xl font-extrabold text-charcoal">
              D
            </span>
            <span className="font-heading text-lg font-extrabold tracking-[-0.05em]">
              Decor Tents
            </span>
          </Link>
          <p className="mt-5 max-w-[32ch] text-sm leading-6 text-ivory/70">
            We Build the Space. You Create the Moment.
          </p>
        </div>

        <div>
          <h2 className="mb-5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-champagne">
            Services
          </h2>
          <ul className="flex flex-col gap-3 text-sm text-ivory/80">
            {serviceLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-champagne">
            Company
          </h2>
          <ul className="flex flex-col gap-3 text-sm text-ivory/80">
            {companyLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-champagne">
            Get in touch
          </h2>
          <ul className="flex flex-col gap-3 text-sm text-ivory/80">
            <li>
              <a
                href="https://wa.me/254737518202"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                WhatsApp
              </a>
            </li>
            <li>
              <a href="mailto:fonsialphonce@gmail.com" className={linkClass}>
                Email
              </a>
            </li>
            <li>
              <a
                href="https://facebook.com/YOURPAGE"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                Facebook
              </a>
            </li>
            <li>
              <a
                href="https://tiktok.com/@YOURPAGE"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                TikTok
              </a>
            </li>
            <li>
              <a href="tel:+254737518202" className={linkClass}>
                +254 737 518 202
              </a>
            </li>
            <li className="pt-1 text-xs text-ivory/55">Nairobi, Kenya</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/15">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-2 px-5 py-5 text-[10px] text-ivory/55 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <p>&copy; {new Date().getFullYear()} Decor Tents Enterprises. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
