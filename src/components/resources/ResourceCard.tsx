import { Icon } from '@/components/shared/Icon';
import { getTrackById } from '@/lib/tracks';
import { COST_META, RESOURCE_TYPE_LABELS } from '@/lib/theme';
import type { ResourceEntry } from '@/types';

interface ResourceCardProps {
  resource: ResourceEntry;
  index: number;
}

export function ResourceCard({ resource, index }: ResourceCardProps) {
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
          <span className="ed-res__head">
            <span className="ed-res__title">
              {resource.name}
              <Icon name="arrow-up-right" className="ed-res__ext" />
              <span className="dndl-sr-only">（在新窗口打开外部网站）</span>
            </span>
          </span>
          <span className="ed-res__desc">{resource.description}</span>
          <span className="ed-res__tags">
            <span className="dndl-tag ed-tag">{RESOURCE_TYPE_LABELS[resource.type]}</span>
            <span className="dndl-tag ed-tag">{COST_META[resource.cost].label}</span>
            {resource.tracks.map((trackId) => (
              <span key={trackId} className="dndl-tag dndl-tag--outline ed-tag">
                {getTrackById(trackId)?.name ?? trackId}
              </span>
            ))}
          </span>
        </span>
      </a>
    </li>
  );
}
