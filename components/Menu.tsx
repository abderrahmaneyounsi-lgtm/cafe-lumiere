"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { images } from "@/lib/images";

type MenuItem = {
  name: string;
  price: string;
  description: string;
  image: string;
  tag?: string;
};

const boissons: MenuItem[] = [
  {
    name: "Espresso",
    price: "2,50€",
    description: "Intense et corsé, torréfaction maison",
    image: images.menu.espresso,
    tag: "Classique",
  },
  {
    name: "Cappuccino",
    price: "4,00€",
    description: "Mousse veloutée, lait d'origine française",
    image: images.menu.cappuccino,
    tag: "Favori",
  },
  {
    name: "Café Latte",
    price: "4,50€",
    description: "Doux et crémeux, latte art signature",
    image: images.menu.latte,
  },
  {
    name: "Chocolat Chaud Maison",
    price: "5,00€",
    description: "Chocolat Valrhona, chantilly légère",
    image: images.menu.chocolat,
    tag: "Maison",
  },
  {
    name: "Thé Darjeeling",
    price: "3,50€",
    description: "First flush, notes florales délicates",
    image: images.menu.the,
  },
];

const patisseries: MenuItem[] = [
  {
    name: "Croissant Beurre",
    price: "2,00€",
    description: "Feuilleté croustillant, beurre AOP",
    image: images.menu.croissant,
    tag: "Best-seller",
  },
  {
    name: "Pain au Chocolat",
    price: "2,50€",
    description: "Chocolat noir 70%, pâte levée 48h",
    image: images.menu.painChocolat,
  },
  {
    name: "Tarte Citron Meringuée",
    price: "6,50€",
    description: "Citrons de Menton, meringue italienne",
    image: images.menu.tarteCitron,
    tag: "Signature",
  },
  {
    name: "Éclair au Café",
    price: "5,00€",
    description: "Crème pâtissière au café arabica",
    image: images.menu.eclair,
  },
  {
    name: "Fondant Chocolat",
    price: "7,00€",
    description: "Cœur coulant, glace vanille bourbon",
    image: images.menu.fondant,
    tag: "Gourmand",
  },
];

function MenuCard({
  item,
  index,
  visible,
}: {
  item: MenuItem;
  index: number;
  visible: boolean;
}) {
  return (
    <article
      className={`card-hover group overflow-hidden rounded-2xl border border-border/50 bg-card shadow-card transition-all duration-700 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className="relative h-48 overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="image-overlay opacity-60" />
        {item.tag && (
          <span className="absolute left-4 top-4 rounded-full bg-gold/90 px-3 py-1 font-lato text-[10px] font-bold uppercase tracking-wider text-brown-dark">
            {item.tag}
          </span>
        )}
        <span className="absolute bottom-4 right-4 rounded-full bg-white/95 px-4 py-1.5 font-playfair text-lg font-bold text-brown shadow-card">
          {item.price}
        </span>
      </div>
      <div className="p-5">
        <h3 className="font-playfair text-xl font-semibold text-brown-dark">
          {item.name}
        </h3>
        <p className="mt-2 font-lato text-sm leading-relaxed text-brown-medium">
          {item.description}
        </p>
      </div>
    </article>
  );
}

export default function Menu() {
  const [activeTab, setActiveTab] = useState<"boissons" | "patisseries">("boissons");
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const items = activeTab === "boissons" ? boissons : patisseries;

  return (
    <section id="menu" className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <div className="absolute left-0 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-brown/5 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="section-label">Carte</span>
          <h2 className="section-title">Notre Menu</h2>
          <p className="section-subtitle mx-auto max-w-xl">
            Des saveurs authentiques pour tous les moments
          </p>
        </div>

        <div className="mx-auto mt-10 flex w-fit rounded-full border border-border bg-card p-1.5 shadow-card">
          {(["boissons", "patisseries"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`rounded-full px-8 py-3 font-lato text-sm font-semibold capitalize transition-all duration-300 ${
                activeTab === tab
                  ? "bg-brown text-white shadow-card"
                  : "text-brown-medium hover:text-brown"
              }`}
            >
              {tab === "boissons" ? "☕ Boissons" : "🥐 Pâtisseries"}
            </button>
          ))}
        </div>

        <div ref={ref} className="mt-14">
          <div className="mb-10 hidden items-center justify-center gap-4 md:flex">
            <div className="h-px w-24 bg-gradient-to-r from-transparent to-gold" />
            <p className="font-playfair text-sm italic text-brown-medium">
              {activeTab === "boissons"
                ? "Nos boissons chaudes & infusions"
                : "Nos créations pâtissières du jour"}
            </p>
            <div className="h-px w-24 bg-gradient-to-l from-transparent to-gold" />
          </div>

          <div
            key={activeTab}
            className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-8"
          >
            {items.map((item, index) => (
              <MenuCard key={item.name} item={item} index={index} visible={visible} />
            ))}
          </div>

          <div className="mt-12 hidden rounded-2xl border border-gold/30 bg-card p-8 shadow-card lg:block">
            <div className="grid grid-cols-2 gap-16">
              <div>
                <h3 className="mb-6 flex items-center gap-3 font-playfair text-2xl font-semibold text-brown-dark">
                  <span className="text-gold">✦</span> Boissons
                </h3>
                <ul className="space-y-4">
                  {boissons.map((item) => (
                    <li key={item.name} className="flex items-baseline">
                      <span className="font-lato text-brown-dark">{item.name}</span>
                      <span className="menu-dots" />
                      <span className="font-playfair font-bold text-gold">{item.price}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-6 flex items-center gap-3 font-playfair text-2xl font-semibold text-brown-dark">
                  <span className="text-gold">✦</span> Pâtisseries
                </h3>
                <ul className="space-y-4">
                  {patisseries.map((item) => (
                    <li key={item.name} className="flex items-baseline">
                      <span className="font-lato text-brown-dark">{item.name}</span>
                      <span className="menu-dots" />
                      <span className="font-playfair font-bold text-gold">{item.price}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
