import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button-link";

export const metadata: Metadata = {
  title: "Page introuvable",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main
      id="contenu"
      className="grid min-h-dvh place-items-center px-5 text-center"
    >
      <div>
        <p className="eyebrow mb-6">Erreur 404</p>
        <h1 className="display text-[clamp(5rem,20vw,16rem)] italic text-accent">
          404
        </h1>
        <p className="display mt-4 text-3xl md:text-5xl">
          Cette page n&apos;existe pas.
        </p>
        <div className="mt-10 flex justify-center">
          <ButtonLink href="/">Retour à l&apos;accueil</ButtonLink>
        </div>
      </div>
    </main>
  );
}
