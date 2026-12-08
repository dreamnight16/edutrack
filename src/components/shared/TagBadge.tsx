interface TagBadgeProps {
  label: string;
  /** Leading glyph so meaning is never carried by colour alone. */
  mark?: string;
  /** Prefix the glyph for screen readers when it is not self-explanatory. */
  markLabel?: string;
}

export function TagBadge({ label, mark, markLabel }: TagBadgeProps) {
  return (
    <span className="d3-badge ed-tag">
      {mark ? <span aria-hidden="true">{mark}</span> : null}
      {markLabel ? <span className="d3-sr-only">{markLabel}</span> : null}
      {label}
    </span>
  );
}
