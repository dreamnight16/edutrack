'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { CategoryFilter, type CategorySelection } from '@/components/home/CategoryFilter';
import { TrackCard } from '@/components/home/TrackCard';
import { DataNote } from '@/components/layout/DataNote';
import { EmptyState } from '@/components/shared/EmptyState';
import { getAllResources } from '@/lib/resources';
import { getAllTimelineNodes } from '@/lib/timeline';
import { CATEGORY_META, CATEGORY_ORDER } from '@/lib/theme';
import { getAllTracks, getTracksByCategory } from '@/lib/tracks';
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

  const allTracks = getAllTracks();
  const tracks = getTracksByCategory(category);
  const nodes = getAllTimelineNodes();
  const resources = getAllResources();

  const counts = useMemo(() => {
    const result = { all: allTracks.length } as Record<CategorySelection, number>;
    for (const id of CATEGORY_ORDER) {
      result[id] = getTracksByCategory(id).length;
    }
    return result;
  }, [allTracks]);

  const covered = CATEGORY_ORDER.filter((id) => counts[id] > 0);
  const pending = CATEGORY_ORDER.filter((id) => counts[id] === 0);
  const pad = (value: number) => String(value).padStart(2, '0');

  return (
    <>
      <header className="d3-page-head ed-hero">
        <div className="ed-hero__text">
          <p className="d3-kicker">
            <span className="d3-badge ed-pagehead__plate">PLATE 00</span>
            {SITE.latinName} · 升学赛道图鉴
          </p>

          <h1 className="d3-page-title">
            看见
            <br />
            <span>同龄人的路</span>
          </h1>

          <p className="d3-lede d3-page-lede">
            高考不是唯一的出路。竞赛、强基、综合评价各有自己的时间节点、资源需求和风险回报。
            这里把每条路摊开给你看——不替你判断，只帮你看到全貌。
          </p>

          <p className="ed-hero__index">
            <span>
              <b>{pad(allTracks.length)}</b> 条赛道
            </span>
            <span>
              <b>{pad(nodes.length)}</b> 个节点
            </span>
            <span>
              <b>{pad(resources.length)}</b> 份资源
            </span>
            <span>
              <b>
                {pad(covered.length)} / {pad(CATEGORY_ORDER.length)}
              </b>{' '}
              类有内容
            </span>
          </p>

          <div className="ed-hero__actions">
            <a href="#routes" className="d3-btn">
              从三条路看起 <ArrowDown size={15} aria-hidden="true" />
            </a>
            <Link href="/compare" className="d3-btn d3-btn--outline">
              并排对照 <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <aside className="ed-guide" aria-labelledby="guide-title">
          <p className="d3-kicker" id="guide-title">
            HOW TO READ · 阅读方式
          </p>
          <ol className="ed-guide__list">
            {GUIDE.map((item, index) => (
              <li key={item.title}>
                <span className="ed-guide__num" aria-hidden="true">
                  {pad(index + 1)}
                </span>
                <div>
                  <h2>{item.title}</h2>
                  <p>{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="ed-guide__foot">
            已收录：{covered.map((id) => CATEGORY_META[id].label).join('、')}。
            {pending.length > 0
              ? pending.map((id) => CATEGORY_META[id].label).join('、') +
                '还没有对应赛道，筛选时会出现空状态。'
              : ''}
          </p>
        </aside>
      </header>

      <section className="ed-band" id="routes" aria-labelledby="routes-heading">
        <div className="ed-band__head">
          <div className="ed-band__title">
            <p className="d3-kicker">01 / ROUTES · 路线索引</p>
            <h2 id="routes-heading" className="d3-h2">
              三条已被收录的路
            </h2>
          </div>
          <p className="ed-band__copy">
            按分类筛选，或者直接进入一条赛道。每条路的关键节点和资源都能在详情页里逐项查看。
          </p>
        </div>

        <CategoryFilter selected={category} onSelect={setCategory} counts={counts} />

        <div className="ed-band__body">
          {tracks.length === 0 ? (
            <EmptyState
              kicker="EMPTY CATEGORY"
              title="这个分类下还没有赛道"
              description="我们按赛道类型逐条整理，目前只覆盖了其中的一部分。切回「全部」可以看到已经收录的内容。"
              action={
                <button type="button" className="d3-btn d3-btn--outline" onClick={() => setCategory('all')}>
                  查看全部赛道 <span aria-hidden="true">→</span>
                </button>
              }
            />
          ) : (
            <ol className="ed-routes">
              {tracks.map((track, index) => (
                <li key={track.id}>
                  <TrackCard track={track} index={index} />
                </li>
              ))}
            </ol>
          )}
        </div>

        <div className="ed-next">
          <p>三条路放在一起，起点、终点和资源密度会更容易比较。</p>
          <Link href="/compare" className="ed-link">
            打开并排对照 <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <DataNote
        detail={
          '本页数字分别统计自 src/data/tracks（' +
          allTracks.length +
          ' 条赛道）、src/data/timeline（' +
          nodes.length +
          ' 个节点）与 src/data/resources（' +
          resources.length +
          ' 条资源）。'
        }
      />
    </>
  );
}
