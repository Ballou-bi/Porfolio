"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { THEME_STORAGE_KEY, themeColors, type Theme } from "@/lib/theme";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

function getSnapshot(): Theme {
  return document.documentElement.getAttribute("data-theme") === "light"
    ? "light"
    : "dark";
}

function getServerSnapshot(): Theme {
  return "dark";
}

type ThemeToggleProps = {
  className?: string;
  /** Affiche le nom du thème à côté de l'icône (menu mobile). */
  showLabel?: boolean;
};

/**
 * Bascule entre le thème « sombre » (sobre, par défaut) et « éclairé ».
 * Le choix est mémorisé dans le navigateur (localStorage), sans jamais bloquer le site s'il est indisponible.
 */
export function ThemeToggle({ className = "", showLabel = false }: ThemeToggleProps) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const next: Theme = theme === "dark" ? "light" : "dark";
  const label =
    next === "light" ? "Passer au thème éclairé" : "Passer au thème sombre";

  function toggle() {
    const root = document.documentElement;
    root.classList.add("theme-transition");
    root.setAttribute("data-theme", next);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", themeColors[next]);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* stockage indisponible : le thème reste valable pour cette visite */
    }
    window.setTimeout(() => root.classList.remove("theme-transition"), 450);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={`group inline-flex items-center gap-3 text-sm text-paper ${className}`}
    >
      <span className="relative grid size-9 place-items-center rounded-full border border-line transition-colors duration-300 group-hover:border-paper">
        <Sun
          aria-hidden="true"
          className="absolute size-[1.05rem] scale-0 rotate-90 opacity-0 transition-all duration-500 light:scale-100 light:rotate-0 light:opacity-100"
        />
        <Moon
          aria-hidden="true"
          className="size-[1.05rem] transition-all duration-500 light:scale-0 light:-rotate-90 light:opacity-0"
        />
      </span>
      {showLabel ? (
        <span>{theme === "dark" ? "Thème sombre" : "Thème éclairé"}</span>
      ) : null}
    </button>
  );
}
