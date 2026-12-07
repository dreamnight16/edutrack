import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ResourceCard } from '@/components/resources/ResourceCard';
import { EmptyState } from '@/components/shared/EmptyState';
import { TagBadge } from '@/components/shared/TagBadge';
import { categoryMeta, toneClass } from '@/lib/theme';
import type { ResourceEntry, TrackCard as TrackCardData } from '@/types';

interface AskResultProps {
  query: string;
  /** How many records the matcher actually searched, so the scope is explicit. */
  scope: { tracks: number; resources: number };
  tracks: TrackCardData[];
  resources: ResourceEntry[];
}

export function AskResult({ query, scope, tracks, resources }: AskResultProps) {
  const hasResults = tracks.length > 0 || resources.length > 0;

  return (
    <div className="ed-askresult" role="status" aria-live="polite">
      <p className="ed-askresult__scope">
        在 <b>{scope.tracks}</b> 条赛道和 <b>{scope.resources}</b> 条资源中做本地关键词匹配：
        <strong>「{query}」</strong>
      </p>

      {!hasResults ? (
        <EmptyState
          kicker="NO MATCH"
          title="没有匹配到内容"
          description="本地匹配只认识收录过的词。换成更具体的说法，或者直接去赛道页和资源库自己翻。"
          action={
            <div className="ed-actions">
              <Link href="/" className="d-btn soft">
                浏览全部赛道 <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
              <Link href="/resources" className="d-btn soft">
                浏览资源库 <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          }
        />
      ) : null}

      {tracks.length > 0 ? (
        <section className="ed-askresult__sec" aria-labelledby="ask-tracks">
          <div className="ed-sec__head">
            <p className="d-kicker">MATCHED ROUTES · 命中的赛道</p>
            <h2 id="ask-tracks" className="d-h2">
              {tracks.length} 条赛道
            </h2>
          </div>
          <ul className="ed-reslist">
            {tracks.map((track, index) => {
              const meta = categoryMeta(track.category);
              return (
                <li key={track.id}>
                  <Link
                    href={'/tracks/' + track.id}
                    className={'ed-result ' + toneClass(meta.tone)}
                  >
                    <span className="ed-result__num" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="ed-result__body">
                      <span className="ed-result__meta">
                        {meta.latin} / {meta.label}
                      </span>
                      <span className="ed-result__name">{track.name}</span>
                      <span className="ed-result__line">{track.oneLiner}</span>
                      <span className="ed-result__tags">
                        <TagBadge label={meta.label} />
                        <TagBadge label={track.keyNodes.length + ' 个关键节点'} />
                      </span>
                    </span>
                    <ArrowUpRight className="ed-result__go" size={18} aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      {resources.length > 0 ? (
        <section className="ed-askresult__sec" aria-labelledby="ask-resources">
          <div className="ed-sec__head">
            <p className="d-kicker">MATCHED RESOURCES · 命中的资源</p>
            <h2 id="ask-resources" className="d-h2">
              {resources.length} 份资源
            </h2>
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
