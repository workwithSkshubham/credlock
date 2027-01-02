const tones = {
  paper: "bg-paper text-blue",
  yellow: "bg-yellow text-ink",
  blue: "bg-blue text-paper",
  steel: "bg-steel text-yellow",
  outline: "border border-paper/50 text-paper",
};

export type TileTone = keyof typeof tones;

/** A giant cropped letter: CredLock's stand-in for imagery. Purely decorative. */
export function LetterTile({
  letter,
  tone,
  className = "",
}: {
  letter: string;
  tone: TileTone;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`@container grid place-items-center overflow-hidden ${tones[tone]} ${className}`}
    >
      <span className="font-display text-[105cqw] leading-[0.7] font-bold select-none">{letter}</span>
    </div>
  );
}
