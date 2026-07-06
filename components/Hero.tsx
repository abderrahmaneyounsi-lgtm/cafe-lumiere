import Image from "next/image";
import { images } from "@/lib/images";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      <Image
        src={images.hero}
        alt="Café Lumière — ambiance chaleureuse"
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-brown-dark/90 via-brown-dark/70 to-brown-dark/40" />
      <div className="absolute inset-0 bg-gold-shimmer" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-4 pt-24 sm:px-6 lg:px-8">
        <div className="grid w-full items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="text-center lg:text-left">
            <div className="animate-fade-in mb-6 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-white/10 px-5 py-2.5 backdrop-blur-md">
              <span className="text-gold">⭐</span>
              <span className="font-lato text-sm font-medium text-white/90">
                Noté 4.9/5 sur Google
              </span>
            </div>

            <h1 className="animate-fade-in animate-delay-100 font-playfair text-[42px] font-bold leading-[1.1] text-white sm:text-[56px] lg:text-[68px]">
              Le Goût de Paris
              <br />
              <span className="bg-gradient-to-r from-gold to-amber-200 bg-clip-text text-transparent">
                Dans Chaque Tasse
              </span>
            </h1>

            <p className="animate-fade-in animate-delay-200 mt-6 max-w-xl font-lato text-base leading-relaxed text-white/80 sm:text-lg lg:mx-0 lg:max-w-lg">
              Depuis 1998, Café Lumière vous accueille au cœur de Paris pour une
              expérience café unique. Grains sélectionnés, pâtisseries maison,
              ambiance chaleureuse.
            </p>

            <div className="animate-fade-in animate-delay-300 mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <a href="#reservation" className="btn-primary px-8 py-4 text-base">
                Réserver une table
              </a>
              <a href="#menu" className="btn-secondary px-8 py-4 text-base">
                Voir notre menu
              </a>
            </div>
          </div>

          <div className="animate-scale-in animate-delay-400 relative hidden lg:block">
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-gold/20 blur-2xl" />
              <div className="relative overflow-hidden rounded-3xl border border-white/20 shadow-image">
                <Image
                  src={images.heroAccent}
                  alt="Latte art artisanal"
                  width={600}
                  height={700}
                  className="h-[520px] w-full object-cover"
                  priority
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-brown-dark/90 to-transparent p-6">
                  <p className="font-playfair text-lg font-semibold text-white">
                    Torréfaction artisanale
                  </p>
                  <p className="mt-1 font-lato text-sm text-white/70">
                    Chaque tasse, une œuvre d&apos;art
                  </p>
                </div>
              </div>

              <div className="animate-float absolute -bottom-6 -left-8 rounded-2xl border border-white/20 bg-white/95 p-4 shadow-lift backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/20 text-xl">
                    ☕
                  </div>
                  <div>
                    <p className="font-playfair text-sm font-bold text-brown-dark">
                      Depuis 1998
                    </p>
                    <p className="font-lato text-xs text-brown-medium">
                      Tradition parisienne
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-white/40 p-1">
          <div className="h-2 w-1 rounded-full bg-white/60" />
        </div>
      </div>
    </section>
  );
}
