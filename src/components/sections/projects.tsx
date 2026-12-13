"use client";

import Link from "next/link";
import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/site";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectVisual } from "@/components/ui/project-visual";
import { DesignCarousel } from "@/components/design/design-carousel";
import type { Project } from "@/data/types";

/**
 * Carte projet : au survol (souris), une étiquette suit le curseur.
 * Au clavier, le lien affiche un état de focus visible ; le survol n'est donc
 * jamais la seule façon de comprendre l'action.
 */
function ProjectCard({
  project,
  priority,
}: {
  project: Project;
  priority: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 350, damping: 32 });
  const sy = useSpring(y, { stiffness: 350, damping: 32 });

  return (
    <article className="group">
      <Link
        href={`/projets/${project.slug}`}
        aria-label={`${project.title} — ${project.subtitle} : voir l'étude de cas`}
        className="relative block cursor-pointer overflow-hidden"
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setHovered(true);
        }}
        onPointerLeave={() => setHovered(false)}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          x.set(e.clientX - rect.left);
          y.set(e.clientY - rect.top);
        }}
      >
        <div className="transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]">
          <ProjectVisual project={project} priority={priority} />
        </div>

        <AnimatePresence>
          {hovered ? (
            <motion.span
              aria-hidden="true"
              style={{ x: sx, y: sy }}
              className="pointer-events-none absolute left-0 top-0 z-10"
            >
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="-ml-8 -mt-8 grid size-16 place-items-center rounded-full border border-white/50 bg-white/10 text-center text-[10px] font-medium leading-[1.15] text-white backdrop-blur-md"
              >
                Voir
                <br />
                l&apos;étude
                <br />
                de cas
              </motion.span>
            </motion.span>
          ) : null}
        </AnimatePresence>
      </Link>

      <div className="mt-8 grid gap-6 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-6">
          <p className="eyebrow mb-4">
            <span className="text-accent">{project.index}</span> ·{" "}
            {project.category}
          </p>
          <h3 className="display text-[clamp(3.2rem,8vw,7rem)]">
            <Link
              href={`/projets/${project.slug}`}
              className="transition-colors duration-300 hover:text-accent"
            >
              {project.title}
            </Link>
          </h3>
          <p className="display mt-2 text-2xl italic text-paper/80 md:text-4xl">
            {project.subtitle}
          </p>
        </div>

        <div className="md:col-span-5 md:col-start-8">
          <p className="leading-relaxed text-muted md:text-lg">
            {project.summary}
          </p>
          <ul
            aria-label="Technologies utilisées"
            className="mt-6 flex flex-wrap gap-2"
          >
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-line px-3.5 py-1.5 font-mono text-xs tracking-wide"
              >
                {tech}
              </li>
            ))}
          </ul>
          <Link
            href={`/projets/${project.slug}`}
            className="group/link mt-8 inline-flex items-center gap-2 border-b border-paper/30 pb-1 text-sm transition-colors hover:border-accent hover:text-accent"
          >
            Lire l&apos;étude de cas
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section
      id="projets"
      aria-labelledby="projets-titre"
      className="py-28 md:py-44"
    >
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <SectionHeading
          index="03"
          label="Projets"
          title={
            <span id="projets-titre">
              Des idées <em className="text-accent">construites</em>.
            </span>
          }
        />

        <div className="space-y-32 md:space-y-48">
          {projects.map((project, i) => (
            <Reveal key={project.slug} y={48}>
              <ProjectCard project={project} priority={i === 0} />
            </Reveal>
          ))}
        </div>
      </div>

      {/* Créations en design graphique : carrousel 3D pleine largeur */}
      <DesignCarousel />
    </section>
  );
}
