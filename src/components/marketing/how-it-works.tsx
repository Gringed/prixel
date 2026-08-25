import { Reveal } from "@/components/ui/reveal";

const steps = [
  {
    num: "01",
    title: "Ajoutez vos produits",
    text: "Collez l'URL de vos fiches produits. Prixel récupère le prix affiché automatiquement.",
  },
  {
    num: "02",
    title: "Reliez vos concurrents",
    text: "Associez 1 à 3 concurrents équivalents à chaque produit. Vous gardez le contrôle du périmètre.",
  },
  {
    num: "03",
    title: "Recevez l'alerte",
    text: "Dès qu'un prix bouge, vous êtes prévenu par email — pas l'inverse. Fini les vérifications manuelles.",
  },
];

export function HowItWorks() {
  return (
    <section id="comment" className="bg-ink py-20 text-paper sm:py-26">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--line-dark)] bg-ink-2 py-[7px] pr-3.5 pl-3 text-[13px] font-semibold text-paper before:h-[7px] before:w-[7px] before:shrink-0 before:rounded-full before:bg-amber before:shadow-[0_0_0_3px_rgba(232,163,61,0.25)]">
          Comment ça marche
        </span>
        <Reveal>
          <h2 className="font-display mb-14 max-w-[16ch] text-[30px] text-paper sm:text-[36px] lg:text-[44px]">
            Trois étapes, quinze minutes, aucune formation nécessaire.
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {steps.map((step) => (
            <Reveal key={step.num} className="rounded-[4px] border border-[var(--line-dark)] bg-ink-2 px-6.5 py-7.5">
              <div className="mono mb-4.5 text-[13px] font-semibold text-amber">{step.num}</div>
              <h3 className="mb-2.5 text-[21px] font-bold text-paper">{step.title}</h3>
              <p className="m-0 text-[15px] text-paper opacity-68">{step.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
