import { Icon } from '@/components/shared/Icon';
import { COST_META, RESOURCE_TYPE_LABELS } from '@/lib/theme';
import type { TrackResource } from '@/lib/trackView';

export function TrackResources({ resources }: { resources: TrackResource[] }) {
  return (
    <section className="dndl-panel" aria-labelledby="track-resources-title">
      <div className="dndl-panel__head">
        <h2 id="track-resources-title" className="dndl-panel__title">
          配套资源
        </h2>
        <span className="dndl-panel__meta">{resources.length} 份材料</span>
      </div>
      <div className="dndl-panel__body">
        <ul className="ed-trackres">
          {resources.map((resource, index) => (
            <li key={resource.id}>
              <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="ed-trackres__item"
              >
                <span className="ed-trackres__num" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="ed-trackres__body">
                  <span className="ed-trackres__name">
                    {resource.name}
                    <span className="dndl-sr-only">（在新窗口打开外部网站）</span>
                  </span>
                  <span className="ed-trackres__desc">{resource.description}</span>
                  {resource.type || resource.cost || resource.inLibrary ? (
                    <span className="ed-trackres__tags">
                      {resource.type ? (
                        <span className="dndl-tag ed-tag">{RESOURCE_TYPE_LABELS[resource.type]}</span>
                      ) : null}
                      {resource.cost ? (
                        <span className="dndl-tag ed-tag">{COST_META[resource.cost].label}</span>
                      ) : null}
                      {resource.inLibrary ? (
                        <span className="dndl-tag dndl-tag--soft ed-tag">已在资源库</span>
                      ) : null}
                    </span>
                  ) : null}
                </span>
                <Icon name="arrow-up-right" className="ed-trackres__go" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
