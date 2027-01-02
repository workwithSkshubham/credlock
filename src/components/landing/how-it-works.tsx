"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { LetterTile, type TileTone } from "@/components/motion/letter-tile";
import { steppedProgress } from "@/components/motion/math";
import { steps } from "@/data/landing";

const tones: TileTone[] = ["paper", "yellow", "steel", "paper", "yellow"];

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const render = useCallback(() => {
    const position = steppedProgress(scrollYProgress.get(), steps.length);
    const narrow = window.innerWidth < 768;
    const spread = narrow ? window.innerWidth * 0.8 : Math.min(620, window.innerWidth * 0.42);
    const rise = window.innerHeight * 0.62;

    steps.forEach((_, i) => {
      const offset = i - position;
      const turn = offset * 60;
      const radians = (turn * Math.PI) / 180;
      const panel = panelRefs.current[i];
      if (panel) {
        const opacity = Math.max(0, 1 - Math.abs(offset) * 0.55);
        panel.style.opacity = opacity.toFixed(3);
        panel.style.visibility = opacity < 0.01 ? "hidden" : "visible";
        panel.style.transform = `translate3d(${(Math.sin(radians) * spread).toFixed(1)}px,${(offset * rise).toFixed(1)}px,${((Math.cos(radians) - 1) * spread).toFixed(1)}px) rotateY(${turn.toFixed(2)}deg)`;
      }
      const word = wordRefs.current[i];
      if (word) word.style.transform = `translate3d(0,${(offset * 110).toFixed(2)}%,0)`;
    });
  }, [scrollYProgress]);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    render();
    setActive(Math.round(steppedProgress(progress, steps.length)));
  });
  useEffect(() => {
    render();
    window.addEventListener("resize", render);
    return () => window.removeEventListener("resize", render);
  }, [render]);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      data-tone="blue"
      className="on-blue relative h-[600svh] -scroll-mt-24 bg-ink text-paper motion-reduce:h-auto"
    >
      <h2 className="sr-only motion-reduce:not-sr-only">
        <span className="type-section shell block motion-reduce:pt-32">How it works</span>
      </h2>

      {/* The full text, for screen readers and for reduced motion. */}
      <ol className="sr-only motion-reduce:not-sr-only">
        {steps.map((step) => (
          <li key={step.title} className="shell py-8">
            <h3 className="type-section">{step.title}</h3>
            <p className="mt-3 max-w-[44ch] text-on-blue-muted">{step.text}</p>
          </li>
        ))}
      </ol>

      <div
        aria-hidden="true"
        className="sticky top-0 h-svh overflow-hidden motion-reduce:hidden"
      >
        <div className="absolute inset-0 perspective-[1400px]">
          <div className="absolute top-[36%] left-1/2 transform-3d md:top-1/2 md:left-[64%]">
            {steps.map((step, i) => (
              <div
                key={step.title}
                ref={(el) => {
                  panelRefs.current[i] = el;
                }}
                className="absolute top-0 left-0 -translate-1/2 will-change-transform"
              >
                <LetterTile
                  letter={step.title[0]}
                  tone={tones[i]}
                  className="h-[38svh] w-[30svh] rounded-3xl md:h-[64svh] md:w-[50svh]"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="shell relative flex h-full flex-col justify-end pb-8 md:justify-between md:pt-28 md:pb-10">
          <div className="hidden items-start justify-between md:flex">
            <p className="type-title font-display font-semibold">How it works</p>
            <ol className="type-small hidden shrink-0 md:block">
              {steps.map((step, i) => (
                <li
                  key={step.title}
                  className={`flex items-center gap-3 py-0.5 ${i === active ? "font-semibold" : "text-on-blue-muted"}`}
                >
                  <span
                    className={`h-0.5 w-6 origin-left rounded-full bg-yellow transition-transform duration-(--duration-hover) ${i === active ? "" : "scale-x-0"}`}
                  />
                  {step.title}
                </li>
              ))}
            </ol>
          </div>
          <div className="relative h-[1.15em] w-full overflow-hidden font-display text-[clamp(56px,11vw,170px)] leading-[1.1] font-semibold tracking-[-0.04em] md:w-[62%]">
            {steps.map((step, i) => (
              <span
                key={step.title}
                ref={(el) => {
                  wordRefs.current[i] = el;
                }}
                className="absolute inset-x-0 top-0 will-change-transform"
              >
                {step.title}
              </span>
            ))}
          </div>
          <div className="mt-4">
            <div className="grid max-w-[40ch]">
              {steps.map((step, i) => (
                <p
                  key={step.title}
                  className={`col-start-1 row-start-1 text-base transition-opacity duration-(--duration-hover) ${i === active ? "" : "opacity-0"}`}
                >
                  {step.text}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
