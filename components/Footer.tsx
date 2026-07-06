const footerLinks = [
  { href: "#menu", label: "Menu" },
  { href: "#reservation", label: "Réservation" },
  { href: "#histoire", label: "Notre histoire" },
  { href: "#contact", label: "Contact" },
];

function InstagramIcon() {
  return (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function TripAdvisorIcon() {
  return (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12.006 4.295c-2.67 0-5.338.784-7.645 2.353H0l1.963 2.135a5.997 5.997 0 0 0 4.04 10.43 5.976 5.976 0 0 0 2.507-.555 5.997 5.997 0 0 0 7.456 0 5.976 5.976 0 0 0 2.507.555 5.997 5.997 0 0 0 4.04-10.43L24 6.648h-4.361a13.36 13.36 0 0 0-7.633-2.353zM6.003 16.14a3.997 3.997 0 1 1 0-7.994 3.997 3.997 0 0 1 0 7.994zm12 0a3.997 3.997 0 1 1 0-7.994 3.997 3.997 0 0 1 0 7.994zM6.003 10.812a2.33 2.33 0 1 0 0 4.66 2.33 2.33 0 0 0 0-4.66zm12 0a2.33 2.33 0 1 0 0 4.66 2.33 2.33 0 0 0 0-4.66z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-border bg-brown-dark py-12 text-cream">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:items-start md:justify-between md:text-left">
          <div>
            <p className="font-playfair text-2xl font-bold">
              Café <span className="text-gold">✦</span> Lumière
            </p>
            <p className="mt-2 font-lato text-sm text-cream/70">
              Le goût de Paris depuis 1998
            </p>
          </div>

          <nav>
            <ul className="flex flex-wrap justify-center gap-6 md:justify-start">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-lato text-sm text-cream/80 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex gap-4">
            <a
              href="#"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition-all hover:border-gold hover:text-gold"
            >
              <InstagramIcon />
            </a>
            <a
              href="#"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition-all hover:border-gold hover:text-gold"
            >
              <FacebookIcon />
            </a>
            <a
              href="#"
              aria-label="TripAdvisor"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream/80 transition-all hover:border-gold hover:text-gold"
            >
              <TripAdvisorIcon />
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-cream/10 pt-8 text-center">
          <p className="font-lato text-xs text-cream/50">
            © 2025 Café Lumière. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
