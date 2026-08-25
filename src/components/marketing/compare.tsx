import { Reveal } from "@/components/ui/reveal";

const rows = [
  {
    label: "Conçu pour",
    prixel: "Catalogues de moins de 200 produits",
    other: "Catalogues de plusieurs milliers de références",
  },
  {
    label: "Configuration",
    prixel: "Moins de 15 minutes, seul",
    other: "Souvent complexe, pensée pour une équipe dédiée",
  },
  {
    label: "Fiabilité",
    prixel: "Taux affiché, alerte en cas d'échec",
    other: "Rarement mesurée ou communiquée",
  },
  {
    label: "Support",
    prixel: "Un humain, réponse sous 48h max",
    other: "Ticket générique ou chatbot",
  },
  {
    label: "Prix d'entrée",
    prixel: "Dès 29 €/mois, tout compris",
    other: "Souvent 90€+/mois, frais additionnels fréquents",
  },
];

export function Compare() {
  return (
    <section className="border-t border-b border-[var(--line)] bg-paper-2 py-20 sm:py-[100px]">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <Reveal>
          <h2 className="font-display mb-11 max-w-[18ch] text-[28px] sm:text-[32px] lg:text-[38px]">
            Fait pour votre échelle, pas pour celle d&apos;un autre.
          </h2>
        </Reveal>
        <Reveal>
          <div className="overflow-x-auto shadow-[var(--shadow)]">
            <table className="w-full min-w-[560px] border-collapse bg-paper">
              <thead>
                <tr>
                  <th className="border-b-[1.5px] border-ink px-5.5 py-4 text-left font-mono text-[12px] font-semibold tracking-wide text-ink-soft uppercase">
                    &nbsp;
                  </th>
                  <th className="border-b-[1.5px] border-ink px-5.5 py-4 text-left font-mono text-[12px] font-semibold tracking-wide text-ink-soft uppercase">
                    Prixel
                  </th>
                  <th className="border-b-[1.5px] border-ink px-5.5 py-4 text-left font-mono text-[12px] font-semibold tracking-wide text-ink-soft uppercase">
                    Outils généralistes
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label}>
                    <td className="border-b border-[var(--line)] px-5.5 py-4 text-[14.5px] font-medium text-ink-2">
                      {row.label}
                    </td>
                    <td className="relative border-b border-[var(--line)] px-5.5 py-4 text-[14.5px] font-semibold before:absolute before:top-0 before:bottom-0 before:left-0 before:w-[3px] before:bg-amber">
                      {row.prixel}
                    </td>
                    <td className="border-b border-[var(--line)] px-5.5 py-4 text-[14.5px]">
                      {row.other}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
