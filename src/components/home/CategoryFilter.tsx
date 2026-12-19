import type { TrackCategory } from '@/types';
import { CATEGORY_META, CATEGORY_ORDER } from '@/lib/theme';

export type CategorySelection = TrackCategory | 'all';

interface CategoryFilterProps {
  selected: CategorySelection;
  onSelect: (category: CategorySelection) => void;
  counts: Record<string, number>;
}

export function CategoryFilter({ selected, onSelect, counts }: CategoryFilterProps) {
  const options: { id: CategorySelection; label: string }[] = [
    { id: 'all', label: '全部' },
    ...CATEGORY_ORDER.map((id) => ({ id: id as CategorySelection, label: CATEGORY_META[id].label })),
  ];

  return (
    <div className="ed-filters" role="group" aria-label="按分类筛选赛道">
      <div className="ed-chiprow">
        {options.map((option) => (
          <button
            key={option.id}
            type="button"
            className="ed-chip"
            aria-pressed={selected === option.id}
            onClick={() => onSelect(option.id)}
          >
            <span>{option.label}</span>
            <span className="ed-chip__count">{counts[option.id] ?? 0}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
