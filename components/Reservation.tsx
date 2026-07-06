"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import { images } from "@/lib/images";

const hours = Array.from({ length: 15 }, (_, i) => {
  const hour = i + 8;
  return `${hour.toString().padStart(2, "0")}:00`;
});

const guests = Array.from({ length: 10 }, (_, i) => i + 1);

export default function Reservation() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="reservation" className="relative overflow-hidden bg-card py-24 sm:py-32">
      <div className="absolute inset-0 bg-gold-shimmer opacity-50" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="section-label">Réservation</span>
          <h2 className="section-title">Réservez Votre Table</h2>
          <p className="section-subtitle">En ligne, c&apos;est simple et rapide</p>
        </div>

        <div className="mt-14 grid items-stretch gap-8 lg:grid-cols-5 lg:gap-12">
          <div className="relative hidden overflow-hidden rounded-3xl shadow-image lg:col-span-2 lg:block">
            <Image
              src={images.reservation}
              alt="Table réservée au Café Lumière"
              fill
              className="object-cover"
              sizes="40vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brown-dark/80 via-brown-dark/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <p className="font-playfair text-2xl font-semibold text-white">
                Votre table vous attend
              </p>
              <p className="mt-2 font-lato text-sm text-white/70">
                Confirmation immédiate par email
              </p>
              <div className="mt-6 flex gap-6">
                <div>
                  <p className="font-playfair text-xl font-bold text-gold">50+</p>
                  <p className="font-lato text-xs text-white/60">Places</p>
                </div>
                <div>
                  <p className="font-playfair text-xl font-bold text-gold">7j/7</p>
                  <p className="font-lato text-xs text-white/60">Ouvert</p>
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-border/60 bg-cream/80 p-6 shadow-lift backdrop-blur-sm sm:p-10 lg:col-span-3"
          >
            {submitted ? (
              <div className="flex min-h-[400px] flex-col items-center justify-center py-12 text-center">
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-gold to-amber-400 text-3xl text-white shadow-glow">
                  ✓
                </div>
                <h3 className="font-playfair text-3xl font-semibold text-brown-dark">
                  Réservation confirmée !
                </h3>
                <p className="mt-4 max-w-sm font-lato text-brown-medium">
                  Merci pour votre confiance. Nous vous enverrons une confirmation
                  par email sous peu.
                </p>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="name" className="mb-2 block font-lato text-sm font-semibold text-brown-dark">
                    Prénom & Nom
                  </label>
                  <input type="text" id="name" name="name" required className="form-input" placeholder="Jean Dupont" />
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block font-lato text-sm font-semibold text-brown-dark">Email</label>
                  <input type="email" id="email" name="email" required className="form-input" placeholder="jean@exemple.fr" />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-2 block font-lato text-sm font-semibold text-brown-dark">Téléphone</label>
                  <input type="tel" id="phone" name="phone" required className="form-input" placeholder="+33 6 12 34 56 78" />
                </div>
                <div>
                  <label htmlFor="date" className="mb-2 block font-lato text-sm font-semibold text-brown-dark">Date</label>
                  <input type="date" id="date" name="date" required className="form-input" />
                </div>
                <div>
                  <label htmlFor="time" className="mb-2 block font-lato text-sm font-semibold text-brown-dark">Heure</label>
                  <select id="time" name="time" required className="form-input">
                    <option value="">Sélectionner</option>
                    {hours.map((hour) => (
                      <option key={hour} value={hour}>{hour}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="guests" className="mb-2 block font-lato text-sm font-semibold text-brown-dark">Nombre de personnes</label>
                  <select id="guests" name="guests" required className="form-input">
                    <option value="">Sélectionner</option>
                    {guests.map((n) => (
                      <option key={n} value={n}>{n} {n === 1 ? "personne" : "personnes"}</option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="mb-2 block font-lato text-sm font-semibold text-brown-dark">Message optionnel</label>
                  <textarea id="message" name="message" rows={3} className="form-input resize-none" placeholder="Allergies, occasion spéciale..." />
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="w-full rounded-full bg-gradient-to-r from-brown via-brown to-brown-dark px-8 py-4 font-lato text-base font-semibold text-white shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lift focus:outline-none focus:ring-4 focus:ring-gold/30"
                  >
                    Confirmer la réservation
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
