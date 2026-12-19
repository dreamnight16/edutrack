'use client';

import { useCallback, useRef, useState } from 'react';
import { Icon } from '@/components/shared/Icon';
import { getTrackById } from '@/lib/tracks';
import { gradeLabel, gradeRank } from '@/lib/theme';
import type { GlobalTimelineNode } from '@/types';
import { NodeDetailPanel } from './NodeDetailPanel';

interface GradeGroup {
  grade: string;
  nodes: GlobalTimelineNode[];
}

function groupByGrade(nodes: GlobalTimelineNode[]): GradeGroup[] {
  const buckets = new Map<string, GlobalTimelineNode[]>();
  for (const node of nodes) {
    const bucket = buckets.get(node.grade);
    if (bucket) bucket.push(node);
    else buckets.set(node.grade, [node]);
  }
  return Array.from(buckets.entries())
    .sort((a, b) => gradeRank(a[0]) - gradeRank(b[0]))
    .map(([grade, gradeNodes]) => ({
      grade,
      nodes: [...gradeNodes].sort((a, b) => a.month - b.month),
    }));
}

export function TimelineList({ nodes }: { nodes: GlobalTimelineNode[] }) {
  const [active, setActive] = useState<GlobalTimelineNode | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const open = useCallback((node: GlobalTimelineNode, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setActive(node);
  }, []);

  const close = useCallback(() => {
    setActive(null);
    const trigger = triggerRef.current;
    if (trigger) {
      requestAnimationFrame(() => trigger.focus());
    }
  }, []);

  return (
    <>
      <div className="ed-terms">
        {groupByGrade(nodes).map((group) => (
          <section key={group.grade} aria-label={gradeLabel(group.grade)}>
            <header className="ed-term__head">
              <h2 className="ed-term__name">{group.grade}</h2>
              <p className="ed-term__count">{group.nodes.length} 个节点</p>
            </header>
            <ol className="ed-nodes">
              {group.nodes.map((node) => {
                const isActive = active === node;
                return (
                  <li key={`${node.grade}-${node.month}-${node.event}`}>
                    <button
                      type="button"
                      className="ed-node"
                      aria-expanded={isActive}
                      aria-haspopup="dialog"
                      onClick={(event) => open(node, event.currentTarget)}
                    >
                      <span className="ed-node__month">{node.month} 月</span>
                      <span className="ed-node__body">
                        <span className="ed-node__event">{node.event}</span>
                        <span className="ed-node__action">{node.action}</span>
                        <span className="ed-node__meta">
                          {node.tracks.map((trackId) => (
                            <span key={trackId} className="dndl-tag ed-tag">
                              {getTrackById(trackId)?.name ?? trackId}
                            </span>
                          ))}
                          {node.deadline ? (
                            <span className="ed-flag">截止 {node.deadline}</span>
                          ) : null}
                        </span>
                      </span>
                      <span className="ed-node__cue" aria-hidden="true">
                        详情
                        <Icon name="chevron-right" />
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>
      {active ? <NodeDetailPanel node={active} onClose={close} /> : null}
    </>
  );
}
