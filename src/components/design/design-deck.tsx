"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import {
  AnimatePresence,
  motion,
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

const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));
const pad = (n: number) => String(n).padStart(2, "0");
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const cardSrc = (item: Creation) =>
  item.src.replace("/design/", "/design/card/");

/** Écart signé, dans ]-n/2, n/2], entre une carte et la position courante de la pile (qui boucle). */
const wrap = (v: number, n: number) => {
  const m = (((v + n / 2) % n) + n) % n;
  return m - n / 2 || 0;
};

/* ── Emplacements de la pile ──
   d = 0 : carte du dessus. d = 1, 2, 3 : cartes derrière, un peu inclinées et décalées.
   d < 0 : carte qui part vers le bas. Les valeurs sont en largeur/hauteur de carte. */
type Slot = { x: number; y: number; r: number; s: number; o: number };
const BEHIND: Slot[] = [
  { x: 0, y: 0, r: 0, s: 1, o: 1 },
  { x: 0.11, y: -0.025, r: 6, s: 0.96, o: 0.62 },
  { x: 0.2, y: -0.05, r: 12, s: 0.92, o: 0.3 },
  { x: 0.26, y: -0.07, r: 17, s: 0.88, o: 0 },
];

function slotAt(d: number): Slot {
  if (d >= 3) return BEHIND[3];
  if (d >= 0) {
    const i = Math.floor(d);
    const t = d - i;
    const a = BEHIND[i];
    const b = BEHIND[i + 1];
    return {
      x: lerp(a.x, b.x, t),
      y: lerp(a.y, b.y, t),
      r: lerp(a.r, b.r, t),
      s: lerp(a.s, b.s, t),
      o: lerp(a.o, b.o, t),
    };
  }
  // Départ : la carte glisse vers le bas en s'inclinant légèrement, puis disparaît.
  const t = clamp(-d, 0, 1);
  return {
    x: 0.04 * t,
    y: 1.25 * t,
    r: -5 * t,
    s: 1 - 0.05 * t,
    o: 1 - t ** 3,
  };
}

export function DesignDeck({ onOpen }: { onOpen: (index: number) => void }) {
  const n = creations.length;
  const frameRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [active, setActive] = useState(0);
  const [grabbing, setGrabbing] = useState(false);

  useEffect(() => {
    const el = frameRef.current;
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

  /* Dimensions des cartes : chacune garde ses proportions dans une même boîte. */
  const box = useMemo(() => {
    if (size.w <= 0 || size.h <= 0) return null;
    return {
      maxW: size.w * 0.64,
      maxH: Math.max(180, size.h - 270),
    };
  }, [size.w, size.h]);

  /* Position de la pile = choix de l'utilisateur (glisser, flèches) + étapes données par le défilement.
     Le défilement fait « tourner » quelques cartes pendant que le cadre traverse l'écran,
     sans jamais épingler ni retenir la page. */
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });
  const base = useMotionValue(0);
  const scrollStep = useTransform(scrollYProgress, (p) =>
    Math.round((p - 0.5) * 5),
  );
  const target = useTransform([base, scrollStep], ([b, s]: number[]) => b + s);
  const pos = useSpring(target, { stiffness: 170, damping: 26, mass: 0.8 });

  useMotionValueEvent(pos, "change", (p) => {
    const i = ((Math.round(p) % n) + n) % n;
    setActive((prev) => (prev === i ? prev : i));
  });

  const go = useCallback(
    (delta: number) => base.set(Math.round(base.get()) + delta),
    [base],
  );

  /* Glisser horizontalement : la pile suit le doigt. Le glissement vertical reste celui de la page. */
  const drag = useRef<{
    id: number;
    startX: number;
    startY: number;
    lastX: number;
    lastT: number;
    velocity: number;
    startBase: number;
    captured: boolean;
  } | null>(null);
  const pxPerCard = Math.max(120, (box?.maxW ?? 240) * 0.9);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    drag.current = {
      id: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastT: e.timeStamp,
      velocity: 0,
      startBase: base.get(),
      captured: false,
    };
  };
  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    if (!d.captured) {
      const dx = e.clientX - d.startX;
      const dy = e.clientY - d.startY;
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
        d.captured = true;
        e.currentTarget.setPointerCapture(e.pointerId);
        setGrabbing(true);
      } else return;
    }
    const dt = Math.max(1, e.timeStamp - d.lastT);
    d.velocity = d.velocity * 0.7 + ((e.clientX - d.lastX) / dt) * 0.3;
    d.lastX = e.clientX;
    d.lastT = e.timeStamp;
    base.set(d.startBase - (e.clientX - d.startX) / pxPerCard);
  };
  const endDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    if (d.captured) {
      base.set(Math.round(base.get() - clamp(d.velocity / 1.1, -1.4, 1.4)));
      setGrabbing(false);
    }
    drag.current = null;
  };

  const onKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      go(1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      go(-1);
    }
  };

  return (
    <div className="mx-auto mt-14 max-w-[1500px] px-5 md:px-10">
      <div
        ref={frameRef}
        role="group"
        aria-roledescription="carrousel"
        aria-label="Créations graphiques"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={onKeyDown}
        className={`relative h-[min(78svh,40rem)] min-h-[30rem] select-none overflow-hidden rounded-[6px] border border-line bg-ink-2/40 ${
          grabbing ? "cursor-grabbing" : ""
        }`}
        style={{ touchAction: "pan-y" }}
      >
        {box
          ? creations.map((item, i) => (
              <DeckCard
                key={item.slug}
                item={item}
                index={i}
                n={n}
                pos={pos}
                maxW={box.maxW}
                maxH={box.maxH}
                frameH={size.h}
                isActive={i === active}
                onOpen={() => onOpen(i)}
              />
            ))
          : null}

        {/* Repères + consigne */}
        <div className="pointer-events-none absolute inset-x-0 top-5 z-[100] flex flex-col items-center gap-2.5 px-5 text-center">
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
          <p className="eyebrow">{design.hintMobile}</p>
        </div>

        {/* Légende */}
        <div className="pointer-events-none absolute bottom-5 left-5 z-[100] max-w-[min(calc(100vw-12rem),26rem)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="display text-5xl italic leading-none text-accent">
                {pad(active + 1)}
                <span className="ml-2 text-xl not-italic text-muted">
                  / {pad(n)}
                </span>
              </p>
              <h4 className="display mt-3 text-3xl">
                {creations[active].title}
              </h4>
              <p className="mt-1 text-sm text-muted">
                {creations[active].caption}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Précédent / suivant (la pile boucle) */}
        <div className="absolute bottom-5 right-5 z-[100] flex items-center gap-3">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Création précédente"
            className="grid size-12 place-items-center rounded-full border border-line bg-ink/50 backdrop-blur transition-colors hover:border-paper"
          >
            <ArrowLeft aria-hidden="true" className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Création suivante"
            className="grid size-12 place-items-center rounded-full border border-line bg-ink/50 backdrop-blur transition-colors hover:border-paper"
          >
            <ArrowRight aria-hidden="true" className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Une carte de la pile + son halo coloré ── */
