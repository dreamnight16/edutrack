import { STATIC_DATA_NOTE } from "@/lib/site";

interface DataNoteProps {
  /** One extra sentence about what this page reads, if it differs from the site default. */
  detail?: string;
}

export function DataNote({ detail }: DataNoteProps) {
  return (
    <aside className="d3-aside-note ed-note" aria-label="数据说明">
      <p className="d3-kicker">DATA NOTE · 数据来源</p>
      <p className="d3-small">
        {STATIC_DATA_NOTE}
        {detail ? " " + detail : ""}
      </p>
    </aside>
  );
}
