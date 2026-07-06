"use client";

import Image from "next/image";
import { images } from "@/lib/images";

const features = [
  {
    image: images.coffeeBeans,
    icon: "☕",
    title: "Café d'Exception",
    description:
      "Grains arabica sélectionnés dans les meilleures exploitations mondiales, torréfiés artisanalement.",
  },
  {
    image: images.pastries,
    icon: "🥐",
    title: "Pâtisseries Maison",
    description:
      "Croissants, tartes et gâteaux préparés chaque matin par notre chef pâtissier.",
  },
  {
    image: images.jazzAmbiance,
    icon: "🎵",
    title: "Ambiance Unique",
    description:
      "Jazz live chaque vendredi soir, décoration vintage et lumière tamisée pour un moment inoubliable.",
  },
];

export default function Ambiance() {
  return (
    <section id="histoire" className="relative overflow-hidden bg-card py-24 sm:py-32">
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-gold/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="relative order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="card-hover overflow-hidden rounded-2xl shadow-image">
                  <Image
                    src={images.cafeInterior}
                    alt="Intérieur du café"
                    width={400}
                    height={500}
                    className="h-56 w-full object-cover sm:h-72"
                  />
                </div>
                <div className="card-hover overflow-hidden rounded-2xl shadow-image">
                  <Image
                    src={images.parisCafe}
                    alt="Terrasse parisienne"
                    width={400}
                    height={300}
                    className="h-40 w-full object-cover sm:h-48"
                  />
                </div>
              </div>
              <div className="pt-8">
                <div className="card-hover overflow-hidden rounded-2xl shadow-image">
                  <Image
                    src={images.pastries}
                    alt="Pâtisseries fraîches"
                    width={400}
                    height={600}
                    className="h-72 w-full object-cover sm:h-96"
                  />
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 hidden rounded-2xl border border-gold/30 bg-cream px-6 py-4 shadow-lift sm:block">
              <p className="font-playfair text-3xl font-bold text-brown">27</p>
              <p className="font-lato text-xs uppercase tracking-wider text-brown-medium">
                Ans d&apos;excellence
              </p>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <span className="section-label">Notre histoire</span>
            <h2 className="section-title">Une Parenthèse Parisienne</h2>
            <p className="section-subtitle">
              Un lieu où le temps s&apos;arrête et où chaque détail raconte une
              histoire parisienne authentique.
            </p>

            <div className="mt-10 space-y-6">
              {features.map((feature) => (
                <article
                  key={feature.title}
                  className="card-hover group flex gap-5 rounded-2xl border border-border/60 bg-cream p-5 shadow-card"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl">
                    <Image
                      src={feature.image}
                      alt={feature.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="80px"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-brown-dark/30 text-2xl backdrop-blur-[2px]">
                      {feature.icon}
                    </div>
                  </div>
                  <div>
                    <h3 className="font-playfair text-lg font-semibold text-brown-dark">
                      {feature.title}
                    </h3>
                    <p className="mt-1.5 font-lato text-sm leading-relaxed text-brown-medium">
                      {feature.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
