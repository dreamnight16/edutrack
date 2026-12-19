'use client';

import { useMemo, useState } from 'react';
import { DataNote } from '@/components/layout/DataNote';
import { PageHeader } from '@/components/layout/PageHeader';
import { EmptyState } from '@/components/shared/EmptyState';
import { Icon } from '@/components/shared/Icon';
import { ResourceCard } from '@/components/resources/ResourceCard';
import {
  ResourceFilter,
  type ResourceCostSelection,
  type ResourceTypeSelection,
} from '@/components/resources/ResourceFilter';
import { ResourceSearch } from '@/components/resources/ResourceSearch';
import { filterResources, getAllResources } from '@/lib/resources';
import { COST_ORDER, RESOURCE_TYPE_ORDER } from '@/lib/theme';

export default function ResourcesPage() {
  const [search, setSearch] = useState('');
  const [type, setType] = useState<ResourceTypeSelection>('all');
  const [cost, setCost] = useState<ResourceCostSelection>('all');

  const allResources = useMemo(() => getAllResources(), []);
  const results = useMemo(
    () =>
      filterResources({
        type: type === 'all' ? undefined : type,
        cost: cost === 'all' ? undefined : cost,
        search,
      }),
    [type, cost, search]
  );

  const typeCounts = useMemo(() => {
    const counts: Record<string, number> = { all: allResources.length };
    for (const id of RESOURCE_TYPE_ORDER) {
      counts[id] = allResources.filter((resource) => resource.type === id).length;
    }
    return counts;
  }, [allResources]);

  const costCounts = useMemo(() => {
    const counts: Record<string, number> = { all: allResources.length };
    for (const id of COST_ORDER) {
      counts[id] = allResources.filter((resource) => resource.cost === id).length;
    }
    return counts;
  }, [allResources]);

  const freeCount = costCounts.free;
  const typeCountInUse = RESOURCE_TYPE_ORDER.filter((id) => typeCounts[id] > 0).length;
  const isFiltered = search !== '' || type !== 'all' || cost !== 'all';

  const clear = () => {
    setSearch('');
    setType('all');
    setCost('all');
  };

  return (
    <>
      <PageHeader
        kicker="资源库"
        title="资源库"
        lead="题解社区、官方入口、系统课程。每一条都标出类型、费用和它服务哪条赛道。"
        facts={[
          { label: '收录', value: String(allResources.length) },
          { label: '完全免费', value: String(freeCount) },
          { label: '资源类型', value: String(typeCountInUse) },
          { label: '覆盖赛道', value: String(rowsCovered(allResources)) },
        ]}
      />

      <div className="dndl-shell__body ed-library">
        <ResourceFilter
          type={type}
          cost={cost}
          onTypeChange={setType}
          onCostChange={setCost}
          typeCounts={typeCounts}
          costCounts={costCounts}
        />
        <div className="ed-library__main">
          <div className="ed-toolbar">
            <ResourceSearch value={search} onChange={setSearch} />
            <p className="ed-toolbar__count" aria-live="polite">
              匹配到 <strong>{results.length}</strong> 条，共 {allResources.length} 条
            </p>
          </div>
          {results.length === 0 ? (
            <EmptyState
              title="没有匹配的资源"
              description="换个关键词，或者放宽类型与费用条件。资源库目前只收录了三条赛道相关的条目。"
              action={
                <button type="button" className="dndl-btn dndl-btn--outline" onClick={clear}>
                  清空筛选条件
                  <Icon name="arrow-right" />
                </button>
              }
            />
          ) : (
            <ul className="ed-reslist">
              {results.map((resource, index) => (
                <ResourceCard key={resource.id} resource={resource} index={index} />
              ))}
            </ul>
          )}
          {isFiltered ? (
            <div className="ed-actions">
              <button type="button" className="dndl-btn dndl-btn--ghost" onClick={clear}>
                清空筛选条件
              </button>
            </div>
          ) : null}
          <DataNote detail="类型、费用与覆盖赛道均来自 src/data/resources/index.json；搜索匹配标题、说明与标签，全部在本地完成。" />
        </div>
      </div>
    </>
  );
}

function rowsCovered(resources: ReturnType<typeof getAllResources>): number {
  return new Set(resources.flatMap((resource) => resource.tracks)).size;
}