type DeckCardProps = {
  item: Creation;
  index: number;
  n: number;
  pos: MotionValue<number>;
  maxW: number;
  maxH: number;
  frameH: number;
  isActive: boolean;
  onOpen: () => void;
};

function DeckCard({
  item,
  index,
  n,
  pos,
  maxW,
  maxH,
  frameH,
  isActive,
  onOpen,
}: DeckCardProps) {
  const aspect = item.width / item.height;
  const width = Math.min(maxW, maxH * aspect);
  const height = width / aspect;

  const d = useTransform(pos, (p) => wrap(index - p, n));
  const x = useTransform(d, (v) => slotAt(v).x * width);
  const y = useTransform(d, (v) => {
    const s = slotAt(v);
    return v < 0 ? s.y * (frameH * 0.6) : s.y * height;
  });
  const rotate = useTransform(d, (v) => slotAt(v).r);
  const scale = useTransform(d, (v) => slotAt(v).s);
  const opacity = useTransform(d, (v) => slotAt(v).o);
  const zIndex = useTransform(d, (v) =>
    v <= 0 ? 60 : Math.max(1, 50 - Math.round(v * 10)),
  );
  // Les cartes derrière sont assombries ; la carte du dessus est pleinement lumineuse.
  const dim = useTransform(d, (v) => clamp(Math.abs(v), 0, 1) * 0.55);
  // Halo de la couleur du visuel, fondu enchaîné d'une carte à l'autre.
  const glow = useTransform(d, (v) => clamp(1 - Math.abs(v), 0, 1));

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 rounded-full blur-3xl"
        style={{
          width: width * 1.9,
          height: width * 1.9,
          marginLeft: (-width * 1.9) / 2,
          marginTop: (-width * 1.9) / 2 - 20,
          opacity: glow,
          background: `radial-gradient(closest-side, color-mix(in srgb, ${item.tint} 55%, transparent), transparent)`,
        }}
      />
      <motion.button
        type="button"
        onClick={onOpen}
        tabIndex={isActive ? 0 : -1}
        aria-hidden={isActive ? undefined : true}
        aria-label={`Agrandir : ${item.title}, ${item.caption}`}
        style={{
          width,
          height,
          marginLeft: -width / 2,
          marginTop: -height / 2 - 20,
          x,
          y,
          rotate,
          scale,
          opacity,
          zIndex,
          pointerEvents: isActive ? "auto" : "none",
        }}
        className="absolute left-1/2 top-1/2 block overflow-hidden rounded-[10px] border border-white/10 shadow-[0_30px_70px_-25px_rgb(0_0_0/0.7)]"
      >
        <Image
          src={cardSrc(item)}
          alt={isActive ? item.alt : ""}
          fill
          unoptimized
          sizes={`${Math.ceil(width * 1.5)}px`}
          loading="eager"
          draggable={false}
          className="object-cover"
        />
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-black"
          style={{ opacity: dim }}
        />
      </motion.button>
    </>
  );
}
