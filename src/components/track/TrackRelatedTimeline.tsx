import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { GlobalTimelineNode } from '@/types';
import { byGradeThenMonth, gradeLabel } from '@/lib/theme';

interface TrackRelatedTimelineProps {
  nodes: GlobalTimelineNode[];
}

export function TrackRelatedTimeline({ nodes }: TrackRelatedTimelineProps) {
  if (nodes.length === 0) return null;
  const sorted = [...nodes].sort(byGradeThenMonth);

  return (
    <section className="ed-sec" aria-labelledby="track-related">
      <div className="ed-sec__head">
        <p className="d-kicker">05 / SHARED · 共享时间线</p>
        <h2 id="track-related" className="d-h2">
          三年里的 {sorted.length} 个交叉点
        </h2>
      </div>

      <ol className="ed-related">
        {sorted.map((node) => (
          <li key={node.grade + '-' + node.month + '-' + node.event}>
            <p className="ed-related__when">
              {gradeLabel(node.grade)} · {node.month} 月
            </p>
            <p className="ed-related__event">{node.event}</p>
            <p className="ed-related__action">{node.action}</p>
          </li>
        ))}
      </ol>

      <Link href="/timeline" className="ed-link">
        在完整时间线上看这三年的排布 <ArrowUpRight size={14} aria-hidden="true" />
      </Link>
    </section>
  );
}
