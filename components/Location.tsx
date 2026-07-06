import Image from "next/image";
import { images } from "@/lib/images";

export default function Location() {
  return (
    <section id="contact" className="bg-card py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="section-label">Contact</span>
          <h2 className="section-title">Où Nous Trouver</h2>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-5 lg:gap-12">
          <div className="space-y-8 lg:col-span-2">
            {[
              {
                icon: "📍",
                title: "Adresse",
                content: "12 Rue de Rivoli, 75001 Paris",
              },
              {
                icon: "🕐",
                title: "Horaires",
                content: (
                  <ul className="space-y-1">
                    <li>Lundi – Vendredi : 07h00 – 22h00</li>
                    <li>Samedi : 08h00 – 23h00</li>
                    <li>Dimanche : 09h00 – 20h00</li>
                  </ul>
                ),
              },
              {
                icon: "📞",
                title: "Contact",
                content: (
                  <ul className="space-y-1">
                    <li>
                      <a href="tel:+3314286XXXX" className="transition-colors hover:text-brown">
                        +33 1 42 86 XX XX
                      </a>
                    </li>
                    <li>
                      <a href="mailto:contact@cafelumiere.fr" className="transition-colors hover:text-brown">
                        contact@cafelumiere.fr
                      </a>
                    </li>
                  </ul>
                ),
              },
            ].map((block) => (
              <div
                key={block.title}
                className="card-hover rounded-2xl border border-border/50 bg-cream p-6 shadow-card"
              >
                <div className="mb-3 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/15 text-lg">
                    {block.icon}
                  </span>
                  <h3 className="font-playfair text-lg font-semibold text-brown-dark">
                    {block.title}
                  </h3>
                </div>
                <div className="font-lato text-sm leading-relaxed text-brown-medium">
                  {block.content}
                </div>
              </div>
            ))}
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-gold/30 shadow-image lg:col-span-3 lg:min-h-[420px]">
            <Image
              src={images.parisStreet}
              alt="Rue de Rivoli, Paris"
              fill
              className="object-cover"
              sizes="60vw"
            />
            <div className="absolute inset-0 bg-brown-dark/30" />
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `
                  linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
                `,
                backgroundSize: "50px 50px",
              }}
            />

            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="flex flex-col items-center">
                <div className="relative">
                  <div className="absolute -inset-3 animate-ping rounded-full bg-gold/30" />
                  <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-brown shadow-lift ring-4 ring-white/30">
                    <svg className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                  </div>
                </div>
                <div className="mt-5 rounded-2xl border border-white/20 bg-white/95 px-6 py-4 text-center shadow-lift backdrop-blur-md">
                  <p className="font-playfair text-lg font-bold text-brown-dark">Café Lumière</p>
                  <p className="mt-1 font-lato text-sm text-brown-medium">12 Rue de Rivoli, Paris</p>
                  <p className="mt-2 font-lato text-xs font-medium text-gold">1er arrondissement</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
