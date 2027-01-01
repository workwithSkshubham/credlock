"use client";

import { Lock, LockOpen } from "lucide-react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { clamp01, mix, steppedProgress } from "@/components/motion/math";
import { formatRupees } from "@/lib/format";

const WIDTH = 1200;
const HEIGHT = 480;
const CURVE = "M90 390 C 230 390 290 130 430 130 S 640 330 780 330 S 980 70 1110 70";

// Stops sit where the curve's segments join.
const stops = [
  { label: "Funded", x: 90, y: 390, text: "The client has funded the milestone. Work can start." },
  { label: "Submitted", x: 430, y: 130, text: "The freelancer has handed in the work for review." },
  { label: "Approved", x: 780, y: 330, text: "The client is happy with it. Nothing else to do." },
  { label: "Paid", x: 1110, y: 70, text: "The payment for this milestone is released." },
];

export function Route() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const markerRef = useRef<HTMLDivElement>(null);
  const lengths = useRef<number[]>([]);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const render = useCallback(() => {
    const path = pathRef.current;
    const frame = frameRef.current;
    const sheet = sheetRef.current;
    const marker = markerRef.current;
    if (!path || !frame || !sheet || !marker) return;

    if (lengths.current.length === 0) lengths.current = measureStops(path);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const position = reduced ? 3 : steppedProgress(scrollYProgress.get(), stops.length);
    const from = Math.min(stops.length - 2, Math.floor(position));
    const length = mix(lengths.current[from], lengths.current[from + 1], position - from);
    const total = lengths.current[stops.length - 1];
    const point = path.getPointAtLength(length);

    path.style.strokeDashoffset = String(1 - length / total);
    const scale = sheet.offsetWidth / WIDTH;
    marker.style.transform = `translate3d(${point.x * scale}px,${point.y * scale}px,0)`;

    // On narrow screens the sheet is wider than its frame, so follow the marker.
    const overflow = sheet.offsetWidth - frame.offsetWidth;
    const shift =
      overflow > 0 ? clamp01((point.x * scale - frame.offsetWidth / 2) / overflow) * overflow : 0;
    sheet.style.transform = `translate3d(${-shift}px,0,0)`;
    setActive(Math.floor(position + 0.02));
  }, [scrollYProgress]);

  useMotionValueEvent(scrollYProgress, "change", render);
  useEffect(() => {
    render();
    window.addEventListener("resize", render);
    return () => window.removeEventListener("resize", render);
  }, [render]);

  const paid = active === stops.length - 1;
  const Icon = paid ? LockOpen : Lock;

  return (
    <section
      ref={sectionRef}
      data-tone="paper"
      className="relative h-[420svh] motion-reduce:h-auto"
    >
      <div className="sticky top-0 flex h-svh flex-col justify-between gap-6 overflow-hidden pt-24 pb-8 motion-reduce:static md:pt-28 md:pb-10">
        <div className="shell flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <h2 className="type-section max-w-[12ch]">From locked to paid</h2>
          <p className="type-title font-display font-semibold tabular-nums">
            {formatRupees(10000)} <span className="type-small font-sans text-muted">demo milestone</span>
          </p>
        </div>

        <div className="shell">
          <div ref={frameRef} aria-hidden="true">
            <div
              ref={sheetRef}
              className="relative w-full min-w-[860px] will-change-transform"
              style={{ maxWidth: `min(100%, calc(52svh * ${WIDTH / HEIGHT}))` }}
            >
              <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="block w-full overflow-visible">
                <path
                  d={CURVE}
                  fill="none"
                  strokeWidth="2"
                  strokeDasharray="2 10"
                  strokeLinecap="round"
                  className="stroke-ink/40"
                />
                <path
                  ref={pathRef}
                  d={CURVE}
                  fill="none"
                  strokeWidth="5"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray="1"
                  strokeDashoffset="1"
                  className="stroke-blue"
                />
                {stops.map((stop, i) => (
                  <g key={stop.label}>
                    <circle
                      cx={stop.x}
                      cy={stop.y}
                      r="9"
                      strokeWidth="3"
                      className={`stroke-blue transition-[fill] ${i <= active ? "fill-blue" : "fill-paper"}`}
                    />
                    <text
                      x={stop.x}
                      y={stop.y + 62}
                      textAnchor={i === 0 ? "start" : i === stops.length - 1 ? "end" : "middle"}
                      dx={i === 0 ? -30 : i === stops.length - 1 ? 30 : 0}
                      className={`font-display text-[26px] font-semibold transition-opacity duration-(--duration-hover) ${i <= active ? "fill-ink" : "fill-ink opacity-40"}`}
                    >
                      {stop.label}
                    </text>
                  </g>
                ))}
              </svg>
              <div ref={markerRef} className="absolute top-0 left-0 will-change-transform">
                <span className="grid size-14 -translate-1/2 place-items-center rounded-full bg-yellow">
                  <Icon className="size-6" />
                </span>
              </div>
            </div>
          </div>
        </div>

        <ol className="shell grid motion-reduce:gap-4">
          {stops.map((stop, i) => (
            <li
              key={stop.label}
              className={`col-start-1 row-start-1 transition-opacity duration-(--duration-hover) motion-reduce:row-start-auto motion-reduce:opacity-100 ${i === active ? "" : "opacity-0"}`}
            >
              <h3 className="type-title">{stop.label}</h3>
              <p className="mt-2 max-w-[44ch] text-base text-muted">{stop.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Finds how far along the curve each stop sits. The curve only moves right. */
function measureStops(path: SVGPathElement) {
  const total = path.getTotalLength();
  return stops.map((stop, i) => {
    if (i === 0) return 0;
    if (i === stops.length - 1) return total;
    let low = 0;
    let high = total;
    for (let step = 0; step < 20; step++) {
      const middle = (low + high) / 2;
      if (path.getPointAtLength(middle).x < stop.x) low = middle;
      else high = middle;
    }
    return low;
  });
}
