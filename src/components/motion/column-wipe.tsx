"use client";

import { motion, type MotionValue, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const starts = [0.3, 0.05, 0.4, 0, 0.25, 0.12, 0.35, 0.18];

/** Blue columns retract at different speeds to hand over to the paper section. */
export function ColumnWipe() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  return (
    <div
      ref={ref}
      aria-hidden="true"
      data-tone="paper"
      className="flex h-[70svh] overflow-hidden motion-reduce:hidden"
    >
      {starts.map((start, i) => (
        <Column key={i} progress={scrollYProgress} start={start} />
      ))}
    </div>
  );
}

function Column({ progress, start }: { progress: MotionValue<number>; start: number }) {
  const scaleY = useTransform(progress, [0.1 + start * 0.5, 0.55 + start], [1, 0]);
  return <motion.span style={{ scaleY }} className="-mr-px h-full flex-1 origin-top bg-blue" />;
}
