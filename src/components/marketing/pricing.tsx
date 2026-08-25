import { Reveal } from "@/components/ui/reveal";

const plans = [
  {
    name: "Découverte",
    price: "0 €",
    sub: "Pour tester, sans engagement",
    features: ["10 produits suivis", "Vérification 1x/jour", "Support email, best-effort"],
    cta: "Commencer gratuitement",
    featured: false,
  },
  {
    name: "Essentiel",
    price: "29 €",
    sub: "Pour bien démarrer",
    features: ["50 produits suivis", "Vérification 1x/jour", "Support email, < 48h"],
    cta: "Rejoindre la bêta",
    featured: false,
  },
  {
    name: "Croissance",
    price: "59 €",
    sub: "Pour une boutique active",
    features: ["150 produits suivis", "Vérification 2x/jour", "Chat + email, < 24h"],
    cta: "Rejoindre la bêta",
    featured: true,
  },
  {
    name: "Pro",
    price: "99 €",
    sub: "Pour un catalogue complet",
    features: ["300 produits suivis", "Vérification 3x/jour", "Chat prioritaire, < 24h"],
    cta: "Rejoindre la bêta",
    featured: false,
  },
];

export function Pricing() {
  return (
    <section id="tarifs" className="py-20 sm:py-26">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <Reveal>
          <h2 className="font-display mb-3 text-center text-[30px] sm:text-[36px] lg:text-[44px]">
            Un prix qui correspond à votre boutique.
          </h2>
        </Reveal>
        <Reveal>
          <p className="mx-auto mb-14 max-w-[44ch] text-center text-[16px] text-ink-2 opacity-80">
            Pas de palier artificiel, pas de frais cachés. Vous changez de plan
            quand votre catalogue grandit — pas avant.
          </p>
        </Reveal>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {plans.map((plan) => (
            <Reveal key={plan.name}>
              <div
                className={`flex h-full flex-col rounded-[4px] border-[1.5px] px-6 py-7 ${
                  plan.featured
                    ? "relative border-amber shadow-[var(--shadow)] lg:-translate-y-1.5"
                    : "border-[var(--line)]"
                }`}
              >
                {plan.featured && (
                  <span className="absolute -top-3.5 left-6 rounded-[3px] bg-amber px-2.5 py-1 text-[11px] font-bold tracking-wide text-ink uppercase">
                    Le plus choisi
                  </span>
                )}
                <div className="mb-3.5 text-[13px] font-bold tracking-wide text-ink-soft uppercase">
                  {plan.name}
                </div>
                <div className="mono mb-0.5 text-[34px] font-semibold text-ink">
                  {plan.price}
                  <span className="text-[14px] font-medium text-ink-soft">/mois</span>
                </div>
                <div className="mb-5.5 text-[13.5px] text-ink-soft">{plan.sub}</div>
                <ul className="mb-6.5 flex-grow list-none p-0 text-[14px] text-ink-2">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-2 border-t border-dashed border-[var(--line)] py-2 first:border-t-0 before:shrink-0 before:text-amber-dark before:content-['—']"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
                <a
                  href="#beta"
                  className={`inline-flex w-full items-center justify-center rounded-[4px] px-5 py-[11px] text-[14.5px] font-semibold ${
                    plan.featured
                      ? "bg-amber text-ink transition-transform hover:-translate-y-px hover:shadow-[0_10px_20px_-8px_rgba(232,163,61,0.55)]"
                      : "border-[1.5px] border-[var(--line)] text-ink transition-colors hover:border-ink"
                  }`}
                >
                  {plan.cta}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
