import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-ivory">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <h3 className="font-heading text-lg mb-3">Decor Tents Enterprises</h3>
          <p className="font-body text-sm text-ivory/70 italic">
            We Build the Space. You Create the Moment.
          </p>
        </div>

        <div>
          <h4 className="font-body text-xs uppercase tracking-[0.2em] text-champagne mb-4">
            Services
          </h4>
          <ul className="flex flex-col gap-2 font-body text-sm text-ivory/80">
            <li><Link href="/services/event-planning">Event Planning</Link></li>
            <li><Link href="/services/tent-manufacturing">Tent Manufacturing</Link></li>
            <li><Link href="/services/tent-hire">Tent Hire</Link></li>
            <li><Link href="/services/event-decor">Decor</Link></li>
            <li><Link href="/services/transport-logistics">Transport &amp; Logistics</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-body text-xs uppercase tracking-[0.2em] text-champagne mb-4">
            Company
          </h4>
          <ul className="flex flex-col gap-2 font-body text-sm text-ivory/80">
            <li><Link href="/about">About</Link></li>
            <li><Link href="/events">Events</Link></li>
            <li><Link href="/tents">Tents</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-body text-xs uppercase tracking-[0.2em] text-champagne mb-4">
            Connect
          </h4>
          <ul className="flex flex-col gap-2 font-body text-sm text-ivory/80">
            <li><a href="https://wa.me/254737518202" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            <li><a href="https://facebook.com/YOURPAGE" target="_blank" rel="noopener noreferrer">Facebook</a></li>
            <li><a href="https://tiktok.com/@YOURPAGE" target="_blank" rel="noopener noreferrer">TikTok</a></li>
            <li><a href="mailto:fonsialphonce@gmail.com">Email</a></li>
            <li><a href="tel:+254737518202">Phone</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/10 py-6 text-center font-body text-xs text-ivory/50">
        &copy; {new Date().getFullYear()} Decor Tents Enterprises. All rights reserved.
      </div>
    </footer>
  );
}