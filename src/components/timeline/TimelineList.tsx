'use client';

import { useCallback, useRef, useState } from 'react';
import type { GlobalTimelineNode } from '@/types';
import { getTrackById } from '@/lib/tracks';
import { gradeLabel, gradeRank } from '@/lib/theme';
import { NodeDetailPanel } from './NodeDetailPanel';

interface TimelineListProps {
  nodes: GlobalTimelineNode[];
}

interface GradeGroup {
  grade: string;
  nodes: GlobalTimelineNode[];
}

function groupByGrade(nodes: GlobalTimelineNode[]): GradeGroup[] {
  const groups = new Map<string, GlobalTimelineNode[]>();
  for (const node of nodes) {
    const bucket = groups.get(node.grade);
    if (bucket) bucket.push(node);
    else groups.set(node.grade, [node]);
  }

  return Array.from(groups.entries())
    .sort((a, b) => gradeRank(a[0]) - gradeRank(b[0]))
    .map(([grade, bucket]) => ({
      grade,
      nodes: [...bucket].sort((a, b) => a.month - b.month),
    }));
}

export function TimelineList({ nodes }: TimelineListProps) {
  const [active, setActive] = useState<GlobalTimelineNode | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const open = useCallback((node: GlobalTimelineNode, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setActive(node);
  }, []);

  const close = useCallback(() => {
    setActive(null);
    const trigger = triggerRef.current;
    if (trigger) requestAnimationFrame(() => trigger.focus());
  }, []);

  return (
    <>
      {groupByGrade(nodes).map((group) => (
        <section className="ed-term" key={group.grade} aria-label={gradeLabel(group.grade)}>
          <header className="ed-term__head">
            <h2 className="d3-h2">{group.grade}</h2>
            <p className="ed-term__count">{group.nodes.length} 个节点</p>
          </header>

          <ol className="ed-timeline">
            {group.nodes.map((node) => (
              <li key={node.grade + '-' + node.month + '-' + node.event}>
                <button
                  type="button"
                  className="ed-tl"
                  onClick={(event) => open(node, event.currentTarget)}
                >
                  <span className="ed-tl__month" aria-hidden="true">
                    {node.month}
                    <small>月</small>
                  </span>

                  <span className="ed-tl__body">
                    <span className="ed-tl__event">{node.event}</span>
                    <span className="ed-tl__action">{node.action}</span>
                    <span className="ed-tl__meta">
                      {node.tracks.map((trackId) => (
                        <span className="d3-chip ed-tl__track" key={trackId}>
                          {getTrackById(trackId)?.name ?? trackId}
                        </span>
                      ))}
                      {node.deadline ? (
                        <span className="ed-flag">截止 {node.deadline}</span>
                      ) : null}
                    </span>
                  </span>

                  <span className="ed-tl__cue" aria-hidden="true">
                    展开 <span>→</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </section>
      ))}

      {active ? <NodeDetailPanel node={active} onClose={close} /> : null}
    </>
  );
}