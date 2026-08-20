export default function TopBar() {
  return (
    <div className="bg-charcoal text-ivory/70">
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-10 flex items-center justify-between text-xs font-body">
        <div className="flex items-center gap-6">
          <a href="tel:+254737518202" className="hover:text-champagne transition-colors">
            +254 700 000 000
          </a>
          <a href="mailto:fonsialphonce@gmail.com" className="hidden sm:inline hover:text-champagne transition-colors">
            fonsialphonce@gmail.com
          </a>
        </div>
        <div className="flex items-center gap-4">
          <a
            href="https://facebook.com/YOURPAGE"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="hover:text-champagne transition-colors"
          >
            Facebook
          </a>
          <a
            href="https://tiktok.com/@YOURPAGE"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="TikTok"
            className="hover:text-champagne transition-colors"
          >
            TikTok
          </a>
        </div>
      </div>
    </div>
  );
}
