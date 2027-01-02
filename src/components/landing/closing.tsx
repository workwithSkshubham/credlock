"use client";

import { motion, type MotionValue, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { PillLink } from "@/components/layout/pill-link";

const letters = "CREDLOCK".split("");

/** Sits still behind the page, which lifts away like a curtain to show it. */
export function Closing() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });

  return (
    <>
      {/* Marks the page's trailing edge; a sticky footer cannot be measured itself. */}
      <div ref={ref} aria-hidden="true" />
      <footer
        data-tone="blue"
        className="on-blue sticky bottom-0 flex min-h-svh flex-col justify-between gap-12 overflow-hidden bg-ink pt-28 text-paper"
      >
        <div className="shell">
          <h2 className="type-closing max-w-[11ch]">Start your first milestone</h2>
          <div className="mt-10">
            <PillLink href="/home" tone="amber">
              Post a project
            </PillLink>
          </div>
        </div>
        <div className="shell">
          <div
            aria-hidden="true"
            className="flex justify-between overflow-hidden font-display text-[14vw] leading-[0.85] font-bold text-yellow xl:text-[min(14vw,200px)]"
          >
            {letters.map((letter, i) => (
              <RisingLetter key={i} progress={scrollYProgress} index={i}>
                {letter}
              </RisingLetter>
            ))}
          </div>
          <div className="type-small mt-6 flex flex-col gap-2 border-t border-on-blue-hairline py-6 text-on-blue-muted md:flex-row md:justify-between">
            <p>CredLock Technologies</p>
            <p>Prototype: no real payments</p>
          </div>
        </div>
      </footer>
    </>
  );
}

function RisingLetter({
  children,
  progress,
  index,
}: {
  children: string;
  progress: MotionValue<number>;
  index: number;
}) {
  const start = 0.1 + index * 0.04;
  const y = useTransform(progress, [start, start + 0.3], ["105%", "0%"]);
  return (
    <motion.span style={{ y }} className="inline-block motion-reduce:transform-none!">
      {children}
    </motion.span>
  );
}
