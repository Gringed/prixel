import Link from "next/link";

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--line)] bg-[var(--paper)]/92 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1160px] items-center justify-between px-5 py-[18px] sm:px-8">
        <Link href="/" className="flex items-center gap-2.5 font-display text-[22px] tracking-wide">
          <span
            className="h-[22px] w-[22px] shrink-0 bg-amber"
            style={{ clipPath: "polygon(8px 0, 100% 0, 100% 100%, 8px 100%, 0 50%)" }}
          />
          Prixel
        </Link>
        <nav className="flex items-center gap-8 text-[14.5px] font-medium">
          <a href="#comment" className="hidden opacity-75 transition-opacity hover:opacity-100 sm:inline">
            Comment ça marche
          </a>
          <a href="#tarifs" className="hidden opacity-75 transition-opacity hover:opacity-100 sm:inline">
            Tarifs
          </a>
          <Link
            href="/connexion"
            className="hidden opacity-75 transition-opacity hover:opacity-100 sm:inline"
          >
            Connexion
          </Link>
          <a
            href="#beta"
            className="inline-flex items-center gap-2 rounded-[4px] bg-amber px-5 py-[11px] text-[14.5px] font-semibold text-ink transition-transform hover:-translate-y-px hover:shadow-[0_10px_20px_-8px_rgba(232,163,61,0.55)]"
          >
            Rejoindre la bêta
          </a>
        </nav>
      </div>
    </header>
  );
}
