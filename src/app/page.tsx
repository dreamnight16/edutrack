'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { CategoryFilter, type CategorySelection } from '@/components/home/CategoryFilter';
import { TrackCard } from '@/components/home/TrackCard';
import { DataNote } from '@/components/layout/DataNote';
import { EmptyState } from '@/components/shared/EmptyState';
import { Icon } from '@/components/shared/Icon';
import { getAllResources } from '@/lib/resources';
import { getAllTimelineNodes } from '@/lib/timeline';
import { getAllTracks, getTracksByCategory } from '@/lib/tracks';
import { CATEGORY_META, CATEGORY_ORDER } from '@/lib/theme';
import { SITE } from '@/lib/site';

const GUIDE = [
  {
    title: '先看时间',
    body: '每条路从哪个学期开始、什么时候截止。同一段时间里，不同赛道会撞车。',
  },
  {
    title: '再看成本',
    body: '资源标了类型和费用。时间和钱都要算进去，免费的部分也标了出来。',
  },
  {
    title: '最后看适合',
    body: '适合与不适合并列写。这里不替你选路，只把选择需要的信息摊开。',
  },
];

export default function HomePage() {
  const [category, setCategory] = useState<CategorySelection>('all');
  const allTracks = useMemo(() => getAllTracks(), []);
  const nodes = useMemo(() => getAllTimelineNodes(), []);
  const resources = useMemo(() => getAllResources(), []);

  const counts = useMemo(() => {
    const result: Record<string, number> = { all: allTracks.length };
    for (const id of CATEGORY_ORDER) result[id] = getTracksByCategory(id).length;
    return result;
  }, [allTracks]);

  const tracks = useMemo(
    () => (category === 'all' ? allTracks : getTracksByCategory(category)),
    [category, allTracks]
  );

  const covered = CATEGORY_ORDER.filter((id) => (counts[id] ?? 0) > 0);
  const pending = CATEGORY_ORDER.filter((id) => (counts[id] ?? 0) === 0);

  return (
    <>
      <section className="ed-hero" data-surface="ink" aria-labelledby="home-title">
        <div className="ed-hero__inner">
          <div className="ed-hero__text">
            <p className="ed-kicker">竞赛 · 强基 · 综合评价</p>
            <h1 id="home-title" className="ed-hero__title">
              看见<span>同龄人的路</span>
            </h1>
            <p className="ed-hero__lede">
              高考不是唯一的出路。竞赛、强基、综合评价各有自己的时间节点、资源需求和适合条件。这里把三条已收录的路摊开——不替你判断，只帮你看到全貌。
            </p>
            <div className="ed-hero__actions">
              <a href="#routes" className="dndl-btn dndl-btn--primary">
                从三条路看起
                <Icon name="chevron-down" />
              </a>
              <Link href="/compare" className="dndl-btn dndl-btn--outline">
                并排对照
                <Icon name="arrow-right" />
              </Link>
            </div>
          </div>
          <div className="ed-hero__panel">
            <div className="dndl-stat-grid ed-hero__stats">
              <div className="dndl-stat">
                <span className="dndl-stat__label">赛道</span>
                <span className="dndl-stat__value">
                  {allTracks.length}
                  <span className="dndl-stat__unit">条</span>
                </span>
              </div>
              <div className="dndl-stat">
                <span className="dndl-stat__label">节点</span>
                <span className="dndl-stat__value">
                  {nodes.length}
                  <span className="dndl-stat__unit">个</span>
                </span>
              </div>
              <div className="dndl-stat">
                <span className="dndl-stat__label">资源</span>
                <span className="dndl-stat__value">
                  {resources.length}
                  <span className="dndl-stat__unit">份</span>
                </span>
              </div>
              <div className="dndl-stat">
                <span className="dndl-stat__label">有内容的分类</span>
                <span className="dndl-stat__value">
                  {covered.length}
                  <span className="dndl-stat__unit">/ {CATEGORY_ORDER.length}</span>
                </span>
              </div>
            </div>
            <p className="ed-hero__meta">
              <span>数据版本 v{SITE.dataVersion}</span>
              <span>仓库内置静态文件，不联网</span>
            </p>
          </div>
        </div>
      </section>

      <div className="ed-wrap">
        <div className="ed-stack">
          <div className="ed-home-grid">
            <section id="routes" aria-labelledby="routes-title">
              <div className="ed-section-head">
                <div className="ed-section-head__main">
                  <p className="ed-kicker">路线索引</p>
                  <h2 id="routes-title" className="ed-section-head__title">
                    三条已被收录的路
                  </h2>
                  <p className="ed-section-head__copy">
                    按分类筛选，或者直接进入一条赛道。每条路的关键节点和资源都能在详情页里逐项查看。
                  </p>
                </div>
                <p className="ed-section-head__meta">{tracks.length} / {allTracks.length} 条</p>
              </div>
              <CategoryFilter selected={category} onSelect={setCategory} counts={counts} />
              {tracks.length === 0 ? (
                <EmptyState
                  title="这个分类下还没有赛道"
                  description="我们按赛道类型逐条整理，目前只覆盖了其中的一部分。切回「全部」可以看到已经收录的内容。"
                  action={
                    <button
                      type="button"
                      className="dndl-btn dndl-btn--outline"
                      onClick={() => setCategory('all')}
                    >
                      查看全部赛道
                      <Icon name="arrow-right" />
                    </button>
                  }
                />
              ) : (
                <ol className="ed-routes">
                  {tracks.map((track, index) => (
                    <TrackCard key={track.id} track={track} index={index} />
                  ))}
                </ol>
              )}
            </section>

            <aside className="dndl-panel" aria-labelledby="guide-title">
              <div className="dndl-panel__head">
                <h2 id="guide-title" className="dndl-panel__title">
                  阅读方式
                </h2>
              </div>
              <div className="dndl-panel__body">
                <ol className="ed-guide__list">
                  {GUIDE.map((item, index) => (
                    <li key={item.title}>
                      <span className="ed-guide__num" aria-hidden="true">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="dndl-panel__foot">
                <p className="ed-guide__foot">
                  已收录：{covered.map((id) => CATEGORY_META[id].label).join('、')}。
                  {pending.length > 0
                    ? `${pending.map((id) => CATEGORY_META[id].label).join('、')} 还没有对应赛道，筛选时会出现空状态。`
                    : ''}
                </p>
              </div>
            </aside>
          </div>

          <div className="ed-cta" data-surface="ink">
            <div>
              <p className="ed-cta__title">三条路放在一起看</p>
              <p className="ed-cta__text">起点、终点、节点密度和资源成本会更容易比较。</p>
            </div>
            <Link href="/compare" className="dndl-btn dndl-btn--outline">
              打开并排对照
              <Icon name="arrow-right" />
            </Link>
          </div>

          <DataNote detail="当前计数全部从 src/data 的赛道、资源与时间线文件计算，页面不请求外部接口。" />
        </div>
      </div>
    </>
  );
}
