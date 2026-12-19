'use client';

import { useMemo, useState } from 'react';
import { DataNote } from '@/components/layout/DataNote';
import { PageHeader } from '@/components/layout/PageHeader';
import { EmptyState } from '@/components/shared/EmptyState';
import { Icon } from '@/components/shared/Icon';
import { GradeSelector } from '@/components/timeline/GradeSelector';
import { TimelineList } from '@/components/timeline/TimelineList';
import { getAllTimelineNodes, getGrades, getTimelineByGrade } from '@/lib/timeline';

export default function TimelinePage() {
  const [grade, setGrade] = useState('all');
  const allNodes = useMemo(() => getAllTimelineNodes(), []);
  const grades = getGrades();

  const counts = useMemo(() => {
    const result: Record<string, number> = { all: allNodes.length };
    for (const item of grades) {
      result[item] = allNodes.filter((node) => node.grade === item).length;
    }
    return result;
  }, [allNodes, grades]);

  const filtered = useMemo(
    () => (grade === 'all' ? allNodes : getTimelineByGrade(grade)),
    [grade, allNodes]
  );

  const coveredGrades = grades.filter((item) => (counts[item] ?? 0) > 0).length;
  const trackCount = new Set(allNodes.flatMap((node) => node.tracks)).size;

  return (
    <>
      <PageHeader
        kicker="横向对齐的三年"
        title="时间线"
        lead="同一段时间里，不同赛道各自要做什么。按年级切开，看清哪些节点会撞在一起。"
        facts={[
          { label: '节点', value: String(allNodes.length) },
          { label: '覆盖年级', value: `${coveredGrades}/${grades.length}` },
          { label: '关联赛道', value: String(trackCount) },
        ]}
      />

      <div className="ed-wrap">
        <div className="ed-stack">
          <section aria-labelledby="timeline-filter-title">
            <div className="ed-section-head">
              <div className="ed-section-head__main">
                <p className="ed-kicker">按年级筛选</p>
                <h2 id="timeline-filter-title" className="ed-section-head__title">
                  三年六个学期
                </h2>
                <p className="ed-section-head__copy">
                  点开任意节点可以查看完整说明、关联赛道与静态截止标注。
                </p>
              </div>
              <p className="ed-section-head__meta">
                {filtered.length} / {allNodes.length} 个节点
              </p>
            </div>
            <div className="ed-timeline-bar">
              <GradeSelector selected={grade} onSelect={setGrade} counts={counts} />
            </div>
            {filtered.length === 0 ? (
              <EmptyState
                title="这个阶段还没有节点"
                description="时间线按年级逐段整理，目前只覆盖了其中的一部分。切回「全部」可以看到已经收录的节点。"
                action={
                  <button
                    type="button"
                    className="dndl-btn dndl-btn--outline"
                    onClick={() => setGrade('all')}
                  >
                    查看全部节点
                    <Icon name="arrow-right" />
                  </button>
                }
              />
            ) : (
              <TimelineList nodes={filtered} />
            )}
          </section>

          <DataNote detail="节点来自 src/data/timeline/index.json，按学期与月份排序；截止日期为静态标注，请以官方公告为准。" />
        </div>
      </div>
    </>
  );
}
