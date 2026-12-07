import { STATIC_DATA_NOTE } from '@/lib/site';

interface DataNoteProps {
  /** What this page's numbers were counted from. */
  detail?: string;
}

/**
 * Every figure in this product comes from JSON committed to the repository.
 * This note states that plainly instead of implying live data.
 */
export function DataNote({ detail }: DataNoteProps) {
  return (
    <aside className="ed-note" aria-label="数据说明">
      <span className="ed-note__mark" aria-hidden="true">
        §
      </span>
      <p>
        {STATIC_DATA_NOTE}
        {detail ? ` ${detail}` : ''}
      </p>
    </aside>
  );
}
