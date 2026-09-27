"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Tents", href: "/tents" },
  { label: "Events", href: "/events" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-charcoal/10 bg-ivory">
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label="Decor Tents Enterprises home"
          onClick={() => setIsOpen(false)}
        >
          <span className="flex h-10 w-10 items-center justify-center bg-champagne text-charcoal transition-colors group-hover:bg-coral">
            <svg
              aria-hidden="true"
              width="25"
              height="25"
              viewBox="0 0 28 28"
              fill="none"
            >
              <path
                d="M3 21.5 14 5l11 16.5M7.2 15.2h13.6M10.6 10.1h6.8M14 5v16.5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="square"
              />
              <path d="M3 23.5h22" stroke="currentColor" strokeWidth="1.7" />
            </svg>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-heading text-[15px] font-extrabold tracking-[-0.055em] text-charcoal sm:text-base">
              DECOR TENTS
            </span>
            <span className="mt-1.5 text-[9px] font-semibold tracking-[0.24em] text-stone">
              ENTERPRISES
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[12px] font-bold tracking-[0.035em] text-charcoal transition-colors hover:text-stone"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <a
          href="https://wa.me/254737518202"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-3 bg-whatsapp px-5 py-3 text-[12px] font-extrabold text-white transition-colors hover:bg-whatsapp-dark lg:inline-flex"
        >
          Start a conversation
          <span aria-hidden="true" className="text-base leading-none">↗</span>
        </a>

        <button
          type="button"
          className="ml-3 flex h-11 w-11 shrink-0 items-center justify-center border border-charcoal/20 text-charcoal lg:hidden"
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
        >
          <svg
            aria-hidden="true"
            width="23"
            height="23"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
          >
            {isOpen ? (
              <path d="m6 6 12 12M18 6 6 18" strokeLinecap="square" />
            ) : (
              <path d="M3 7h18M3 12h18M3 17h18" strokeLinecap="square" />
            )}
          </svg>
        </button>
      </div>

      {isOpen && (
        <nav
          id="mobile-navigation"
          className="flex flex-col border-t border-charcoal/10 bg-ivory px-5 pb-6 pt-3 sm:px-8 lg:hidden"
          aria-label="Mobile navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="border-b border-charcoal/10 py-4 text-sm font-semibold text-charcoal transition-colors hover:text-stone"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://wa.me/254737518202"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center justify-center gap-3 bg-whatsapp px-5 py-4 text-sm font-extrabold text-white transition-colors hover:bg-whatsapp-dark"
          >
            Start a conversation <span aria-hidden="true">↗</span>
          </a>
        </nav>
      )}
    </header>
  );
}
