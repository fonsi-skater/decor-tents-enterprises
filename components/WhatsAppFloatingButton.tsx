export default function WhatsAppFloatingButton() {
  return (
    <>
      {/* Desktop/tablet: floating WhatsApp bubble, bottom-right */}
      <a
        href="https://wa.me/254737518202"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="hidden md:flex fixed bottom-6 right-6 z-50 items-center justify-center w-14 h-14 rounded-full bg-whatsapp hover:bg-whatsapp-dark text-white shadow-lg transition-colors"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.87.5 3.63 1.44 5.15L2 22l5.13-1.55a9.87 9.87 0 0 0 4.91 1.31h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.83 9.83 0 0 0 12.04 2zm5.8 14.1c-.24.68-1.4 1.32-1.93 1.4-.5.08-1.12.11-1.8-.12-.42-.13-.95-.31-1.63-.6-2.87-1.24-4.74-4.14-4.88-4.33-.14-.19-1.17-1.55-1.17-2.96s.73-2.1 1-2.39c.26-.28.57-.35.76-.35h.55c.18 0 .42-.07.65.5.24.58.81 2 .88 2.14.07.14.12.31.02.5-.1.19-.15.31-.29.48-.14.17-.3.37-.43.5-.14.14-.29.29-.12.57.17.28.75 1.24 1.62 2 .11.99 2.05 1.35 2.32 1.5.28.14.44.12.6-.07.17-.19.71-.83.9-1.11.19-.28.38-.24.64-.14.26.1 1.65.78 1.94.92.28.14.47.21.54.33.07.12.07.68-.17 1.36z"/>
        </svg>
      </a>

      {/* Mobile: fixed bottom contact bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 grid grid-cols-2 border-t border-whatsapp/30">
        <a
          href="https://wa.me/254737518202"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 bg-whatsapp hover:bg-whatsapp-dark text-white font-body text-sm uppercase tracking-wider py-4 transition-colors"
        >
          WhatsApp
        </a>
        <a
          href="tel:+254737518202"
          className="flex items-center justify-center gap-2 bg-charcoal text-ivory font-body text-sm uppercase tracking-wider py-4"
        >
          Call
        </a>
      </div>
    </>
  );
}
