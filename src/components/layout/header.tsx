"use client";

import { X } from "lucide-react";
import { useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Logo } from "./logo";

const links = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#why", label: "Why CredLock" },
  { href: "/#fees", label: "Fees" },
  { href: "/#faq", label: "FAQ" },
];

export function Header() {
  const menuRef = useRef<HTMLDialogElement>(null);
  const [hidden, setHidden] = useState(false);
  const [onBlue, setOnBlue] = useState(true);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => {
    const delta = y - (scrollY.getPrevious() ?? 0);
    if (y <= 200) setHidden(false);
    else if (Math.abs(delta) > 2) setHidden(delta > 0);
  });

  // Match the header's colour to whichever section is passing beneath it.
  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>("[data-tone]")];
    const beneath = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) beneath.add(entry.target);
          else beneath.delete(entry.target);
        }
        // Earlier sections cover later ones, so the first match is on top.
        const top = sections.find((section) => beneath.has(section));
        if (top) setOnBlue(top.dataset.tone === "blue");
      },
      { rootMargin: "-40px 0px -94% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => menuRef.current?.close();

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[transform,color] duration-(--duration-size) focus-within:translate-y-0 ${hidden ? "-translate-y-full" : ""} ${onBlue ? "on-blue text-paper" : "text-ink"}`}
      >
        <div className="shell type-small flex h-20 items-center justify-between font-semibold">
          <Logo />
          <nav aria-label="Main" className="hidden gap-8 md:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex min-h-11 items-center"
              >
                <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-bottom-left bg-no-repeat py-1 transition-[background-size] duration-(--duration-hover) group-hover:bg-[length:100%_2px]">
                  {link.label}
                </span>
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-5">
            <Link href="/home" className="flex min-h-11 items-center">
              Log in
            </Link>
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => menuRef.current?.showModal()}
              className="grid size-11 cursor-pointer place-content-center gap-1.5 md:hidden"
            >
              <span className="h-0.5 w-6 bg-current" />
              <span className="h-0.5 w-6 bg-current" />
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={menuRef}
        aria-label="Menu"
        data-lenis-prevent
        className="menu on-blue m-0 h-dvh max-h-none w-screen max-w-none bg-steel text-paper"
      >
        <div className="shell flex h-20 items-center justify-end">
          <button
            type="button"
            aria-label="Close menu"
            onClick={closeMenu}
            className="grid size-11 cursor-pointer place-items-center"
          >
            <X aria-hidden="true" className="size-6" />
          </button>
        </div>
        <nav aria-label="Menu" className="shell flex flex-col gap-4 pt-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="type-section font-display font-semibold"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </dialog>
    </>
  );
}
