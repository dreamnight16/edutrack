import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { DataNote } from '@/components/layout/DataNote';
import { PageHeader } from '@/components/layout/PageHeader';
import { byGradeThenMonth, categoryMeta } from '@/lib/theme';
import { buildTrackResources } from '@/lib/trackView';
import { getAllTracks } from '@/lib/tracks';

export const metadata: Metadata = {
  title: '三条路对照',
  description: '把信息学竞赛、强基计划和综合评价招生放在同一组字段下对照。',
};

interface CompareRow {
  id: string;
  name: string;
  category: string;
  latin: string;
  oneLiner: string;
  start: string;
  end: string;
  nodeCount: number;
  resourceCount: number;
  freeCount: number;
  suitableFor: string[];
  notSuitableFor: string[];
}

function spanLabel(node: { grade: string; month: number } | undefined): string {
  return node ? `${node.grade} · ${node.month} 月` : '未标注';
}

export default function ComparePage() {
  const rows: CompareRow[] = getAllTracks().map((track) => {
    const ordered = [...track.keyNodes].sort(byGradeThenMonth);
    const resources = buildTrackResources(track);
    const meta = categoryMeta(track.category);
    return {
      id: track.id,
      name: track.name,
      category: meta.label,
      latin: meta.latin,
      oneLiner: track.oneLiner,
      start: spanLabel(ordered[0]),
      end: spanLabel(ordered[ordered.length - 1]),
      nodeCount: track.keyNodes.length,
      resourceCount: resources.length,
      freeCount: resources.filter((resource) => resource.cost === 'free').length,
      suitableFor: track.suitableFor,
      notSuitableFor: track.notSuitableFor,
    };
  });

  return (
    <>
      <PageHeader
        kicker="COMPARE · 同一组字段，三条路"
        title="三条路，摆在一起"
        lead="不用在三个页面之间来回记数字。起点、终点、节点密度、资源成本和适合条件放在同一组标签下。"
        tone="blue"
        plate="PLATE 02"
        facts={[
          { label: '对照赛道', value: String(rows.length) },
          { label: '结构化院校', value: '0' },
          { label: '专业字段', value: '0' },
        ]}
      />

      <section className="ed-band" aria-labelledby="compare-heading">
        <div className="ed-band__head">
          <div className="ed-band__title">
            <p className="d3-kicker">02 / COMPARISON · 对照字段</p>
            <h2 id="compare-heading" className="d3-h2">
              每条路的同一组事实
            </h2>
          </div>
          <p className="ed-band__copy">
            数字从仓库里的赛道与资源文件计算，不包含推荐分数或排名。适合与不适合保留原文，不合并成一句结论。
          </p>
        </div>

        <div className="d3-table-wrap ed-compare">
          <table className="d3-table">
            <caption className="d3-table__caption">
              三条赛道按同一组字段横向对照；每列可以独立阅读，顺序不代表推荐。
            </caption>
            <thead>
              <tr>
                <th scope="col">字段</th>
                {rows.map((row) => (
                  <th scope="col" key={row.id}>
                    <span className="ed-compare__name">
                      <span className="ed-compare__meta">
                        {row.latin} / {row.category}
                      </span>
                      <strong>{row.name}</strong>
                      <span className="ed-compare__line">{row.oneLiner}</span>
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">起点</th>
                {rows.map((row) => (
                  <td key={row.id}>{row.start}</td>
                ))}
              </tr>
              <tr>
                <th scope="row">终点</th>
                {rows.map((row) => (
                  <td key={row.id}>{row.end}</td>
                ))}
              </tr>
              <tr>
                <th scope="row">关键节点</th>
                {rows.map((row) => (
                  <td key={row.id}>
                    <b>{row.nodeCount}</b> 个
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">配套资源</th>
                {rows.map((row) => (
                  <td key={row.id}>
                    <b>{row.resourceCount}</b> 条，其中免费 <b>{row.freeCount}</b> 条
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">适合</th>
                {rows.map((row) => (
                  <td key={row.id}>
                    <ul className="ed-compare__list">
                      {row.suitableFor.map((item) => (
                        <li key={item}>
                          <span aria-hidden="true">＋</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">不适合</th>
                {rows.map((row) => (
                  <td key={row.id}>
                    <ul className="ed-compare__list ed-compare__list--no">
                      {row.notSuitableFor.map((item) => (
                        <li key={item}>
                          <span aria-hidden="true">−</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
              <tr>
                <th scope="row">档案</th>
                {rows.map((row) => (
                  <td key={row.id}>
                    <Link href={`/tracks/${row.id}`} className="ed-link">
                      打开档案 <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <aside className="ed-boundary" aria-labelledby="boundary-heading">
        <p className="d3-kicker">DATA BOUNDARY · 数据边界</p>
        <h2 id="boundary-heading">院校和专业还没有成为可筛选的对象</h2>
        <p>
          强基计划的概述里只有一句「39 所双一流高校」，没有院校名单；三条赛道都没有结构化的「专业」字段。
          这一页只对照仓库里真实存在的字段，不补造院校或专业列表。
        </p>
        <p>
          这条边界是数据缺口，不是页面上可以生成的结论。补录院校与专业需要单独的数据文件和来源核验。
        </p>
      </aside>

      <DataNote
        detail={`对照数字来自 src/data/tracks 下的 ${rows.length} 条赛道，以及 src/data/resources/index.json 中按赛道关联的资源。`}
      />
    </>
  );
}
