export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "theme";

/** Couleur de la barre du navigateur (mobile) selon le thème. */
export const themeColors: Record<Theme, string> = {
  dark: "#0c0c0b",
  light: "#f4f1ea",
};

/**
 * Script exécuté dans <head> avant l'hydratation.
 * Thème par défaut : sombre. Si le visiteur a déjà choisi « éclairé », il est restauré.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="light"||t==="dark"){document.documentElement.setAttribute("data-theme",t);if(t==="light"){var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content","${themeColors.light}");}}}catch(e){}})();`;
