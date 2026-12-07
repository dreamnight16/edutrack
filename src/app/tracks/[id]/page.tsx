import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BackLink } from '@/components/layout/BackLink';
import { DataNote } from '@/components/layout/DataNote';
import { TrackFit } from '@/components/track/TrackFit';
import { TrackOverview } from '@/components/track/TrackOverview';
import { TrackRelatedTimeline } from '@/components/track/TrackRelatedTimeline';
import { TrackResources } from '@/components/track/TrackResources';
import { TrackTimeline } from '@/components/track/TrackTimeline';
import { categoryMeta, toneClass } from '@/lib/theme';
import { buildTrackResources, getTrackTimelineNodes } from '@/lib/trackView';
import { getTrackById } from '@/lib/tracks';

interface TrackPageProps {
  params: { id: string };
}

export function generateMetadata({ params }: TrackPageProps): Metadata {
  const track = getTrackById(params.id);
  if (!track) return { title: '赛道不存在' };
  return { title: track.name, description: track.oneLiner };
}

export default function TrackPage({ params }: TrackPageProps) {
  const track = getTrackById(params.id);
  if (!track) notFound();

  const meta = categoryMeta(track.category);
  const resources = buildTrackResources(track);
  const relatedNodes = getTrackTimelineNodes(track.id);

  return (
    <>
      <header className={'ed-dossier ' + toneClass(meta.tone)}>
        <BackLink href="/" label="全部赛道" />

        <p className="d-kicker ed-dossier__kicker">
          {meta.latin} · {meta.label} · DOSSIER
        </p>

        <div className="ed-dossier__head">
          <div className="ed-dossier__text">
            <h1 className="d-title ed-dossier__title">{track.name}</h1>
            <p className="ed-lead">{track.oneLiner}</p>
          </div>
          <dl className="ed-facts">
            <div>
              <dt>关键节点</dt>
              <dd>{track.keyNodes.length}</dd>
            </div>
            <div>
              <dt>配套资源</dt>
              <dd>{resources.length}</dd>
            </div>
            <div>
              <dt>共享节点</dt>
              <dd>{relatedNodes.length}</dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="ed-dossier__grid">
        <TrackOverview track={track} />
        <TrackTimeline nodes={track.keyNodes} />
      </div>

      <TrackFit track={track} />

      <div className="ed-dossier__grid">
        <TrackResources resources={resources} />
        <TrackRelatedTimeline nodes={relatedNodes} />
      </div>

      <DataNote
        detail={'赛道内容来自 src/data/tracks/' + track.id + '.json；带「已在资源库」标记的条目同时收录于 src/data/resources/index.json。'}
      />
    </>
  );
}
