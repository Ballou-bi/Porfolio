"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { AnimatePresence, motion, useIsPresent } from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  RotateCcw,
  X,
} from "lucide-react";
import type { Creation } from "@/data/types";

const MIN_SCALE = 1;
const MAX_SCALE = 6;

type View = { scale: number; x: number; y: number };
const RESET: View = { scale: 1, x: 0, y: 0 };

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

type CreationViewerProps = {
  items: Creation[];
  /** Index de la création ouverte, ou null si la visionneuse est fermée. */
  index: number | null;
  onIndexChange: (index: number) => void;
  onClose: () => void;
};

/**
 * Visionneuse plein écran :
 *  - molette ou pincement : zoom centré sur le curseur (jusqu'à ×6) ;
 *  - glisser : déplacer l'image zoomée ; double-clic : zoom / retour ;
 *  - flèches du clavier, boutons ou balayage : création précédente / suivante ;
 *  - Échap : fermer.
 */
export function CreationViewer({
  items,
  index,
  onIndexChange,
  onClose,
}: CreationViewerProps) {
  const isOpen = index !== null;

  // Verrouille le défilement de la page et restitue le focus à la fermeture.
  // (Ici, et non dans chaque boîte de dialogue : passer d'un visuel à l'autre ne doit rien relâcher.)
  useEffect(() => {
    if (!isOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {index !== null ? (
        // `key` : l'état du zoom repart de zéro à chaque changement de visuel
        <ViewerDialog
          key={index}
          items={items}
          index={index}
          onIndexChange={onIndexChange}
          onClose={onClose}
        />
      ) : null}
    </AnimatePresence>
  );
}

function ViewerDialog({
  items,
  index,
  onIndexChange,
  onClose,
}: Omit<CreationViewerProps, "index"> & { index: number }) {
  const item = items[index];
  const isPresent = useIsPresent();
  const [view, setView] = useState<View>(RESET);
  const [dragging, setDragging] = useState(false);

  const viewRef = useRef<View>(RESET);
  const dialogRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const gesture = useRef<{
    startX: number;
    startY: number;
    startView: View;
    pinchDistance: number;
    moved: boolean;
  } | null>(null);

  const total = items.length;
  const goPrev = useCallback(
    () => onIndexChange((index - 1 + total) % total),
    [index, onIndexChange, total],
  );
  const goNext = useCallback(
    () => onIndexChange((index + 1) % total),
    [index, onIndexChange, total],
  );

  /** Applique une vue en la bornant : l'image ne peut pas sortir de l'écran. */
  const commit = useCallback((next: View) => {
    const stage = stageRef.current;
    const image = imageRef.current;
    const scale = clamp(next.scale, MIN_SCALE, MAX_SCALE);
    let { x, y } = next;
    if (stage && image && scale > 1) {
      const maxX = Math.max(
        0,
        (image.offsetWidth * scale - stage.clientWidth) / 2,
      );
      const maxY = Math.max(
        0,
        (image.offsetHeight * scale - stage.clientHeight) / 2,
      );
      x = clamp(x, -maxX, maxX);
      y = clamp(y, -maxY, maxY);
    } else {
      x = 0;
      y = 0;
    }
    const value = { scale, x, y };
    viewRef.current = value;
    setView(value);
  }, []);

  /** Zoom vers `nextScale` en gardant fixe le point sous le curseur. */
  const zoomAt = useCallback(
    (clientX: number, clientY: number, nextScale: number) => {
      const stage = stageRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      const cx = clientX - (rect.left + rect.width / 2);
      const cy = clientY - (rect.top + rect.height / 2);
      const { scale, x, y } = viewRef.current;
      const target = clamp(nextScale, MIN_SCALE, MAX_SCALE);
      const ratio = target / scale;
      commit({
        scale: target,
        x: cx - (cx - x) * ratio,
        y: cy - (cy - y) * ratio,
      });
    },
    [commit],
  );

  const zoomCentered = useCallback(
    (factor: number) => {
      const stage = stageRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      zoomAt(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
        viewRef.current.scale * factor,
      );
    },
    [zoomAt],
  );

  // Molette : écouteur non passif pour pouvoir bloquer le défilement de la page.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const speed = event.ctrlKey ? 0.01 : 0.0018; // pincement du pavé tactile : plus sensible
      zoomAt(
        event.clientX,
        event.clientY,
        viewRef.current.scale * Math.exp(-event.deltaY * speed),
      );
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, [zoomAt]);

  // Le focus se place sur « Fermer » à chaque ouverture / changement de visuel.
  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  // Clavier : Échap, flèches, + / − / 0.
  useEffect(() => {
    if (!isPresent) return; // visuel en train de disparaître : ignore le clavier
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      else if (event.key === "ArrowLeft") goPrev();
      else if (event.key === "ArrowRight") goNext();
      else if (event.key === "+" || event.key === "=") zoomCentered(1.4);
      else if (event.key === "-") zoomCentered(1 / 1.4);
      else if (event.key === "0") commit(RESET);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [commit, goNext, goPrev, isPresent, onClose, zoomCentered]);

  // Piège à focus : Tab reste dans la boîte de dialogue.
  const onDialogKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab" || !dialogRef.current) return;
    const focusable = Array.from(
      dialogRef.current.querySelectorAll<HTMLElement>("button:not([disabled])"),
    );
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    pointers.current.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY,
    });
    gesture.current = {
      startX: event.clientX,
      startY: event.clientY,
      startView: viewRef.current,
      pinchDistance: 0,
      moved: false,
    };
    if (pointers.current.size === 2) {
      const [a, b] = Array.from(pointers.current.values());
      gesture.current.pinchDistance = Math.hypot(a.x - b.x, a.y - b.y);
    }
    setDragging(true);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const g = gesture.current;
    if (!g || !pointers.current.has(event.pointerId)) return;
    pointers.current.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY,
    });

    if (pointers.current.size === 2) {
      // Pincement : zoom proportionnel à l'écart entre les deux doigts.
      const [a, b] = Array.from(pointers.current.values());
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (g.pinchDistance > 0) {
        zoomAt(
          (a.x + b.x) / 2,
          (a.y + b.y) / 2,
          viewRef.current.scale * (distance / g.pinchDistance),
        );
      }
      g.pinchDistance = distance;
      g.moved = true;
      return;
    }

    const dx = event.clientX - g.startX;
    const dy = event.clientY - g.startY;
    if (Math.abs(dx) + Math.abs(dy) > 5) g.moved = true;
    if (viewRef.current.scale > 1) {
      commit({
        scale: viewRef.current.scale,
        x: g.startView.x + dx,
        y: g.startView.y + dy,
      });
    }
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const g = gesture.current;
    const wasSingle = pointers.current.size === 1;
    pointers.current.delete(event.pointerId);
    if (pointers.current.size === 0) {
      setDragging(false);
      // Balayage horizontal (image non zoomée) : visuel précédent / suivant.
      if (g && wasSingle && viewRef.current.scale === 1) {
        const dx = event.clientX - g.startX;
        const dy = event.clientY - g.startY;
        if (Math.abs(dx) > 70 && Math.abs(dy) < 60) {
          if (dx < 0) goNext();
          else goPrev();
        }
      }
      gesture.current = null;
    }
  };

  const onDoubleClick = (
    event: ReactPointerEvent<HTMLDivElement> | React.MouseEvent,
  ) => {
    if (viewRef.current.scale > 1) commit(RESET);
    else zoomAt(event.clientX, event.clientY, 2.8);
  };

  const percent = Math.round(view.scale * 100);

  return (
    <motion.div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} — visionneuse`}
      onKeyDown={onDialogKeyDown}
      className="fixed inset-0 z-[80] flex flex-col bg-ink/95 backdrop-blur-xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Barre du haut */}
      <div className="flex items-start justify-between gap-6 px-5 pt-5 md:px-10 md:pt-7">
        <div>
          <p className="eyebrow">
            <span className="text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>{" "}
            / {String(total).padStart(2, "0")}
          </p>
          <h3 className="display mt-2 text-3xl md:text-5xl">{item.title}</h3>
          <p className="mt-1 text-sm text-muted">{item.caption}</p>
        </div>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Fermer la visionneuse"
          className="group flex shrink-0 items-center gap-3 text-sm text-paper"
        >
          <span className="hidden sm:inline">Fermer</span>
          <span className="grid size-11 place-items-center rounded-full border border-line transition-colors group-hover:border-paper">
            <X aria-hidden="true" className="size-5" />
          </span>
        </button>
      </div>

      {/* Zone d'image : zoom, déplacement, balayage */}
      <div
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onDoubleClick={onDoubleClick}
        className={`relative flex min-h-0 flex-1 touch-none select-none items-center justify-center overflow-hidden ${
          view.scale > 1
            ? dragging
              ? "cursor-grabbing"
              : "cursor-grab"
            : "cursor-zoom-in"
        }`}
      >
        <Image
          ref={imageRef}
          key={item.src}
          src={item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          // Fichier d'origine servi tel quel : le zoom montre le vrai détail.
          unoptimized
          draggable={false}
          priority
          className="h-auto max-h-full w-auto max-w-[calc(100vw-2rem)] object-contain shadow-[0_30px_90px_-30px_rgb(0_0_0/0.6)]"
          style={{
            transform: `translate3d(${view.x}px, ${view.y}px, 0) scale(${view.scale})`,
            transition: dragging
              ? "none"
              : "transform 0.22s cubic-bezier(0.22, 1, 0.36, 1)",
            willChange: "transform",
          }}
        />

        <button
          type="button"
          onClick={goPrev}
          aria-label="Création précédente"
          className="absolute left-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-line bg-ink/60 backdrop-blur transition-colors hover:border-paper md:left-6"
          onPointerDown={(e) => e.stopPropagation()}
          onDoubleClick={(e) => e.stopPropagation()}
        >
          <ChevronLeft aria-hidden="true" className="size-5" />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Création suivante"
          className="absolute right-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full border border-line bg-ink/60 backdrop-blur transition-colors hover:border-paper md:right-6"
          onPointerDown={(e) => e.stopPropagation()}
          onDoubleClick={(e) => e.stopPropagation()}
        >
          <ChevronRight aria-hidden="true" className="size-5" />
        </button>
      </div>

      {/* Barre du bas : zoom */}
      <div className="flex items-center justify-between gap-4 px-5 pb-5 md:px-10 md:pb-7">
        <p className="eyebrow hidden md:block">
          Molette ou pincement : zoom · Double-clic : agrandir · Glisser :
          déplacer
        </p>
        <div
          role="group"
          aria-label="Contrôles du zoom"
          className="mx-auto flex items-center gap-2 md:mx-0"
        >
          <button
            type="button"
            onClick={() => zoomCentered(1 / 1.5)}
            disabled={view.scale <= MIN_SCALE}
            aria-label="Dézoomer"
            className="grid size-11 place-items-center rounded-full border border-line transition-colors hover:border-paper disabled:opacity-30"
          >
            <Minus aria-hidden="true" className="size-4" />
          </button>
          <output
            aria-live="polite"
            className="w-14 text-center font-mono text-xs tabular-nums text-muted"
          >
            {percent}%
          </output>
          <button
            type="button"
            onClick={() => zoomCentered(1.5)}
            disabled={view.scale >= MAX_SCALE}
            aria-label="Zoomer"
            className="grid size-11 place-items-center rounded-full border border-line transition-colors hover:border-paper disabled:opacity-30"
          >
            <Plus aria-hidden="true" className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => commit(RESET)}
            disabled={view.scale === 1}
            aria-label="Réinitialiser le zoom"
            className="ml-2 grid size-11 place-items-center rounded-full border border-line transition-colors hover:border-paper disabled:opacity-30"
          >
            <RotateCcw aria-hidden="true" className="size-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
