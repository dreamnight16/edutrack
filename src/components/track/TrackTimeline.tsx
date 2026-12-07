import type { TimelineNode } from '@/types';
import { byGradeThenMonth, gradeLabel, gradeRank } from '@/lib/theme';

interface TrackTimelineProps {
  nodes: TimelineNode[];
}

export function TrackTimeline({ nodes }: TrackTimelineProps) {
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
    <section className="ed-sec" aria-labelledby="track-nodes">
      <div className="ed-sec__head">
        <p className="d-kicker">02 / SEQUENCE · 关键时间节点</p>
        <h2 id="track-nodes" className="d-h2">
          {nodes.length} 个节点
        </h2>
      </div>

      {ordered.map(([grade, gradeNodes]) => (
        <div className="ed-term ed-term--compact" key={grade}>
          <h3 className="ed-term__name">{gradeLabel(grade)}</h3>
          <ol className="ed-timeline">
            {gradeNodes.map((node) => (
              <li key={node.month + '-' + node.event}>
                <div className="ed-step">
                  <span className="ed-tl__month" aria-hidden="true">
                    {node.month}
                    <small>月</small>
                  </span>
                  <span className="ed-tl__body">
                    <span className="ed-tl__event">{node.event}</span>
                    <span className="ed-tl__action">{node.action}</span>
                    {node.deadline ? (
                      <span className="ed-tl__meta">
                        <span className="ed-flag">截止 {node.deadline}</span>
                      </span>
                    ) : null}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </section>
  );
}
