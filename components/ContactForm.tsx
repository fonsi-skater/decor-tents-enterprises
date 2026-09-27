"use client";

import { useState } from "react";

export default function ContactForm() {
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
          autoComplete="name"
          maxLength={100}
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
          autoComplete="tel"
          inputMode="tel"
          maxLength={30}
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
          autoComplete="email"
          maxLength={254}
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
          maxLength={2000}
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
  );
}
