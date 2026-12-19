import Link from 'next/link';
import { DataNote } from '@/components/layout/DataNote';
import { PageHeader } from '@/components/layout/PageHeader';
import { Icon } from '@/components/shared/Icon';
import { getAllTracks } from '@/lib/tracks';
import { buildTrackResources } from '@/lib/trackView';
import { byGradeThenMonth, categoryMeta, gradeLabel } from '@/lib/theme';

export default function ComparePage() {
  const tracks = getAllTracks();
  const rows = tracks.map((track) => {
    const sorted = [...track.keyNodes].sort(byGradeThenMonth);
    const start = sorted[0];
    const end = sorted[sorted.length - 1];
    const resources = buildTrackResources(track);
    return {
      track,
      meta: categoryMeta(track.category),
      start: start ? `${gradeLabel(start.grade)} · ${start.month} 月` : '未标注',
      end: end ? `${gradeLabel(end.grade)} · ${end.month} 月` : '未标注',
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
        kicker="同一组字段，三条路"
        title="三条路，摆在一起"
        lead="不用在三个页面之间来回记数字。起点、终点、节点密度、资源成本和适合条件放在同一组字段下。"
        facts={[
          { label: '对照赛道', value: String(rows.length) },
          { label: '结构化院校', value: '0' },
          { label: '专业字段', value: '0' },
        ]}
      />

      <div className="ed-wrap">
        <div className="ed-stack">
          <section aria-labelledby="compare-title">
            <div className="ed-section-head">
              <div className="ed-section-head__main">
                <p className="ed-kicker">对照字段</p>
                <h2 id="compare-title" className="ed-section-head__title">
                  每条路的同一组事实
                </h2>
                <p className="ed-section-head__copy">
                  数字从仓库里的赛道与资源文件计算，不包含推荐分数或排名。适合与不适合保留原文，不合并成一句结论。
                </p>
              </div>
            </div>
            <div className="dndl-table-wrap ed-compare-wrap">
              <table className="dndl-table ed-compare-table">
                <caption>三条赛道按同一组字段横向对照；每列可以独立阅读，顺序不代表推荐。</caption>
                <thead>
                  <tr>
                    <th scope="col">字段</th>
                    {rows.map((row) => (
                      <th scope="col" key={row.track.id}>
                        <div className="ed-compare__name">
                          <span className="ed-compare__line">
                            {row.meta.label} · {row.meta.latin}
                          </span>
                          <strong>{row.track.name}</strong>
                          <span className="ed-compare__line">{row.track.oneLiner}</span>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">起点</th>
                    {rows.map((row) => (
                      <td key={row.track.id}>{row.start}</td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row">终点</th>
                    {rows.map((row) => (
                      <td key={row.track.id}>{row.end}</td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row">关键节点</th>
                    {rows.map((row) => (
                      <td key={row.track.id}>
                        <b>{row.nodeCount}</b> 个
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row">配套资源</th>
                    {rows.map((row) => (
                      <td key={row.track.id}>
                        <b>{row.resourceCount}</b> 条，其中免费 <b>{row.freeCount}</b> 条
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row">适合</th>
                    {rows.map((row) => (
                      <td key={row.track.id}>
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
                      <td key={row.track.id}>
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
                      <td key={row.track.id}>
                        <Link href={`/tracks/${row.track.id}`} className="dndl-link">
                          打开档案
                          <Icon name="arrow-right" />
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <aside className="dndl-panel" aria-labelledby="boundary-title">
            <div className="dndl-panel__head">
              <h2 id="boundary-title" className="dndl-panel__title">
                数据边界
              </h2>
            </div>
            <div className="dndl-panel__body ed-prose">
              <h3 className="ed-boundary__title">院校和专业还没有成为可筛选的对象</h3>
              <p>
                强基计划的概述只提到「39 所双一流高校」，仓库里没有收录院校名单；综合评价只在资源条目里出现过院校名称，没有形成可比较的字段。
              </p>
              <p>
                三条赛道的专业信息同样没有结构化数据。所以这张表只对照真实存在的字段，不推算录取概率，也不补写院校或专业列表。要扩展到院校和专业，需要新增独立的数据文件，并逐条核对官方来源。
              </p>
            </div>
          </aside>

          <DataNote detail="对照字段全部来自 src/data/tracks/ 与 src/data/resources/；院校与专业字段目前没有数据，因此没有出现在表中。" />
        </div>
      </div>
    </>
  );
}
