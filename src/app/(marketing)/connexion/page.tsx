export default function ConnexionPage() {
  return (
    <div className="mx-auto flex max-w-[420px] flex-col px-5 py-24 sm:px-8">
      <h1 className="font-display text-[28px]">Connexion</h1>
      <p className="mt-2 text-[14.5px] text-ink-soft">
        La plateforme n&apos;est pas encore ouverte au public — rejoignez la
        bêta depuis la page d&apos;accueil.
      </p>
      <form className="mt-8 flex flex-col gap-3">
        <input
          type="email"
          placeholder="vous@votreboutique.fr"
          className="rounded-[4px] border-[1.5px] border-[var(--line)] bg-paper px-4 py-3 text-[15px] focus:border-amber focus:outline-none"
          disabled
        />
        <input
          type="password"
          placeholder="Mot de passe"
          className="rounded-[4px] border-[1.5px] border-[var(--line)] bg-paper px-4 py-3 text-[15px] focus:border-amber focus:outline-none"
          disabled
        />
        <button
          type="submit"
          disabled
          className="rounded-[4px] bg-amber px-5 py-3 text-[14.5px] font-semibold text-ink opacity-50"
        >
          Bientôt disponible
        </button>
      </form>
    </div>
  );
}
