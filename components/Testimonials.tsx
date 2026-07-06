import Image from "next/image";
import { images } from "@/lib/images";

const testimonials = [
  {
    quote:
      "Le meilleur café de Paris sans hésitation. L'ambiance est magique et les pâtisseries sont divines !",
    author: "Marie L.",
    role: "Cliente fidèle",
    avatar: images.avatars[0],
  },
  {
    quote:
      "Un endroit hors du temps. Le cappuccino est parfait et le personnel est aux petits soins.",
    author: "Thomas B.",
    role: "Blogueur cuisine",
    avatar: images.avatars[1],
  },
  {
    quote:
      "Je viens chaque semaine depuis 3 ans. Café Lumière est devenu mon bureau parisien préféré !",
    author: "Sophie M.",
    role: "Architecte",
    avatar: images.avatars[2],
  },
];

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-cream py-24 sm:py-32">
      <div className="absolute -left-32 top-20 h-64 w-64 rounded-full bg-gold/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="section-label">Témoignages</span>
          <h2 className="section-title">Ils Nous Font Confiance</h2>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <article
              key={t.author}
              className={`card-hover relative flex flex-col rounded-3xl border border-border/50 bg-card p-8 shadow-card ${
                i === 1 ? "md:-translate-y-4" : ""
              }`}
            >
              <div className="mb-1 text-lg tracking-wider text-gold">★★★★★</div>
              <blockquote className="flex-1 font-lato text-[15px] italic leading-relaxed text-brown-medium">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <footer className="mt-8 flex items-center gap-4 border-t border-border/60 pt-6">
                <div className="relative h-12 w-12 overflow-hidden rounded-full ring-2 ring-gold/30">
                  <Image src={t.avatar} alt={t.author} fill className="object-cover" sizes="48px" />
                </div>
                <cite className="not-italic">
                  <span className="block font-lato font-bold text-brown-dark">{t.author}</span>
                  <span className="font-lato text-xs text-brown-medium">{t.role}</span>
                </cite>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
