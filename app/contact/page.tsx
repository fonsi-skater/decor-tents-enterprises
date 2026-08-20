"use client";

import { useState } from "react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: wire to Web3Forms (or similar) submission endpoint
    alert("Form submission isn't connected yet — this will send to email once set up.");
  }

  return (
    <main className="bg-ivory text-charcoal">
      <section className="bg-charcoal text-ivory">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-4">
            Get In Touch
          </p>
          <h1 className="font-heading text-4xl md:text-5xl leading-tight max-w-3xl">
            Let&apos;s Talk About Your Event
          </h1>
          <p className="font-body text-ivory/70 max-w-2xl mt-4 leading-relaxed">
            Reach out directly, or send us a quick message and we&apos;ll get back to you.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
        {/* Contact info */}
        <div className="space-y-8">
          <div>
            <p className="font-body text-xs uppercase tracking-wider text-champagne mb-2">Phone</p>
            <a href="tel:+254737518202" className="font-heading text-xl hover:text-champagne transition-colors">
              +254 700 000 000
            </a>
          </div>
          <div>
            <p className="font-body text-xs uppercase tracking-wider text-champagne mb-2">WhatsApp</p>
            <a
              href="https://wa.me/254737518202"
              target="_blank"
              rel="noopener noreferrer"
              className="font-heading text-xl hover:text-champagne transition-colors"
            >
              +254 700 000 000
            </a>
          </div>
          <div>
            <p className="font-body text-xs uppercase tracking-wider text-champagne mb-2">Email</p>
            <a href="mailto:fonsialphonce@gmail.com" className="font-heading text-xl hover:text-champagne transition-colors">
              fonsialphonce@gmail.com
            </a>
          </div>
          <div>
            <p className="font-body text-xs uppercase tracking-wider text-champagne mb-2">Facebook</p>
            <a
              href="https://facebook.com/YOURPAGE"
              target="_blank"
              rel="noopener noreferrer"
              className="font-heading text-xl hover:text-champagne transition-colors"
            >
              Decor Tents Enterprises
            </a>
          </div>
          <div>
            <p className="font-body text-xs uppercase tracking-wider text-champagne mb-2">TikTok</p>
            <a
              href="https://tiktok.com/@YOURPAGE"
              target="_blank"
              rel="noopener noreferrer"
              className="font-heading text-xl hover:text-champagne transition-colors"
            >
              @decortents
            </a>
          </div>
          <div>
            <p className="font-body text-xs uppercase tracking-wider text-champagne mb-2">Location</p>
            <p className="font-heading text-xl">Nairobi, Kenya</p>
          </div>
        </div>

        {/* Contact form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="font-body text-xs uppercase tracking-wider text-stone block mb-2">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              className="w-full border border-charcoal/20 focus:border-champagne outline-none px-4 py-3 font-body text-sm bg-transparent transition-colors"
            />
          </div>
          <div>
            <label htmlFor="phone" className="font-body text-xs uppercase tracking-wider text-stone block mb-2">
              Phone
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              className="w-full border border-charcoal/20 focus:border-champagne outline-none px-4 py-3 font-body text-sm bg-transparent transition-colors"
            />
          </div>
          <div>
            <label htmlFor="email" className="font-body text-xs uppercase tracking-wider text-stone block mb-2">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              className="w-full border border-charcoal/20 focus:border-champagne outline-none px-4 py-3 font-body text-sm bg-transparent transition-colors"
            />
          </div>
          <div>
            <label htmlFor="message" className="font-body text-xs uppercase tracking-wider text-stone block mb-2">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              value={form.message}
              onChange={handleChange}
              className="w-full border border-charcoal/20 focus:border-champagne outline-none px-4 py-3 font-body text-sm bg-transparent transition-colors resize-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center bg-champagne hover:bg-champagne-dark text-charcoal font-body text-sm uppercase tracking-wider px-8 py-4 transition-colors"
          >
            Send Message
          </button>
        </form>
      </section>
    </main>
  );
}
