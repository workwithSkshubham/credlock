import Link from "next/link";
import type { ReactNode } from "react";

const tones = {
  amber: "bg-yellow text-ink",
  outline: "border border-ink/25 text-ink",
  paper: "border border-paper/50 bg-ink text-paper",
};

export function PillLink({
  href,
  tone,
  children,
}: {
  href: string;
  tone: keyof typeof tones;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`type-small inline-flex min-h-11 items-center justify-center rounded-full px-[26px] py-3 font-semibold ${tones[tone]}`}
    >
      {children}
    </Link>
  );
}
