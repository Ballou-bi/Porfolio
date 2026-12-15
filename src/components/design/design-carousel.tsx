"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { creations, design } from "@/data/site";
import type { Creation } from "@/data/types";
import { Reveal } from "@/components/ui/reveal";
import { CreationViewer } from "./creation-viewer";
import { DesignDeck } from "./design-deck";

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));
const pad = (n: number) => String(n).padStart(2, "0");
/** Degrés d'anneau par pixel glissé. */
const DEG_PER_PX = 0.34;

/** Version allégée (1400 px max) servie dans l'anneau : l'original reste réservé à la visionneuse. */
const cardSrc = (item: Creation) =>
  item.src.replace("/design/", "/design/card/");

/* ── Préférence « moins de mouvement » (rendu serveur = mouvement activé) ── */
const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";
function subscribeReduce(callback: () => void) {
  const mq = window.matchMedia(REDUCE_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}
function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReduce,
    () => window.matchMedia(REDUCE_QUERY).matches,
    () => false,
  );
}

/* ── Mobile : pile de cartes à la place de l'anneau 3D ── */
const MOBILE_QUERY = "(max-width: 767px)";
function subscribeMobile(callback: () => void) {
  const mq = window.matchMedia(MOBILE_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}
function useIsMobile() {
  return useSyncExternalStore(
    subscribeMobile,
    () => window.matchMedia(MOBILE_QUERY).matches,
    () => false,
  );
}

/* ── Taille d'un élément, suivie en continu ── */
function useElementSize<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize((prev) =>
        Math.abs(prev.w - width) < 1 && Math.abs(prev.h - height) < 1
          ? prev
          : { w: width, h: height },
      );
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return [ref, size] as const;
}

/* ── Géométrie de l'anneau ──
   Chaque visuel garde ses vraies proportions (carré, affiche, kakémono) :
   les angles sont répartis selon la largeur de chaque carte, de sorte que
   la circonférence de l'anneau = somme des largeurs + espaces. */
type Layout = {
  cardHeight: number;
  widths: number[];
  radius: number;
  angles: number[];
};

function computeLayout(items: Creation[], w: number, h: number): Layout {
  // Haut (consigne) et bas (légende) restent libres : l'anneau n'y passe jamais.
  const reserve = Math.min(300, h * 0.36);
  const cardHeight = clamp(Math.min(h - reserve, w * 0.74), 200, 620);
  const gap = cardHeight * 0.14;
  const widths = items.map((i) => (cardHeight * i.width) / i.height);
  const circumference = widths.reduce((sum, wd) => sum + wd + gap, 0);
  const radius = circumference / (2 * Math.PI);
  let cursor = 0;
  const centers = widths.map((wd) => {
    const c = cursor + wd / 2;
    cursor += wd + gap;
    return c;
  });
  const angles = centers.map(
    (c) => ((c - centers[0]) / radius) * (180 / Math.PI),
  );
  return { cardHeight, widths, radius, angles };
}

/* ──────────────────────────────────────────────────────────────── */

export function DesignCarousel() {
  const reduceMotion = usePrefersReducedMotion();
  const isMobile = useIsMobile();
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <div id="design" className="mt-40 md:mt-64">
      <div className="mx-auto max-w-[1500px] px-5 md:px-10">
        <Reveal>
          <p className="eyebrow mb-6 flex items-center gap-4">
            <span className="text-accent">{design.index}</span>
            <span aria-hidden="true" className="h-px w-10 bg-line" />
            <span>{design.label}</span>
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h3 className="display max-w-[16ch] text-[clamp(2.75rem,8vw,7rem)]">
            Créations <em className="text-accent">graphiques</em>.
          </h3>
        </Reveal>
        <Reveal delay={0.14}>
          <p className="mt-8 max-w-[52ch] leading-relaxed text-muted md:text-lg">
            {design.text}
          </p>
        </Reveal>
      </div>

      {reduceMotion ? (
        <FlatGallery onOpen={setOpen} />
      ) : isMobile ? (
        <DesignDeck onOpen={setOpen} viewerOpen={open !== null} />
      ) : (
        <Ring3D onOpen={setOpen} viewerOpen={open !== null} />
      )}

      <CreationViewer
        items={creations}
        index={open}
        onIndexChange={setOpen}
        onClose={close}
      />
    </div>
  );
}

