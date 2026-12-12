"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Délai en secondes */
  delay?: number;
  /** Distance de départ en px */
  y?: number;
  as?: "div" | "li" | "p" | "section" | "article";
};

const tags = {
  div: motion.div,
  li: motion.li,
  p: motion.p,
  section: motion.section,
  article: motion.article,
} as const;

/** Apparition douce au défilement (une seule fois). */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 32,
  as = "div",
}: RevealProps) {
  const Tag = tags[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Tag>
  );
}
