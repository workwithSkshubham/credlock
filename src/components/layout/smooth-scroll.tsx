"use client";

import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

const SCROLL_KEYS = new Set(["Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown", " "]);

export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const shownPath = useRef(pathname);
  const positions = useRef(new Map<string, number>());
  const returning = useRef(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const sync = () => {
      lenisRef.current?.destroy();
      lenisRef.current = reduced.matches
        ? null
        : new Lenis({
            lerp: 0.12,
            wheelMultiplier: 0.9,
            autoRaf: true,
          });
    };

    sync();
    reduced.addEventListener("change", sync);
    return () => {
      reduced.removeEventListener("change", sync);
      lenisRef.current?.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Lenis keeps steering for a second or two after a wheel scroll looks finished,
  // and undoes any other scrolling meanwhile. Hand over as soon as the visitor
  // uses the keyboard or scrollbar, or something else moves the page.
  useEffect(() => {
    const release = () => {
      if (lenisRef.current?.isScrolling === "smooth") lenisRef.current.reset();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (SCROLL_KEYS.has(event.key)) release();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.clientX >= document.documentElement.clientWidth) release();
    };
    const onScroll = () => {
      const lenis = lenisRef.current;
      if (lenis && Math.abs(window.scrollY - lenis.animatedScroll) > 4) release();
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Remember where each page was left, for the back and forward buttons.
  useEffect(() => {
    const onScroll = () => positions.current.set(shownPath.current, window.scrollY);
    const onPopState = () => {
      returning.current = true;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("popstate", onPopState);
    };
  }, []);

  // Drop leftover momentum on navigation, let Next.js place the new page, then
  // resume from wherever it landed. Otherwise Lenis drags the new page along.
  useLayoutEffect(() => {
    if (shownPath.current === pathname) return;
    shownPath.current = pathname;
    // Going back to "/#fees" would jump to the hash, not to where they were.
    const saved = returning.current ? positions.current.get(pathname) : undefined;
    returning.current = false;

    lenisRef.current?.stop();
    const frame = requestAnimationFrame(() => {
      if (saved !== undefined) window.scrollTo(0, saved);
      lenisRef.current?.start();
    });
    return () => {
      cancelAnimationFrame(frame);
      lenisRef.current?.start();
    };
  }, [pathname]);

  return null;
}
