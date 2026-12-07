import { getGrades } from '@/lib/timeline';

interface GradeSelectorProps {
  selected: string;
  onSelect: (grade: string) => void;
  /** Node count per grade, computed from the bundled timeline. */
  counts: Record<string, number>;
}

export function GradeSelector({ selected, onSelect, counts }: GradeSelectorProps) {
  const options = [{ id: 'all', label: '全部' }].concat(
    getGrades().map((grade) => ({ id: grade, label: grade }))
  );

  return (
    <div className="ed-grades" role="group" aria-label="按年级筛选时间节点">
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          className={'d-chip ed-filter__chip' + (selected === option.id ? ' on' : '')}
          aria-pressed={selected === option.id}
          onClick={() => onSelect(option.id)}
        >
          <span>{option.label}</span>
          <span className="ed-filter__count">{counts[option.id] ?? 0}</span>
        </button>
      ))}
    </div>
  );
}
