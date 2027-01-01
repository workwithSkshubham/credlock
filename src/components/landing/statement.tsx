"use client";

import { motion, type MotionValue, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { CLIENT_FEE_PERCENT, FREELANCER_FEE_PERCENT } from "@/lib/fees";

const words =
  "Money is locked before work starts. It moves only when the work is approved.".split(" ");

const facts = [
  { value: "3", text: "Matched freelancers for each project. You pick one." },
  { value: "1", text: "Milestone funded at a time, not the whole project." },
  {
    value: `${CLIENT_FEE_PERCENT}% + ${FREELANCER_FEE_PERCENT}%`,
    text: "Proposed client and freelancer fees.",
  },
];

export function Statement() {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });

  return (
    <section data-tone="paper" className="shell section-space overflow-x-clip">
      <h2 ref={ref} className="type-statement max-w-[22ch] lg:ml-[25%]">
        <span className="sr-only">{words.join(" ")}</span>
        <span aria-hidden="true">
          {words.map((word, i) => (
            <Word key={i} progress={scrollYProgress} index={i}>
              {word}
            </Word>
          ))}
        </span>
      </h2>

      <dl className="mt-[clamp(5rem,10vw,10rem)] border-b border-hairline lg:ml-[25%]">
        {facts.map((fact) => (
          <div
            key={fact.value}
            className="group grid gap-x-8 gap-y-2 border-t border-hairline py-6 transition-colors duration-(--duration-hover) hover:bg-yellow md:grid-cols-2 md:items-center md:px-6"
          >
            <dt className="type-section font-display font-semibold tabular-nums">{fact.value}</dt>
            <dd className="max-w-[34ch] text-base">{fact.text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Word({
  children,
  progress,
  index,
}: {
  children: string;
  progress: MotionValue<number>;
  index: number;
}) {
  const start = (index / words.length) * 0.8;
  const opacity = useTransform(progress, [start, start + 0.2], [0.18, 1]);
  const x = useTransform(progress, [start, start + 0.2], [36, 0]);
  return (
    <>
      <motion.span
        style={{ opacity, x }}
        className="inline-block motion-reduce:transform-none! motion-reduce:opacity-100!"
      >
        {children}
      </motion.span>{" "}
    </>
  );
}
