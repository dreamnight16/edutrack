import { getGrades } from '@/lib/timeline';

interface GradeSelectorProps {
  selected: string;
  onSelect: (grade: string) => void;
  counts: Record<string, number>;
}

export function GradeSelector({ selected, onSelect, counts }: GradeSelectorProps) {
  const options: { id: string; label: string }[] = [
    { id: 'all', label: '全部' },
    ...getGrades().map((grade) => ({ id: grade, label: grade })),
  ];

  return (
    <div className="ed-chiprow" role="group" aria-label="按年级筛选时间节点">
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
  );
}
