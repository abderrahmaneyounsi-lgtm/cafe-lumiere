import Image from "next/image";
import { images } from "@/lib/images";

const captions = [
  "Latte art signature",
  "Pâtisseries du matin",
  "Torréfaction artisanale",
  "Moment de douceur",
  "Grains sélectionnés",
  "Ambiance parisienne",
];

export default function Gallery() {
  return (
    <section id="galerie" className="bg-brown-dark py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="section-label text-gold/80">Galerie</span>
          <h2 className="section-title text-cream">L&apos;Art du Café</h2>
          <p className="section-subtitle mx-auto max-w-xl text-cream/60">
            Chaque image raconte notre passion pour l&apos;excellence
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:gap-5">
          {images.gallery.map((src, i) => (
            <div
              key={src}
              className={`card-hover group relative overflow-hidden rounded-2xl ${
                i === 0 ? "col-span-2 row-span-2 aspect-square md:aspect-auto" : "aspect-square"
              }`}
            >
              <Image
                src={src}
                alt={captions[i]}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes={i === 0 ? "66vw" : "33vw"}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brown-dark/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <p className="absolute bottom-4 left-4 translate-y-2 font-lato text-sm font-medium text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {captions[i]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
