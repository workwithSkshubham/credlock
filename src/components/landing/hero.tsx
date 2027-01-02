"use client";

import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useCallback, useEffect, useRef } from "react";
import { PillLink } from "@/components/layout/pill-link";
import { LetterTile, type TileTone } from "@/components/motion/letter-tile";
import { clamp01, mix, smoothstep } from "@/components/motion/math";

const WORD = "CREDLOCK";
const ROWS = 3;
const COLUMNS = 16;
const PERSPECTIVE = 1000;
const WALL_RADIUS = 950;
const tileTones: TileTone[] = ["paper", "outline", "yellow", "outline", "paper", "steel", "outline"];

const tiles = Array.from({ length: ROWS * COLUMNS }, (_, i) => ({
  letter: WORD[i % WORD.length],
  tone: tileTones[i % tileTones.length],
  // Tunnel: golden-angle spiral running away from the viewer.
  angle: i * 2.4,
  radius: 300 + (i % 5) * 75,
  depth: 250 - i * 75,
  // Wall: a ring of three rows with the viewer standing inside it.
  row: (i % ROWS) - 1,
  theta: (Math.floor(i / ROWS) / COLUMNS) * Math.PI * 2,
}));

interface Zone {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

const extrusion = Array.from({ length: 9 }, (_, i) => i);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const tileRefs = useRef<(HTMLDivElement | null)[]>([]);
  const stageRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  // Areas holding text, relative to the tiles' centre. Tiles fade out around them.
  const zones = useRef<Zone[]>([]);
  const reduced = useReducedMotion();
  const entrance = useMotionValue(0);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const render = useCallback(() => {
    // With reduced motion the section is one screen tall and holds its first frame.
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const p = still ? 0 : scrollYProgress.get();
    const arrive = entrance.get();
    const unit = Math.min(1, Math.max(0.5, window.innerWidth / 1440));
    const narrow = window.innerWidth < 768;
    const halfWidth = narrow ? 48 : 72;
    const halfHeight = narrow ? 64 : 96;
    const rowGap = narrow ? 480 : 320 / unit;
    const copyPresence = 1 - smoothstep(0.08, 0.26, p);
    const wordPresence = smoothstep(0.3, 0.42, p);
    const toWall = smoothstep(0.2, 0.55, p);
    const travel = p * 2200 - (1 - arrive) * 1400;
    const spin = p * 2.2;

    tiles.forEach((tile, i) => {
      const el = tileRefs.current[i];
      if (!el) return;
      const angle = tile.angle + p * 1.5 - (1 - arrive) * 0.8;
      const theta = tile.theta + spin;

      const x = mix(Math.cos(angle) * tile.radius * 1.25 + (narrow ? 0 : 260), Math.sin(theta) * WALL_RADIUS, toWall);
      const y = mix(Math.sin(angle) * tile.radius * 0.8, tile.row * rowGap, toWall);
      const z = mix(tile.depth + travel, -Math.cos(theta) * WALL_RADIUS, toWall);
      const turnY = mix(Math.cos(angle) * -35, 0, toWall);
      // Wrapped to -180..180 so tiles take the short way round.
      const wallTurn = -Math.atan2(Math.sin(theta), Math.cos(theta)) * (180 / Math.PI) * toWall;
      const turnZ = mix(Math.sin(angle * 3) * 22, 0, toWall);

      // Fade out before reaching the camera, and fade in from the distance.
      const near = 1 - smoothstep(250, 620, z);
      const far = smoothstep(-3400, -1500, z);
      let opacity = near * far * clamp01(arrive * 1.5);

      if (copyPresence > 0 && z < PERSPECTIVE) {
        const scale = PERSPECTIVE / (PERSPECTIVE - z);
        let clear = 1;
        for (const zone of zones.current) {
          const dx = Math.max(zone.left - x * unit * scale, x * unit * scale - zone.right);
          const dy = Math.max(zone.top - y * unit * scale, y * unit * scale - zone.bottom);
          // Gap between tile and text; either axis being clear is enough.
          const gap = Math.max(dx - halfWidth * 1.2 * scale, dy - halfHeight * 1.2 * scale);
          clear = Math.min(clear, smoothstep(-10, 40, gap));
        }
        opacity *= mix(1, clear, copyPresence);
      }
      // The middle row makes way for the wordmark.
      if (tile.row === 0) opacity *= 1 - wordPresence;

      const order = String(Math.round(z / 40) + 200);
      if (el.style.zIndex !== order) el.style.zIndex = order;
      el.style.opacity = opacity.toFixed(3);
      el.style.visibility = opacity < 0.01 ? "hidden" : "visible";
      el.style.transform = `translate3d(${(x * unit).toFixed(1)}px,${(y * unit).toFixed(1)}px,${z.toFixed(1)}px) rotateY(${(turnY + wallTurn).toFixed(2)}deg) rotateZ(${turnZ.toFixed(2)}deg)`;
    });
  }, [entrance, scrollYProgress]);

