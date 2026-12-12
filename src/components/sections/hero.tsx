"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { site } from "@/data/site";
import { ButtonLink } from "@/components/ui/button-link";
import { SplitText } from "@/components/ui/split-text";

const ringText =
  "DÉVELOPPEUR WEB & MOBILE • FULL STACK DEVELOPER • WEB DESIGNER • ";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="accueil"
      ref={ref}
      aria-labelledby="hero-title"
      className="relative flex min-h-dvh flex-col justify-end overflow-hidden px-5 pb-10 pt-32 md:px-10"
    >
      {/* Repères de grille */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-5 inset-y-0 md:inset-x-10"
      >
        <div className="mx-auto grid h-full max-w-[1500px] grid-cols-4 md:grid-cols-12">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className={`border-l border-line ${
                i >= 4 ? "hidden md:block" : ""
              } ${i === 11 ? "md:border-r" : ""}`}
            />
          ))}
        </div>
      </div>

      {/* Anneau typographique rotatif */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: fade }}
        className="absolute right-3 top-24 size-36 md:right-14 md:top-32 md:size-[22rem]"
      >
        <svg
          viewBox="0 0 200 200"
          className="animate-spin-slow size-full text-paper/70"
        >
          <defs>
            <path
              id="ring"
              d="M 100,100 m -80,0 a 80,80 0 1,1 160,0 a 80,80 0 1,1 -160,0"
            />
          </defs>
          <text
            fill="currentColor"
            fontSize="9"
            letterSpacing="1.9"
            fontFamily="var(--font-geist-mono)"
          >
            <textPath href="#ring">{ringText}</textPath>
          </text>
        </svg>
        <span className="display absolute inset-0 grid place-items-center text-4xl italic text-accent md:text-7xl">
          {site.monogram}
        </span>
      </motion.div>

      <div className="relative mx-auto w-full max-w-[1500px]">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="eyebrow mb-8"
        >
          {site.heroRole}
        </motion.p>

        <motion.h1
          id="hero-title"
          style={{ y: nameY }}
          className="display text-[clamp(3.4rem,13.2vw,13rem)] uppercase"
        >
          <span className="block">
            <SplitText text="Ange Désiré" delay={0.2} />
          </span>
          <span className="block md:pl-[12vw]">
            <SplitText
              text="Ballou Bi"
              delay={0.2 + 10 * 0.035}
              className="italic text-accent"
            />
          </span>
        </motion.h1>

        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12 md:items-end">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="display max-w-[20ch] text-[clamp(1.6rem,3.2vw,2.75rem)] italic leading-[1.1] text-paper/90 md:col-span-6"
          >
            « {site.tagline} »
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.25, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap gap-3 md:col-span-6 md:justify-end"
          >
            <ButtonLink href="/#projets">Voir mes projets</ButtonLink>
            <ButtonLink href="/#contact" variant="outline">
              Me contacter
            </ButtonLink>
          </motion.div>
        </div>

        {/* Indicateur de défilement */}
        <motion.a
          href="#a-propos"
          aria-label="Faire défiler vers la section À propos"
          style={{ opacity: fade }}
          className="mt-14 flex w-fit items-center gap-4 text-muted transition-colors hover:text-paper"
        >
          <span className="relative block h-12 w-px overflow-hidden bg-line">
            <span className="animate-scroll-cue absolute inset-0 bg-paper" />
          </span>
          <span className="eyebrow !text-inherit">Défiler</span>
        </motion.a>
      </div>
    </section>
  );
}
