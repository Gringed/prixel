"use client";

import { useState, type FormEvent } from "react";
import { Reveal } from "@/components/ui/reveal";

export function FinalCta() {
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    setStatus("loading");
    try {
      const res = await fetch("/api/beta-signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setStatus(res.ok ? "done" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="beta" className="bg-ink py-20 text-center text-paper sm:py-28">
      <Reveal className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <h2 className="font-display text-[34px] text-paper sm:text-[44px] lg:text-[56px]">
          Prixel arrive bientôt.
        </h2>
        <p className="mx-auto mt-5 max-w-[46ch] text-[17px] opacity-72">
          On construit avec les premiers commerçants qui testent. Laissez
          votre email pour rejoindre la bêta et donner votre avis avant tout
          le monde.
        </p>

        {status !== "done" ? (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-9.5 flex max-w-[460px] flex-col gap-2.5 sm:flex-row"
          >
            <input
              type="email"
              name="email"
              required
              placeholder="vous@votreboutique.fr"
              className="grow rounded-[4px] border-[1.5px] border-[var(--line-dark)] bg-ink-2 px-4 py-3.5 text-[15px] text-paper placeholder:text-paper/40 focus:border-amber focus:outline-none"
            />
            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex items-center justify-center gap-2 rounded-[4px] bg-paper px-5 py-3.5 text-[14.5px] font-semibold text-ink transition-transform hover:-translate-y-px hover:shadow-[0_10px_24px_-8px_rgba(0,0,0,0.4)] disabled:opacity-60"
            >
              {status === "loading" ? "Envoi..." : "Je veux tester"}
            </button>
          </form>
        ) : (
          <div className="mx-auto mt-9.5 max-w-[460px] rounded-[4px] border-[1.5px] border-amber bg-ink-2 px-5.5 py-4.5 text-[14.5px]">
            <strong className="text-amber">C&apos;est noté.</strong> On vous
            écrit dès que la bêta ouvre — et pas avant.
          </div>
        )}
        {status === "error" && (
          <p className="mt-4 text-[13px] text-coral">
            Un souci est survenu, réessayez dans un instant.
          </p>
        )}
        <p className="mt-4 text-[13px] opacity-50">
          Pas de spam. Un email quand c&apos;est prêt, rien d&apos;autre.
        </p>
      </Reveal>
    </section>
  );
}
