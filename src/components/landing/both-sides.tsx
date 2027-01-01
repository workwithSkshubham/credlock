"use client";

import { AnimatePresence, motion } from "motion/react";
import { type KeyboardEvent, useRef, useState } from "react";
import { LetterTile } from "@/components/motion/letter-tile";
import { sides } from "@/data/landing";

const ease = [0.22, 1, 0.36, 1] as const;

export function BothSides() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next = (active + 1) % sides.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section data-tone="paper" className="shell section-space">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="relative aspect-square w-full max-w-md overflow-hidden rounded-full lg:col-span-5 lg:max-w-none">
          <AnimatePresence initial={false}>
            <motion.div
              key={active}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={{ duration: 0.7, ease }}
              className="absolute inset-0"
            >
              <LetterTile
                letter={sides[active].title[0]}
                tone={active === 0 ? "blue" : "yellow"}
                className="size-full"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <h2 className="type-section">Fair on both sides</h2>
          <div
            role="tablist"
            aria-label="Choose a side"
            onKeyDown={onKeyDown}
            className="type-small mt-10 inline-flex rounded-full border border-hairline p-1 font-semibold"
          >
            {sides.map((side, i) => (
              <button
                key={side.title}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`side-tab-${i}`}
                aria-selected={i === active}
                aria-controls={`side-panel-${i}`}
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
                className={`relative min-h-11 cursor-pointer rounded-full px-6 transition-colors ${i === active ? "text-paper" : "text-ink"}`}
              >
                {i === active && (
                  <motion.span
                    layoutId="side-pill"
                    transition={{ duration: 0.45, ease }}
                    className="absolute inset-0 rounded-full bg-blue"
                  />
                )}
                <span className="relative">{side.title}</span>
              </button>
            ))}
          </div>
          {/* Both panels share one cell, so switching never changes the height. */}
          <div className="mt-8 grid">
            {sides.map((side, i) => (
              <div
                key={side.title}
                role="tabpanel"
                id={`side-panel-${i}`}
                aria-labelledby={`side-tab-${i}`}
                className={`col-start-1 row-start-1 transition-[opacity,visibility] duration-(--duration-hover) ${i === active ? "" : "invisible opacity-0"}`}
              >
                <ul className="border-b border-hairline">
                  {side.benefits.map((benefit) => (
                    <li key={benefit} className="border-t border-hairline py-5">
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
