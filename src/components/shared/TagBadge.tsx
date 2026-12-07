interface TagBadgeProps {
  label: string;
  /** Leading glyph so meaning is never carried by colour alone. */
  mark?: string;
  /** Prefix the glyph for screen readers when it is not self-explanatory. */
  markLabel?: string;
}

/** A small label that sits on paper, not on a colour field. */
export function TagBadge({ label, mark, markLabel }: TagBadgeProps) {
  return (
    <span className="d-chip ed-tag">
      {mark ? (
        <span aria-hidden="true">{mark}</span>
      ) : null}
      {markLabel ? <span className="sr-only">{markLabel}</span> : null}
      {label}
    </span>
  );
}
