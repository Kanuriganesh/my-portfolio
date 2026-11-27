"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      {/* Floating Transparent Navbar (Matches your exact desktop styling) */}
      <nav className="absolute top-0 left-0 w-full z-50 bg-gradient-to-b from-black/70 to-transparent pt-4 pb-12">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="font-bold text-xl sm:text-2xl tracking-[0.25em] uppercase text-white shrink-0"
          >
            GANESH<span className="text-white">/</span>
          </Link>

          {/* Center Links (Desktop: lg and up) */}
          <div className="hidden lg:flex gap-6 text-[13px] font-bold tracking-[0.1em] uppercase text-white/90">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`hover:text-gray-400 transition-colors decoration-white underline-offset-[6px] hover:underline ${
                    isActive ? "underline text-white" : ""
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Right Controls: Resume Button + Mobile/Tablet Hamburger */}
          <div className="flex items-center gap-4">
            <div className="hidden md:block">
              <a
                href="/GaneshKanuri.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[12px] font-bold tracking-[0.1em] uppercase border border-white/40 px-6 py-2 hover:border-white transition-colors text-white"
              >
                View Resume
              </a>
            </div>

            {/* SpaceX 3-Line Hamburger Icon (Mobile & Tablet) */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="lg:hidden relative z-50 w-10 h-10 flex flex-col items-end justify-center gap-[5px] focus:outline-none"
            >
              <span
                className={`block h-[1.5px] w-6 bg-white transition-all duration-300 ${
                  menuOpen ? "translate-y-[6.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-[1.5px] w-6 bg-white transition-all duration-300 ${
                  menuOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`block h-[1.5px] w-6 bg-white transition-all duration-300 ${
                  menuOpen ? "-translate-y-[6.5px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Backdrop Overlay */}
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Mobile & Tablet Slide-Over Drawer */}
      <aside
        aria-label="Mobile Navigation"
        className={`fixed top-0 right-0 z-40 h-full w-72 sm:w-80 bg-black border-l border-white/15 pt-24 px-8 pb-10 flex flex-col justify-between transition-transform duration-300 ease-out lg:hidden ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <nav className="flex flex-col">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className={`py-4 border-b border-white/10 text-right text-xs font-bold tracking-[0.2em] uppercase transition-colors ${
                  isActive ? "text-white" : "text-white/75 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <a
          href="/GaneshKanuri.pdf"
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMenuOpen(false)}
          className="w-full inline-flex items-center justify-center border border-white/40 py-3.5 text-xs font-bold tracking-[0.14em] uppercase text-white hover:border-white hover:bg-white hover:text-black transition-all duration-300"
        >
          View Resume
        </a>
      </aside>
    </>
  );
}