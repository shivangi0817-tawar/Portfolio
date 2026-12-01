/**
 * RollText — letter-roll hover animation (exact replica of aerukart.com).
 *
 * The visible label sits in place; on hover a duplicate track of letters
 * rolls up from below, replacing it. Each letter carries a staggered
 * `--roll-delay` so the wave cascades left→right.
 *
 * Pass `animate={false}` on buttons/labels where the duplicate letter track
 * should not be rendered at all (keeps the accessible name clean).
 *
 * Usage:  <RollText text="Work" />
 *         <RollText text="View my work" animate={false} />
 */
export default function RollText({
  text,
  animate = true,
}: {
  text: string;
  animate?: boolean;
}) {
  if (!animate) {
    return <span className="RollText RollText-plain">{text}</span>;
  }

  const letters = text.split("");

  return (
    <span className="RollText">
      <span className="RollText-label">{text}</span>
      <span className="RollText-track" aria-hidden="true">
        {letters.map((letter, i) => (
          <span
            key={i}
            className="RollText-letter"
            data-letter={letter}
            style={{ "--roll-delay": `${i * 18}ms` } as React.CSSProperties}
          >
            {letter === " " ? "\u00A0" : letter}
          </span>
        ))}
      </span>
    </span>
  );
}