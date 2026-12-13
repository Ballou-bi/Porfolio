export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "theme";

/** Couleur de la barre du navigateur (mobile) selon le thème. */
export const themeColors: Record<Theme, string> = {
  dark: "#0c0c0b",
  light: "#f4f1ea",
};

/**
 * Script exécuté dans <head> avant l'hydratation (donc sans flash).
 *
 * Ordre de priorité :
 *   1. le choix explicite du visiteur (bouton soleil/lune), mémorisé dans localStorage ;
 *   2. sinon, le réglage de l'appareil (prefers-color-scheme), suivi en direct s'il change ;
 *   3. sinon (réglage indisponible), le thème sombre.
 */
export const themeInitScript = `(function(){
var d=document.documentElement,K=${JSON.stringify(THEME_STORAGE_KEY)},C=${JSON.stringify(themeColors)};
function stored(){try{var t=localStorage.getItem(K);return t==="light"||t==="dark"?t:null}catch(e){return null}}
var mq=window.matchMedia?window.matchMedia("(prefers-color-scheme: light)"):null;
function sys(){return mq&&mq.matches?"light":"dark"}
function apply(t){d.setAttribute("data-theme",t);var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",C[t])}
apply(stored()||sys());
document.addEventListener("DOMContentLoaded",function(){apply(d.getAttribute("data-theme"))});
if(mq){var h=function(){if(!stored())apply(sys())};if(mq.addEventListener)mq.addEventListener("change",h);else if(mq.addListener)mq.addListener(h)}
})();`;
