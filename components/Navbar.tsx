"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Tents", href: "/tents" },
  { label: "Events", href: "/events" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-ivory/95 backdrop-blur border-b border-champagne/20">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-20">
        <Link href="/" className="flex flex-col leading-none">
          <span className="font-heading text-xl tracking-wide text-charcoal">
            DECOR TENTS
          </span>
          <span className="font-body text-[10px] tracking-[0.3em] text-stone">
            ENTERPRISES
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body text-sm uppercase tracking-wider text-charcoal hover:text-champagne-dark transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <a
            href="https://wa.me/254737518202"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-champagne hover:bg-champagne-dark text-charcoal font-body text-sm uppercase tracking-wider px-6 py-3 transition-colors"
          >
            WhatsApp Us
          </a>
        </div>

        <button
          className="md:hidden text-charcoal"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {isOpen ? (
              <path d="M6 6L18 18M6 18L18 6" strokeLinecap="round" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {isOpen && (
        <nav className="md:hidden flex flex-col bg-ivory border-t border-champagne/20 px-6 py-4 gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-body text-sm uppercase tracking-wider text-charcoal"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://wa.me/254737518202"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-center bg-champagne hover:bg-champagne-dark text-charcoal font-body text-sm uppercase tracking-wider px-6 py-3 mt-2 transition-colors"
          >
            WhatsApp Us
          </a>
        </nav>
      )}
    </header>
  );
}
