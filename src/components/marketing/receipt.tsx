import { Reveal } from "@/components/ui/reveal";

const items = [
  "Vérifier les prix concurrents à la main, produit par produit, quand vous y pensez",
  "Payer pour un outil conçu pour des équipes pricing et des milliers de références",
  "Se battre avec une grille tarifaire illisible et des frais cachés à l'usage",
  "Chercher un support qui répond, pas un chatbot ou un ticket sans réponse",
];

export function Receipt() {
  return (
    <section className="border-t border-b border-[var(--line)] bg-paper-2 py-20 sm:py-[100px]">
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 items-start gap-12 px-5 sm:px-8 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        <Reveal>
          <h2 className="font-display max-w-[11ch] text-[30px] sm:text-[36px] lg:text-[42px]">
            Vous découvrez toujours le changement de prix... trop tard.
          </h2>
          <p className="mt-4.5 max-w-[34ch] text-[16.5px] text-ink-2 opacity-80">
            C&apos;est le quotidien de la plupart des petites boutiques : pas
            d&apos;équipe pricing, pas de temps, et des outils pensés pour des
            catalogues cent fois plus gros que le vôtre.
          </p>
        </Reveal>
        <Reveal className="receipt">
          <div className="mb-3.5 border-b border-dashed border-[var(--line)] pb-3.5 font-mono text-[12.5px] tracking-wide text-ink-soft uppercase">
            Ce que vous faites aujourd&apos;hui
          </div>
          {items.map((item) => (
            <div
              key={item}
              className="flex gap-3.5 border-b border-dashed border-[var(--line)] py-3.5 text-[15px] last:border-b-0 last:pb-0"
            >
              <span className="mono shrink-0 font-semibold text-coral">✕</span>
              <span className="text-ink-2">{item}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
