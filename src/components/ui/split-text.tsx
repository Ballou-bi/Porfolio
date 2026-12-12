"use client";

import { motion } from "motion/react";

type SplitTextProps = {
  text: string;
  className?: string;
  /** Délai de départ en secondes */
  delay?: number;
  /** Décalage entre deux lettres en secondes */
  stagger?: number;
};

/**
 * Révèle un texte lettre par lettre, chaque lettre montant depuis un masque.
 * Le texte complet reste accessible via `aria-label` ; les lettres sont masquées
 * aux lecteurs d'écran pour éviter une lecture caractère par caractère.
 */
export function SplitText({
  text,
  className,
  delay = 0,
  stagger = 0.035,
}: SplitTextProps) {
  const words = text.split(" ");
  let letterIndex = 0;

  return (
    <span className={className} aria-label={text} role="text">
      {words.map((word, wordIndex) => (
        <span
          key={`${word}-${wordIndex}`}
          aria-hidden="true"
          className="inline-block whitespace-nowrap"
        >
          {Array.from(word).map((letter) => {
            const i = letterIndex++;
            return (
              <span
                key={i}
                className="-mx-[0.08em] -mt-[0.3em] inline-block overflow-hidden px-[0.08em] pb-[0.14em] pt-[0.3em] align-bottom"
              >
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 1,
                    delay: delay + i * stagger,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {letter}
                </motion.span>
              </span>
            );
          })}
          {wordIndex < words.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}
