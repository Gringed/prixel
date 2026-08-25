import { Reveal } from "@/components/ui/reveal";

export function Stat() {
  return (
    <section className="py-20 text-center sm:py-26">
      <Reveal className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="font-display text-[90px] leading-[0.85] text-amber-dark sm:text-[140px] lg:text-[168px]">
          98%
        </div>
        <p className="mx-auto mt-4.5 max-w-[40ch] text-[17.5px] text-ink-2 opacity-85">
          de prix correctement récupérés, mesuré et affiché — pas une promesse
          en l&apos;air.
        </p>
        <p className="mx-auto mt-5.5 max-w-[52ch] border-t border-[var(--line)] pt-5.5 text-[14.5px] text-ink-soft">
          La plainte n°1 chez les outils de veille prix historiques : des prix
          mal remontés, des liens cassés en silence. Chez Prixel, un échec de
          récupération vous est signalé — jamais caché.
        </p>
      </Reveal>
    </section>
  );
}
