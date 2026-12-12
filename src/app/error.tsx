"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main
      id="contenu"
      className="grid min-h-dvh place-items-center px-5 text-center"
    >
      <div>
        <p className="eyebrow mb-6">Une erreur est survenue</p>
        <h1 className="display text-5xl md:text-7xl">
          Quelque chose s&apos;est <em className="text-accent">mal passé</em>.
        </h1>
        <button
          type="button"
          onClick={reset}
          className="mt-10 rounded-full border border-paper/25 px-6 py-3.5 text-sm transition-colors hover:border-paper hover:bg-paper hover:text-ink"
        >
          Réessayer
        </button>
      </div>
    </main>
  );
}
