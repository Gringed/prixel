const mockProducts = [
  {
    name: "Sac à dos randonnée 30L",
    yourPrice: "89,00 €",
    bestCompetitor: "84,50 €",
    diff: -5.05,
    status: "changed" as const,
    lastCheck: "il y a 12 min",
  },
  {
    name: "Gourde isotherme 750ml",
    yourPrice: "24,90 €",
    bestCompetitor: "27,00 €",
    diff: 8.4,
    status: "stable" as const,
    lastCheck: "il y a 2h",
  },
  {
    name: "Veste softshell homme",
    yourPrice: "129,00 €",
    bestCompetitor: "129,00 €",
    diff: 0,
    status: "stable" as const,
    lastCheck: "il y a 3h",
  },
  {
    name: "Chaussures trail femme",
    yourPrice: "94,00 €",
    bestCompetitor: "—",
    diff: null,
    status: "error" as const,
    lastCheck: "échec — il y a 1j",
  },
];

function StatusBadge({ status }: { status: "changed" | "stable" | "error" }) {
  const styles = {
    changed: "bg-amber/20 text-amber-dark",
    stable: "bg-ink/5 text-ink-soft",
    error: "bg-coral/15 text-coral",
  };
  const labels = {
    changed: "Prix modifié",
    stable: "Prix stable",
    error: "Échec de récupération",
  };
  return (
    <span className={`inline-flex rounded-[3px] px-2.5 py-1 text-[12px] font-semibold ${styles[status]}`}>
      {labels[status]}
    </span>
  );
}

export default function DashboardPage() {
  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-display text-[26px]">Tableau de bord</h1>
          <p className="mt-1 text-[14px] text-ink-soft">
            4 produits suivis · taux de récupération 98%
          </p>
        </div>
        <button className="rounded-[4px] bg-amber px-4 py-2.5 text-[14px] font-semibold text-ink">
          + Ajouter un produit
        </button>
      </div>

      <div className="overflow-x-auto rounded-[4px] border border-[var(--line)] bg-white/40">
        <table className="w-full min-w-[640px] border-collapse">
          <thead>
            <tr className="border-b border-[var(--line)] text-left text-[12px] font-semibold tracking-wide text-ink-soft uppercase">
              <th className="px-5 py-3">Produit</th>
              <th className="px-5 py-3">Votre prix</th>
              <th className="px-5 py-3">Meilleur concurrent</th>
              <th className="px-5 py-3">Écart</th>
              <th className="px-5 py-3">Statut</th>
              <th className="px-5 py-3">Dernière vérification</th>
            </tr>
          </thead>
          <tbody>
            {mockProducts.map((product) => (
              <tr key={product.name} className="border-b border-[var(--line)] text-[14px] last:border-b-0">
                <td className="px-5 py-3.5 font-medium">{product.name}</td>
                <td className="mono px-5 py-3.5">{product.yourPrice}</td>
                <td className="mono px-5 py-3.5">{product.bestCompetitor}</td>
                <td className="mono px-5 py-3.5">
                  {product.diff === null ? (
                    "—"
                  ) : (
                    <span className={product.diff < 0 ? "text-coral" : "text-ink-2"}>
                      {product.diff > 0 ? "+" : ""}
                      {product.diff}%
                    </span>
                  )}
                </td>
                <td className="px-5 py-3.5">
                  <StatusBadge status={product.status} />
                </td>
                <td className="px-5 py-3.5 text-ink-soft">{product.lastCheck}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
