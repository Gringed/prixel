import Link from "next/link";

const links = [
  { href: "/dashboard", label: "Tableau de bord" },
  { href: "/dashboard/produits", label: "Produits" },
  { href: "/dashboard/alertes", label: "Alertes" },
  { href: "/dashboard/parametres", label: "Paramètres" },
];

export function Sidebar() {
  return (
    <aside className="flex w-[220px] shrink-0 flex-col border-r border-[var(--line-dark)] bg-ink px-4 py-6 text-paper">
      <Link href="/" className="mb-8 flex items-center gap-2.5 px-2 font-display text-[19px] tracking-wide">
        <span
          className="h-[18px] w-[18px] shrink-0 bg-amber"
          style={{ clipPath: "polygon(8px 0, 100% 0, 100% 100%, 8px 100%, 0 50%)" }}
        />
        Prixel
      </Link>
      <nav className="flex flex-col gap-1 text-[14px] font-medium">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-[4px] px-3 py-2.5 opacity-70 transition-opacity hover:bg-ink-2 hover:opacity-100"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
