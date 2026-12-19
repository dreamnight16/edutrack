import Link from 'next/link';
import { EmptyState } from '@/components/shared/EmptyState';
import { Icon } from '@/components/shared/Icon';
import { ResourceCard } from '@/components/resources/ResourceCard';
import { categoryMeta } from '@/lib/theme';
import type { ResourceEntry, TrackCard as TrackCardData } from '@/types';

interface AskResultProps {
  query: string;
  scope: { tracks: number; resources: number };
  tracks: TrackCardData[];
  resources: ResourceEntry[];
}

export function AskResult({ query, scope, tracks, resources }: AskResultProps) {
  const hasResults = tracks.length > 0 || resources.length > 0;

  return (
    <div className="ed-stack" role="status" aria-live="polite">
      <p className="ed-askresult__scope">
        在 {scope.tracks} 条赛道和 {scope.resources} 条资源中做本地关键词匹配：「
        <strong>{query}</strong>」
      </p>

      {!hasResults ? (
        <EmptyState
          title="没有匹配到内容"
          description="本地匹配只认识收录过的词。换成更具体的说法，或者直接去赛道页和资源库自己翻。"
          action={
            <div className="ed-actions">
              <Link href="/" className="dndl-btn dndl-btn--outline">
                浏览全部赛道
                <Icon name="arrow-right" />
              </Link>
              <Link href="/resources" className="dndl-btn dndl-btn--outline">
                浏览资源库
                <Icon name="arrow-right" />
              </Link>
            </div>
          }
        />
      ) : null}

      {tracks.length > 0 ? (
        <section className="ed-askresult__sec" aria-labelledby="ask-tracks">
          <div className="ed-section-head">
            <div className="ed-section-head__main">
              <p className="ed-kicker">命中的赛道</p>
              <h2 id="ask-tracks" className="ed-section-head__title">
                {tracks.length} 条赛道
              </h2>
            </div>
          </div>
          <ul className="ed-results">
            {tracks.map((track, index) => (
              <li key={track.id}>
                <Link href={`/tracks/${track.id}`} className="dndl-card dndl-card--link ed-result">
                  <span className="ed-result__num" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="ed-result__body">
                    <span className="ed-result__name">{track.name}</span>
                    <span className="ed-result__line">{track.oneLiner}</span>
                    <span className="ed-result__tags">
                      <span className="dndl-tag ed-tag">{categoryMeta(track.category).label}</span>
                      <span className="dndl-tag ed-tag">{track.keyNodes.length} 个关键节点</span>
                    </span>
                  </span>
                  <Icon name="arrow-up-right" className="ed-result__go" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {resources.length > 0 ? (
        <section className="ed-askresult__sec" aria-labelledby="ask-resources">
          <div className="ed-section-head">
            <div className="ed-section-head__main">
              <p className="ed-kicker">命中的资源</p>
              <h2 id="ask-resources" className="ed-section-head__title">
                {resources.length} 份资源
              </h2>
            </div>
          </div>
          <ul className="ed-reslist">
            {resources.map((resource, index) => (
              <ResourceCard key={resource.id} resource={resource} index={index} />
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
