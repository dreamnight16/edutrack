import type { ResourceCost, ResourceType } from '@/types';
import {
  COST_META,
  COST_ORDER,
  RESOURCE_TYPE_LABELS,
  RESOURCE_TYPE_ORDER,
} from '@/lib/theme';

export type ResourceTypeSelection = ResourceType | 'all';
export type ResourceCostSelection = ResourceCost | 'all';

interface ResourceFilterProps {
  type: ResourceTypeSelection;
  cost: ResourceCostSelection;
  onTypeChange: (type: ResourceTypeSelection) => void;
  onCostChange: (cost: ResourceCostSelection) => void;
  typeCounts: Record<string, number>;
  costCounts: Record<string, number>;
}

export function ResourceFilter({
  type,
  cost,
  onTypeChange,
  onCostChange,
  typeCounts,
  costCounts,
}: ResourceFilterProps) {
  const typeOptions: { id: ResourceTypeSelection; label: string }[] = [
    { id: 'all', label: '全部类型' },
    ...RESOURCE_TYPE_ORDER.map((id) => ({ id: id as ResourceTypeSelection, label: RESOURCE_TYPE_LABELS[id] })),
  ];
  const costOptions: { id: ResourceCostSelection; label: string }[] = [
    { id: 'all', label: '全部费用' },
    ...COST_ORDER.map((id) => ({ id: id as ResourceCostSelection, label: COST_META[id].label })),
  ];

  return (
    <aside className="dndl-rail ed-rail" aria-label="筛选资源">
      <div className="dndl-rail__group" role="group" aria-labelledby="filter-type-label">
        <p className="dndl-rail__title" id="filter-type-label">
          资源类型
        </p>
        {typeOptions.map((option) => (
          <button
            key={option.id}
            type="button"
            className="dndl-rail__link ed-rail-btn"
            aria-pressed={type === option.id}
            onClick={() => onTypeChange(option.id)}
          >
            <span>{option.label}</span>
            <span>{typeCounts[option.id] ?? 0}</span>
          </button>
        ))}
      </div>
      <div className="dndl-rail__group" role="group" aria-labelledby="filter-cost-label">
        <p className="dndl-rail__title" id="filter-cost-label">
          费用
        </p>
        {costOptions.map((option) => (
          <button
            key={option.id}
            type="button"
            className="dndl-rail__link ed-rail-btn"
            aria-pressed={cost === option.id}
            onClick={() => onCostChange(option.id)}
          >
            <span>{option.label}</span>
            <span>{costCounts[option.id] ?? 0}</span>
          </button>
        ))}
      </div>
    </aside>
  );
}
