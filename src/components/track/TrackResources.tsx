import { ArrowUpRight } from 'lucide-react';
import { TagBadge } from '@/components/shared/TagBadge';
import { COST_META, RESOURCE_TYPE_LABELS } from '@/lib/theme';
import type { TrackResource } from '@/lib/trackView';

interface TrackResourcesProps {
  resources: TrackResource[];
}

export function TrackResources({ resources }: TrackResourcesProps) {
  return (
    <section className="ed-sec" aria-labelledby="track-resources">
      <div className="ed-sec__head">
        <p className="d-kicker">04 / LIBRARY · 配套资源</p>
        <h2 id="track-resources" className="d-h2">
          {resources.length} 份材料
        </h2>
      </div>

      <ul className="ed-reslist">
        {resources.map((resource, index) => (
          <li key={resource.id} className="ed-res">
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
                {resource.type || resource.cost ? (
                  <span className="ed-res__tags">
                    {resource.type ? (
                      <TagBadge label={RESOURCE_TYPE_LABELS[resource.type]} />
                    ) : null}
                    {resource.cost ? (
                      <TagBadge
                        label={COST_META[resource.cost].label}
                        mark={COST_META[resource.cost].mark}
                        markLabel="费用类型："
                      />
                    ) : null}
                    {resource.inLibrary ? <TagBadge label="已在资源库" /> : null}
                  </span>
                ) : null}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
