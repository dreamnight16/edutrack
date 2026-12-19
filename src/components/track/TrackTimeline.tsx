import { byGradeThenMonth, gradeLabel, gradeRank } from '@/lib/theme';
import type { TimelineNode } from '@/types';

export function TrackTimeline({ nodes }: { nodes: TimelineNode[] }) {
  const groups = new Map<string, TimelineNode[]>();
  for (const node of [...nodes].sort(byGradeThenMonth)) {
    const bucket = groups.get(node.grade);
    if (bucket) bucket.push(node);
    else groups.set(node.grade, [node]);
  }
  const ordered = Array.from(groups.entries()).sort(
    (a, b) => gradeRank(a[0]) - gradeRank(b[0])
  );

  return (
    <section className="dndl-panel" aria-labelledby="track-timeline-title">
      <div className="dndl-panel__head">
        <h2 id="track-timeline-title" className="dndl-panel__title">
          关键时间节点
        </h2>
        <span className="dndl-panel__meta">{nodes.length} 个节点</span>
      </div>
      <div className="dndl-panel__body">
        {ordered.map(([grade, gradeNodes]) => (
          <div key={grade}>
            <h3 className="ed-step__grade">{gradeLabel(grade)}</h3>
            <ol>
              {gradeNodes.map((node) => (
                <li key={`${node.grade}-${node.month}-${node.event}`} className="ed-step">
                  <span className="ed-step__month" aria-hidden="true">
                    {node.month} 月
                  </span>
                  <span className="ed-step__body">
                    <span className="ed-step__event">{node.event}</span>
                    <span className="ed-step__action">{node.action}</span>
                    {node.deadline ? (
                      <span className="ed-step__meta">
                        <span className="ed-flag">截止 {node.deadline}</span>
                      </span>
                    ) : null}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}
