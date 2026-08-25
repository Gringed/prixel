"use client";

import { useEffect, useState } from "react";

export function Hero() {
  const [changed, setChanged] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setChanged(true), 700);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="overflow-hidden py-16 sm:py-24">
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-center gap-14 px-5 sm:px-8 md:grid-cols-[1.05fr_0.85fr]">
        <div>
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-paper-2 py-[7px] pr-3.5 pl-3 text-[13px] font-semibold before:h-[7px] before:w-[7px] before:shrink-0 before:rounded-full before:bg-amber before:shadow-[0_0_0_3px_rgba(232,163,61,0.25)]">
            Pensé pour les catalogues de moins de 200 produits
          </span>
          <h1 className="font-display text-[40px] leading-none sm:text-[54px] lg:text-[66px]">
            La veille prix,
            <br />à la <em className="text-amber-dark not-italic">bonne échelle</em>.
          </h1>
          <p className="mt-6 max-w-[46ch] text-[18.5px] text-ink-2 opacity-85">
            Prixel surveille vos concurrents pendant que vous gérez votre boutique.
            Configuration en 15 minutes, alertes fiables, un vrai humain qui répond
            quand un prix ne remonte pas.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a
              href="#beta"
              className="inline-flex items-center gap-2 rounded-[4px] bg-amber px-6.5 py-3.5 text-[15.5px] font-semibold text-ink transition-transform hover:-translate-y-px hover:shadow-[0_10px_20px_-8px_rgba(232,163,61,0.55)]"
            >
              Rejoindre la bêta gratuite
            </a>
            <a
              href="#comment"
              className="inline-flex items-center gap-1.5 border-b-[1.5px] border-ink pb-0.5 text-[14.5px] font-semibold"
            >
              Voir comment ça marche ↓
            </a>
          </div>
        </div>

        <div className="relative h-[280px] md:mt-2.5 md:h-[380px]">
          <div className="tag tag-static absolute top-[190px] left-[74px] z-[1] rotate-[4deg] opacity-90">
            <div className="mb-2.5 text-[11.5px] font-semibold tracking-wide text-ink-soft uppercase">
              Le vôtre
            </div>
            <div className="flex items-baseline gap-2.5">
              <span className="tag-price-new mono">42,00 €</span>
            </div>
          </div>
          <div className={`tag absolute top-1.5 left-4.5 z-[2] -rotate-[6deg] ${changed ? "is-changed" : ""}`}>
            <div className="mb-2.5 text-[11.5px] font-semibold tracking-wide text-ink-soft uppercase">
              Concurrent — Boutique Nord
            </div>
            <div className="flex items-baseline gap-2.5">
              <span className="tag-price-old mono">39,90 €</span>
              <span className="tag-price-new mono">34,50 €</span>
            </div>
            <div className="tag-flash">▼ Changé il y a 2 min</div>
          </div>
        </div>
      </div>
    </section>
  );
}
