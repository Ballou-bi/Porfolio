"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "motion/react";
import { X } from "lucide-react";
import { nav, site } from "@/data/site";
import { ThemeToggle } from "@/components/theme-toggle";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("accueil");
  const [scrolled, setScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  // Section active : observe les sections présentes sur la page courante.
  useEffect(() => {
    const elements = nav
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Menu mobile : bloque le défilement et ferme avec Échap.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-300 ${
          scrolled
            ? "border-b border-line bg-ink/85 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 py-5 md:px-10">
          <Link
            href="/#accueil"
            aria-label={`${site.name} - retour à l'accueil`}
            className="font-[family-name:var(--font-display)] text-3xl leading-none text-paper"
          >
            {site.monogram}
            <span className="text-accent">.</span>
          </Link>

          <div className="flex items-center gap-8">
            <nav aria-label="Navigation principale" className="hidden lg:block">
              <ul className="flex items-center gap-9">
                {nav.map((item) => {
                  const isActive = active === item.id;
                  return (
                    <li key={item.id}>
                      <Link
                        href={item.href}
                        aria-current={isActive ? "location" : undefined}
                        className="group relative block py-1 text-sm text-paper"
                      >
                        <span
                          className={
                            isActive
                              ? "opacity-100"
                              : "opacity-60 transition-opacity group-hover:opacity-100"
                          }
                        >
                          {item.label}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`absolute inset-x-0 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-500 ${
                            isActive
                              ? "scale-x-100"
                              : "scale-x-0 group-hover:scale-x-100"
                          }`}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              className="group flex items-center gap-3 text-sm text-paper lg:hidden"
            >
              Menu
              <span aria-hidden="true" className="flex flex-col gap-1.5">
                <span className="h-px w-7 bg-paper transition-all group-hover:w-5" />
                <span className="h-px w-5 self-end bg-paper transition-all group-hover:w-7" />
              </span>
            </button>
          </div>
        </div>

        <motion.div
          aria-hidden="true"
          style={{ scaleX: progress }}
          className="h-px origin-left bg-accent"
        />
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="menu-mobile"
            role="dialog"
            aria-modal="true"
            aria-label="Menu de navigation"
            className="fixed inset-0 z-[55] flex flex-col bg-ink-2 px-5 py-5 md:px-10"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex items-center justify-between">
              <span className="eyebrow">Navigation</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 text-sm"
                autoFocus
              >
                Fermer
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>

            <nav aria-label="Navigation mobile" className="my-auto">
              <ul className="space-y-1">
                {nav.map((item, i) => (
                  <li key={item.id} className="overflow-hidden">
                    <motion.div
                      initial={{ y: "105%" }}
                      animate={{ y: "0%" }}
                      exit={{ y: "105%" }}
                      transition={{
                        duration: 0.7,
                        delay: 0.15 + i * 0.06,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="display flex items-baseline gap-4 py-1 text-[clamp(2.5rem,12vw,5rem)] transition-colors hover:text-accent"
                      >
                        <span className="eyebrow !text-accent">0{i + 1}</span>
                        {item.label}
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center justify-between gap-4">
              <p className="eyebrow">{site.name}</p>
              <ThemeToggle showLabel />
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
