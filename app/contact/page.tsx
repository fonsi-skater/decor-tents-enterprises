import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Decor Tents Enterprises via phone, WhatsApp, email or social media to start planning your event.",
};

export default function ContactPage() {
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
        <div className="space-y-8">
          <div>
            <p className="font-body text-xs uppercase tracking-wider text-champagne mb-2">Phone</p>
            <a href="tel:+254737518202" className="font-heading text-xl hover:text-champagne transition-colors">
              +254 737 518 202
            </a>
          </div>
          <div>
            <p className="font-body text-xs uppercase tracking-wider text-champagne mb-2">WhatsApp</p>
            <a
              href="https://wa.me/254737518202"
              target="_blank"
              rel="noopener noreferrer"
              className="font-heading text-xl text-whatsapp hover:text-whatsapp-dark transition-colors"
            >
              +254 737 518 202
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

        <ContactForm />
      </section>
    </main>
  );
}