  useMotionValueEvent(scrollYProgress, "change", render);
  useMotionValueEvent(entrance, "change", render);

  useEffect(() => {
    if (reduced) {
      entrance.jump(1);
      render();
      return;
    }
    const controls = animate(entrance, 1, { duration: 1.6, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [entrance, reduced, render]);

  useEffect(() => {
    const measure = () => {
      const stage = stageRef.current?.getBoundingClientRect();
      const copy = copyRef.current;
      if (!stage || !copy) return;
      // Undo the copy's own scroll offset so zones describe its resting place.
      const shift = new DOMMatrix(getComputedStyle(copy).transform).m42;
      zones.current = [...copy.querySelectorAll("[data-clear]")].map((el) => {
        const rect = el.getBoundingClientRect();
        return {
          left: rect.left - stage.left,
          right: rect.right - stage.left,
          top: rect.top - shift - stage.top,
          bottom: rect.bottom - shift - stage.top,
        };
      });
      // The header strip.
      zones.current.push({ left: -9999, right: 9999, top: -9999, bottom: 72 - window.innerHeight / 2 });
      render();
    };
    measure();
    document.fonts.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [render]);

  const copyOpacity = useTransform(scrollYProgress, [0.08, 0.26], [1, 0]);
  const copyY = useTransform(scrollYProgress, [0.08, 0.26], [0, -80]);
  // Fully faded copy must not stay clickable or focusable.
  const copyVisibility = useTransform(copyOpacity, (o) => (o < 0.02 ? "hidden" : "visible"));
  const wordOpacity = useTransform(scrollYProgress, [0.34, 0.5], [0, 1]);
  const wordTurn = useTransform(scrollYProgress, [0.34, 0.85], [-75, 0]);
  const wordScale = useTransform(scrollYProgress, [0.34, 0.85], [0.6, 1]);

  return (
    <section
      ref={sectionRef}
      data-tone="blue"
      className="on-blue relative h-[420svh] bg-ink text-paper motion-reduce:h-svh"
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0"
        >
          <div ref={stageRef}
            // Perspective without a shared 3D space: sorting 48 overlapping tiles
            // against each other stutters, so depth order is set by z-index.
            style={{ perspective: PERSPECTIVE }}
            className="absolute top-1/2 left-1/2">
            {tiles.map((tile, i) => (
              <div
                key={i}
                ref={(el) => {
                  tileRefs.current[i] = el;
                }}
                className="absolute -top-16 -left-12 opacity-0 will-change-transform md:-top-24 md:-left-18"
              >
                <LetterTile
                  letter={tile.letter}
                  tone={tile.tone}
                  className="h-32 w-24 rounded-lg md:h-48 md:w-36"
                />
              </div>
            ))}
          </div>
        </div>

        <motion.div
          aria-hidden="true"
          style={{ opacity: wordOpacity, perspective: PERSPECTIVE }}
          className="absolute inset-0 grid place-items-center motion-reduce:hidden"
        >
          <motion.div
            style={{ rotateY: wordTurn, scale: wordScale }}
            className="grid font-display text-[clamp(64px,16vw,250px)] leading-none font-bold tracking-tight transform-3d"
          >
            {extrusion.map((layer) => (
              <span
                key={layer}
                className={`col-start-1 row-start-1 ${layer === extrusion.length - 1 ? "text-yellow" : "text-steel"}`}
                style={{ transform: `translateZ(${(layer - extrusion.length) * 5}px)` }}
              >
                Credlock
              </span>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          ref={copyRef}
          style={{ opacity: copyOpacity, y: copyY, visibility: copyVisibility }}
          className="shell relative flex h-full flex-col justify-between pt-28 pb-10 motion-reduce:visible! motion-reduce:transform-none! motion-reduce:opacity-100! md:pt-[20svh]"
        >
          <h1 className="type-hero">
            <span data-clear className="block w-fit">Work with confidence.</span>
            <span data-clear className="block w-fit">Get paid with certainty.</span>
          </h1>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <p data-clear className="max-w-[32ch]">
              A freelancing marketplace where every milestone is funded before the work starts.
            </p>
            <div data-clear className="flex w-fit shrink-0 flex-wrap gap-3">
              <PillLink href="/home" tone="amber">
                Post a project
              </PillLink>
              <PillLink href="/home" tone="paper">
                Find work
              </PillLink>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
