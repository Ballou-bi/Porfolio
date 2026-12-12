"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * `reducedMotion="user"` : si le système demande moins de mouvement,
 * toutes les animations de transformation (déplacements, échelles) sont
 * désactivées automatiquement ; seules les variations d'opacité restent.
 */
export function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
