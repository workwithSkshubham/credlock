"use client";

import { Clock, DoorOpen } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { LetterTile, type TileTone } from "@/components/motion/letter-tile";
import { categories, reasons } from "@/data/landing";

const reasonTones: TileTone[] = ["blue", "yellow", "steel", "blue"];
const sizes = [
  "w-[74vw] md:w-[38vw] lg:w-[34vw] self-end",
  "w-[62vw] md:w-[28vw] lg:w-[24vw] self-start",
  "w-[74vw] md:w-[34vw] lg:w-[30vw] self-center",
  "w-[62vw] md:w-[30vw] lg:w-[26vw] self-end",
];

export function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, (p) => -p * distance);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () => {
      // Next.js keeps the previous page mounted but hidden. Its width reads as
      // zero, and storing that would shift the page when the visitor comes back.
      if (track.scrollWidth === 0) return;
      setDistance(Math.max(0, track.scrollWidth - document.documentElement.clientWidth));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    observer.observe(document.documentElement);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="why"
      ref={sectionRef}
      data-tone="paper"
      className="relative -scroll-mt-24 motion-reduce:h-auto!"
      style={{ height: `calc(100svh + ${distance}px)` }}
    >
      <div className="sticky top-0 h-svh overflow-hidden motion-reduce:static motion-reduce:h-auto">
        <motion.div
          ref={trackRef}
          style={{ x }}
          className="flex h-full w-max items-center gap-[8vw] px-5 will-change-transform motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:transform-none! motion-reduce:py-32 md:gap-[6vw] md:px-10 xl:px-16"
        >
          <h2 className="type-section w-[80vw] shrink-0 md:w-[36vw]">Why CredLock</h2>
          {reasons.map((reason, i) => (
            <article key={reason.title} className={`shrink-0 pt-20 pb-6 ${sizes[i]}`}>
              <LetterTile
                letter={reason.letter}
                tone={reasonTones[i]}
                className="h-[44svh] w-full rounded-3xl"
              />
              <h3 className="type-title mt-5">{reason.title}</h3>
              <p className="mt-2 max-w-[38ch] text-base text-muted">{reason.text}</p>
            </article>
          ))}
          <h2 className="type-section w-[80vw] shrink-0 md:w-[40vw]">Starting with websites</h2>
          {categories.map((category, i) => {
            const Icon = category.open ? DoorOpen : Clock;
            return (
              <article key={category.title} className={`shrink-0 pt-20 pb-6 ${sizes[(i + 1) % 4]}`}>
                <LetterTile
                  letter={category.title[0]}
                  tone={category.open ? "yellow" : "blue"}
                  className={`h-[44svh] w-full rounded-3xl ${category.open ? "" : "opacity-45"}`}
                />
                <h3 className="type-title mt-5">{category.title}</h3>
                <p className="mt-2 flex items-center gap-2 text-base">
                  <Icon aria-hidden="true" className="size-4" />
                  {category.status}
                </p>
              </article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
