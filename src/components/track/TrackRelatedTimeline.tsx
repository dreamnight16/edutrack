import Link from 'next/link';
import { Icon } from '@/components/shared/Icon';
import { byGradeThenMonth, gradeLabel } from '@/lib/theme';
import type { GlobalTimelineNode } from '@/types';

export function TrackRelatedTimeline({ nodes }: { nodes: GlobalTimelineNode[] }) {
  if (nodes.length === 0) return null;
  const ordered = [...nodes].sort(byGradeThenMonth);

  return (
    <section className="dndl-panel" aria-labelledby="track-related-title">
      <div className="dndl-panel__head">
        <h2 id="track-related-title" className="dndl-panel__title">
          三年里的 {ordered.length} 个交叉点
        </h2>
      </div>
      <div className="dndl-panel__body">
        <ol className="ed-related">
          {ordered.map((node) => (
            <li key={`${node.grade}-${node.month}-${node.event}`}>
              <p className="ed-related__when">
                {gradeLabel(node.grade)} · {node.month} 月
              </p>
              <p className="ed-related__event">{node.event}</p>
              <p className="ed-related__action">{node.action}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className="dndl-panel__foot">
        <Link href="/timeline" className="dndl-link ed-panel-link">
          在完整时间线上看这三年的排布
          <Icon name="arrow-right" />
        </Link>
      </div>
    </section>
  );
}
