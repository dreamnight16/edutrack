import { ArrowUpRight } from 'lucide-react';
import { TagBadge } from '@/components/shared/TagBadge';
import type { ResourceEntry } from '@/types';
import { COST_META, RESOURCE_TYPE_LABELS } from '@/lib/theme';
import { getTrackById } from '@/lib/tracks';

interface ResourceCardProps {
  resource: ResourceEntry;
  index: number;
}

export function ResourceCard({ resource, index }: ResourceCardProps) {
  const cost = COST_META[resource.cost];

  return (
    <li className="ed-res">
      <a
        href={resource.url}
        target="_blank"
        rel="noopener noreferrer"
        className="ed-res__link"
      >
        <span className="ed-res__num" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>

        <span className="ed-res__body">
          <span className="ed-res__title">
            {resource.name}
            <ArrowUpRight size={15} aria-hidden="true" />
            <span className="sr-only">（在新窗口打开外部网站）</span>
          </span>

          <span className="ed-res__desc">{resource.description}</span>

          <span className="ed-res__tags">
            <TagBadge label={RESOURCE_TYPE_LABELS[resource.type]} />
            <TagBadge label={cost.label} mark={cost.mark} markLabel="费用类型：" />
            {resource.tracks.map((trackId) => (
              <TagBadge key={trackId} label={getTrackById(trackId)?.name ?? trackId} />
            ))}
          </span>
        </span>
      </a>
    </li>
  );
}
