interface IconProps {
  name: string;
  className?: string;
}

/** Fixed-layer sprite icon: /vendor/dndl4/assets/icons.svg (24px, currentColor). */
export function Icon({ name, className }: IconProps) {
  return (
    <svg className={className ? `ed-icon ${className}` : 'ed-icon'} aria-hidden="true" focusable="false">
      <use href={`/vendor/dndl4/assets/icons.svg#i-${name}`} />
    </svg>
  );
}