/* ── Repli « mouvement réduit » : galerie horizontale simple, sans 3D ni épinglage ── */
function FlatGallery({ onOpen }: { onOpen: (index: number) => void }) {
  return (
    <ul
      aria-label="Créations graphiques"
      className="mt-16 flex snap-x gap-5 overflow-x-auto px-5 pb-6 md:px-10"
    >
      {creations.map((item, i) => (
        <li key={item.slug} className="shrink-0 snap-center">
          <button
            type="button"
            onClick={() => onOpen(i)}
            aria-label={`Agrandir : ${item.title}`}
            className="group block text-left"
          >
            <span
              className="relative block h-[56svh] overflow-hidden rounded-[4px]"
              style={{ aspectRatio: `${item.width} / ${item.height}` }}
            >
              <Image
                src={cardSrc(item)}
                alt={item.alt}
                fill
                unoptimized
                sizes="(min-width: 768px) 40vw, 80vw"
                className="object-cover"
              />
            </span>
            <span className="mt-4 block">
              <span className="display block text-2xl">{item.title}</span>
              <span className="text-sm text-muted">{item.caption}</span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

/* ── Carrousel 3D ── */
function Ring3D({
  onOpen,
  viewerOpen,
}: {
  onOpen: (index: number) => void;
  viewerOpen: boolean;
}) {
  const n = creations.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const [stageRef, size] = useElementSize<HTMLDivElement>();
  const near = useInView(trackRef, {
    once: true,
    margin: "700px 0px 700px 0px",
  });
  const [active, setActive] = useState(0);
  const [grabbing, setGrabbing] = useState(false);

  const layout = useMemo(
    () =>
      size.w > 0 && size.h > 0
        ? computeLayout(creations, size.w, size.h)
        : null,
    [size.w, size.h],
  );
  // La géométrie est relue par les fonctions de défilement (hors rendu) via cette référence.
  const layoutRef = useRef<Layout | null>(null);
  useEffect(() => {
    layoutRef.current = layout;
  }, [layout]);

  /* Défilement → légère rotation, sans jamais épingler ni retenir la page :
     le cadre traverse l'écran normalement et l'anneau tourne d'environ 140° pendant ce temps. */
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start end", "end start"],
  });
  const rawRotation = useTransform(scrollYProgress, (p) => (0.5 - p) * 140);
  /* Tours libres (glisser, flèches, clavier, pavé tactile) : s'ajoutent au défilement.
     L'anneau est cyclique, donc on peut tourner sans fin, de 11/11 vers 01/11 et inversement.
     Le défilement de la page, lui, n'est jamais retenu. */
  const spin = useMotionValue(0);
  const targetRotation = useTransform(
    [rawRotation, spin],
    ([r, s]: number[]) => r + s,
  );
  const rotation = useSpring(targetRotation, {
    stiffness: 110,
    damping: 28,
    mass: 0.6,
  });

  /* Souris → inclinaison douce de l'anneau */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 70, damping: 18 });
  const smy = useSpring(my, { stiffness: 70, damping: 18 });
  const ringRotateY = useTransform(
    [rotation, smx],
    ([r, t]: number[]) => r + t * 6,
  );
  const ringRotateX = useTransform(smy, (v) => -v * 4);

  /* Fond typographique en parallaxe */
  const wordX = useTransform(scrollYProgress, [0, 1], ["6%", "-42%"]);

  /* Visuel actuellement au premier plan */
  useMotionValueEvent(rotation, "change", (r) => {
    const l = layoutRef.current;
    if (!l) return;
    let best = 0;
    let bestDist = Infinity;
    l.angles.forEach((a, i) => {
      const d = Math.abs(((((a + r) % 360) + 540) % 360) - 180);
      if (d < bestDist) {
        bestDist = d;
        best = i;
      }
    });
    setActive((prev) => (prev === best ? prev : best));
  });

  /* Position d'anneau (en degrés) du visuel le plus proche d'un angle donné. */
  const nearestCardAngle = useCallback((total: number) => {
    const l = layoutRef.current;
    if (!l) return total;
    let best = total;
    let bestDist = Infinity;
    for (const a of l.angles) {
      const candidate = -a + 360 * Math.round((total + a) / 360);
      const dist = Math.abs(candidate - total);
      if (dist < bestDist) {
        bestDist = dist;
        best = candidate;
      }
    }
    return best;
  }, []);

  const settle = useCallback(
    (total: number) => spin.set(nearestCardAngle(total) - rawRotation.get()),
    [nearestCardAngle, rawRotation, spin],
  );

  /* Amène le visuel i au premier plan par le chemin le plus court (l'anneau boucle). */
  const goTo = useCallback(
    (i: number) => {
      const l = layoutRef.current;
      if (!l) return;
      const a = l.angles[((i % n) + n) % n];
      const total = rawRotation.get() + spin.get();
      spin.set(-a + 360 * Math.round((total + a) / 360) - rawRotation.get());
    },
    [n, rawRotation, spin],
  );

  /* Pavé tactile : un balayage horizontal fait tourner l'anneau (le vertical défile la page). */
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    let timer: number | undefined;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      spin.set(spin.get() - e.deltaX * DEG_PER_PX);
      window.clearTimeout(timer);
      timer = window.setTimeout(
        () => settle(rawRotation.get() + spin.get()),
        140,
      );
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      window.clearTimeout(timer);
    };
  }, [stageRef, spin, rawRotation, settle]);

  /* Glisser (souris ou doigt) : fait tourner l'anneau sans fin, puis aimante sur un visuel.
     La capture du pointeur ne démarre qu'après un vrai mouvement : un simple clic
     reste un clic sur la carte. */
  const drag = useRef<{
    id: number;
    startX: number;
    startY: number;
    lastX: number;
    lastT: number;
    velocity: number;
    captured: boolean;
  } | null>(null);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag.current = {
      id: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastT: e.timeStamp,
      velocity: 0,
      captured: false,
    };
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse") {
      const rect = e.currentTarget.getBoundingClientRect();
      mx.set(((e.clientX - rect.left) / rect.width) * 2 - 1);
      my.set(((e.clientY - rect.top) / rect.height) * 2 - 1);
    }
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    if (!d.captured) {
      const dx = e.clientX - d.startX;
      const dy = e.clientY - d.startY;
      if (Math.abs(dx) > 7 && Math.abs(dx) > Math.abs(dy)) {
        d.captured = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        setGrabbing(true);
      } else return;
    }
    const delta = e.clientX - d.lastX;
    const dt = Math.max(1, e.timeStamp - d.lastT);
    d.velocity = d.velocity * 0.7 + (delta / dt) * 0.3;
    d.lastX = e.clientX;
    d.lastT = e.timeStamp;
    spin.set(spin.get() + delta * DEG_PER_PX);
  };

  const endDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    if (d.captured) {
      // Élan, puis aimantation sur le visuel le plus proche.
      const inertia = clamp(d.velocity * 260 * DEG_PER_PX, -150, 150);
      settle(rawRotation.get() + spin.get() + inertia);
      setGrabbing(false);
    }
    drag.current = null;
  };

  const onPointerLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const onKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(active + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(active - 1);
    }
  };

  return (
    <div
      ref={trackRef}
      className="mx-auto mt-14 max-w-[1500px] px-5 md:mt-20 md:px-10"
    >
      <div
        ref={stageRef}
        role="group"
        aria-roledescription="carrousel"
        aria-label="Créations graphiques en 3D"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={onPointerLeave}
        onKeyDown={onKeyDown}
        className={`relative isolate h-[min(76svh,44rem)] min-h-[30rem] select-none overflow-hidden rounded-[6px] border border-line bg-ink-2/40 ${
          grabbing ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{ touchAction: "pan-y" }}
      >
        {/* Décor : mot géant en parallaxe + halo au sol */}
        <motion.span
          aria-hidden="true"
          style={{ x: wordX }}
          className="display pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 whitespace-nowrap text-[clamp(14rem,36vw,36rem)] italic leading-none text-paper/[0.05]"
        >
          Design graphique
        </motion.span>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[78%] h-[18%] w-[70%] -translate-x-1/2 bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--accent)_20%,transparent),transparent)] blur-2xl"
        />

        {/* Scène 3D */}
        {layout ? (
          <div
            className="absolute inset-0"
            style={{
              perspective: Math.max(1300, layout.radius * 2.3),
              perspectiveOrigin: "50% 50%",
            }}
          >
            <motion.div
              className="absolute left-1/2 top-1/2 size-0"
              style={{
                rotateY: ringRotateY,
                rotateX: ringRotateX,
                z: -layout.radius,
                transformStyle: "preserve-3d",
              }}
            >
              {creations.map((item, i) => (
                <Card
                  key={item.slug}
                  item={item}
                  index={i}
                  angle={layout.angles[i]}
                  width={layout.widths[i]}
                  height={layout.cardHeight}
                  radius={layout.radius}
                  rotation={rotation}
                  isActive={i === active}
                  eager={near}
                  onSelect={() => (i === active ? onOpen(i) : goTo(i))}
                />
              ))}
            </motion.div>
          </div>
        ) : null}

        {/* Légende du visuel au premier plan */}
        <div className="pointer-events-none absolute bottom-5 left-5 z-10 max-w-[min(calc(100vw-12rem),26rem)] md:bottom-7 md:left-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="display text-5xl italic leading-none text-accent md:text-6xl">
                {pad(active + 1)}
                <span className="ml-2 text-xl not-italic text-muted md:text-2xl">
                  / {pad(n)}
                </span>
              </p>
              <h4 className="display mt-3 text-3xl md:text-4xl">
                {creations[active].title}
              </h4>
              <p className="mt-1 text-sm text-muted">
                {creations[active].caption}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Commandes : précédent / suivant (clavier, souris, doigt) */}
        <div className="absolute bottom-5 right-5 z-10 flex items-center gap-3 md:bottom-7 md:right-8">
          <button
            type="button"
            onClick={() => goTo(active - 1)}
            aria-label="Création précédente"
            className="grid size-12 place-items-center rounded-full border border-line bg-ink/50 backdrop-blur transition-colors hover:border-paper"
          >
            <ArrowLeft aria-hidden="true" className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => goTo(active + 1)}
            aria-label="Création suivante"
            className="grid size-12 place-items-center rounded-full border border-line bg-ink/50 backdrop-blur transition-colors hover:border-paper"
          >
            <ArrowRight aria-hidden="true" className="size-5" />
          </button>
        </div>

        {/* Repères de progression + consigne */}
        <div className="pointer-events-none absolute inset-x-0 top-5 z-10 flex flex-col items-center gap-2.5 px-5 text-center md:top-6">
          <div aria-hidden="true" className="flex items-center gap-1.5">
            {creations.map((c, i) => (
              <span
                key={c.slug}
                className={`h-px transition-all duration-500 ${
                  i === active ? "w-8 bg-accent" : "w-3 bg-paper/30"
                }`}
              />
            ))}
          </div>
          {viewerOpen ? null : (
            <>
              <p className="eyebrow hidden sm:block">{design.hint}</p>
              <p className="eyebrow sm:hidden">{design.hintMobile}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ── Une carte de l'anneau ── */
type CardProps = {
  item: Creation;
  index: number;
  angle: number;
  width: number;
  height: number;
  radius: number;
  rotation: MotionValue<number>;
  isActive: boolean;
  eager: boolean;
  onSelect: () => void;
};

function Card({
  item,
  index,
  angle,
  width,
  height,
  radius,
  rotation,
  isActive,
  eager,
  onSelect,
}: CardProps) {
  // « Face au spectateur » : 1 au premier plan, 0 de profil.
  const facing = useTransform(rotation, (r) =>
    Math.cos(((angle + r) * Math.PI) / 180),
  );
  const opacity = useTransform(
    facing,
    (c) => 0.28 + 0.72 * Math.max(0, c) ** 2,
  );
  const scale = useTransform(facing, (c) => 1 + 0.07 * Math.max(0, c) ** 12);

  // Zoom à la souris sur la carte au premier plan : l'image se rapproche du curseur.
  const ox = useMotionValue(50);
  const oy = useMotionValue(50);
  const zoom = useSpring(1, { stiffness: 180, damping: 26 });
  const origin = useMotionTemplate`${ox}% ${oy}%`;
  const glare = useMotionTemplate`radial-gradient(circle at ${ox}% ${oy}%, rgb(255 255 255 / 0.22), transparent 55%)`;
  const glareOpacity = useSpring(0, { stiffness: 160, damping: 24 });

  const onMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse" || !isActive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    ox.set(((e.clientX - rect.left) / rect.width) * 100);
    oy.set(((e.clientY - rect.top) / rect.height) * 100);
    zoom.set(1.22);
    glareOpacity.set(1);
  };
  const onLeave = () => {
    zoom.set(1);
    glareOpacity.set(0);
  };

  return (
    <div
      className="absolute left-1/2 top-1/2"
      style={{
        width,
        height,
        marginLeft: -width / 2,
        marginTop: -height / 2,
        transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
        backfaceVisibility: "hidden",
      }}
    >
      <motion.button
        type="button"
        onClick={onSelect}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        tabIndex={isActive ? 0 : -1}
        aria-label={
          isActive
            ? `Agrandir : ${item.title}, ${item.caption}`
            : `Afficher : ${item.title}`
        }
        style={{ opacity, scale }}
        className={`relative block size-full overflow-hidden rounded-[4px] shadow-[0_40px_90px_-30px_rgb(0_0_0/0.65)] ${
          isActive ? "cursor-zoom-in" : "cursor-pointer"
        }`}
      >
        <motion.span
          className="absolute inset-0 block"
          style={{ scale: zoom, transformOrigin: origin }}
        >
          <Image
            src={cardSrc(item)}
            alt={isActive ? item.alt : ""}
            fill
            unoptimized
            sizes={`${Math.ceil(width * 1.5)}px`}
            loading={eager ? "eager" : "lazy"}
            draggable={false}
            className="object-cover"
          />
        </motion.span>
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: glare, opacity: glareOpacity }}
        />
        <span className="sr-only">
          {index + 1} sur {creations.length}
        </span>
      </motion.button>
    </div>
  );
}
