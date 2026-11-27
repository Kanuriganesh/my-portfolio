import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-black text-white border-t border-white/10 px-4 sm:px-6 lg:px-10 pt-14 sm:pt-16 pb-10">
      <div className="max-w-[1400px] mx-auto flex flex-col items-center">
        {/* Top Vertical Divider Line */}
        <div className="w-px h-16 sm:h-24 bg-white/70 mb-8 sm:mb-10" />

        {/* Centered Contact CTA Box */}
        <Link
          href="/contact"
          className="inline-flex items-center justify-center border border-white/30 px-7 sm:px-9 py-3.5 sm:py-4 text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase text-white hover:border-white hover:bg-white hover:text-black transition-all duration-300 mb-14 sm:mb-20"
        >
          CONTACT US
        </Link>

        {/* Bottom Bar: LinkedIn Circle (Left), Nav Links (Center), Copyright (Right) */}
        <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-4 pt-2">
          {/* LinkedIn Icon Button */}
          <a
            href="https://www.linkedin.com/in/kanuri-ganesh-833766246"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="w-11 h-11 rounded-full bg-white/[0.07] border border-white/15 flex items-center justify-center text-white hover:bg-white hover:text-black hover:border-white transition-all duration-300 shrink-0"
          >
            <svg
              className="w-4 h-4 fill-current"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
            </svg>
          </a>

          {/* Center Navigation Links */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-8 gap-y-3 text-[11px] font-bold tracking-[0.16em] uppercase text-white/90"
          >
            <Link href="/services" className="hover:text-gray-400 transition-colors">
              SERVICES
            </Link>
            <Link href="/work" className="hover:text-gray-400 transition-colors">
              WORK
            </Link>
            <Link href="/about" className="hover:text-gray-400 transition-colors">
              ABOUT
            </Link>
            <Link href="/contact" className="hover:text-gray-400 transition-colors">
              CONTACT
            </Link>
          </nav>

          {/* Right Copyright */}
          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-white/80 text-center lg:text-right shrink-0">
            © 2026 KANURI GANESH
          </p>
        </div>
      </div>
    </footer>
  );
}