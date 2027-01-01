import Link from "next/link";

export function Logo() {
  return (
    <Link
      href="/"
      className="flex min-h-11 items-center font-display text-2xl font-bold tracking-tight"
    >
      CredLock
    </Link>
  );
}
