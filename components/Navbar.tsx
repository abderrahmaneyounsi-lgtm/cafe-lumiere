"use client";

import { useEffect, useState } from "react";

const navLinks = [
  { href: "#menu", label: "Menu" },
  { href: "#histoire", label: "Notre histoire" },
  { href: "#galerie", label: "Galerie" },
  { href: "#reservation", label: "Réservation" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 shadow-navbar backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        <a
          href="#"
          className={`font-playfair text-xl font-bold transition-colors duration-300 sm:text-2xl ${
            scrolled ? "text-brown-dark" : "text-white"
          }`}
        >
          Café <span className="text-gold">✦</span> Lumière
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`font-lato text-sm font-medium transition-colors duration-200 ${
                  scrolled
                    ? "text-brown-medium hover:text-brown"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#reservation"
          className={`hidden rounded-full px-6 py-2.5 font-lato text-sm font-semibold transition-all duration-300 lg:inline-flex ${
            scrolled
              ? "bg-brown text-white hover:bg-brown-dark"
              : "bg-white/15 text-white backdrop-blur-md hover:bg-white hover:text-brown-dark"
          }`}
        >
          Réserver une table
        </a>

        <button
          type="button"
          className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-colors lg:hidden ${
            scrolled
              ? "border-border text-brown-dark"
              : "border-white/30 text-white"
          }`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
          aria-expanded={menuOpen}
        >
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-border bg-white/98 px-4 py-6 backdrop-blur-xl lg:hidden">
          <ul className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="font-lato text-base font-medium text-brown-medium"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#reservation"
                className="btn-primary w-full"
                onClick={() => setMenuOpen(false)}
              >
                Réserver une table
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
