import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BackLink } from '@/components/layout/BackLink';
import { DataNote } from '@/components/layout/DataNote';
import { TrackFit } from '@/components/track/TrackFit';
import { TrackOverview } from '@/components/track/TrackOverview';
import { TrackRelatedTimeline } from '@/components/track/TrackRelatedTimeline';
import { TrackResources } from '@/components/track/TrackResources';
import { TrackTimeline } from '@/components/track/TrackTimeline';
import { categoryMeta } from '@/lib/theme';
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
      <div className="ed-backrow">
        <BackLink href="/" label="全部赛道" />
      </div>

      <header className="d3-page-head ed-dossier">
        <p className="d3-kicker">
          {meta.latin} · {meta.label} · DOSSIER
        </p>
        <h1 className="d3-page-title ed-dossier__title">{track.name}</h1>
        <p className="d3-lede d3-page-lede">{track.oneLiner}</p>
        <dl className="d3-page-meta">
          <div className="d3-page-meta__item">
            <dt className="d3-page-meta__label">关键节点</dt>
            <dd className="d3-page-meta__value">{track.keyNodes.length}</dd>
          </div>
          <div className="d3-page-meta__item">
            <dt className="d3-page-meta__label">配套资源</dt>
            <dd className="d3-page-meta__value">{resources.length}</dd>
          </div>
          <div className="d3-page-meta__item">
            <dt className="d3-page-meta__label">共享节点</dt>
            <dd className="d3-page-meta__value">{relatedNodes.length}</dd>
          </div>
        </dl>
      </header>

      <div className="ed-dossier__grid">
        <div className="ed-dossier__col-7">
          <TrackOverview track={track} />
        </div>
        <div className="ed-dossier__col-5">
          <TrackTimeline nodes={track.keyNodes} />
        </div>
        <div className="ed-dossier__col-12">
          <TrackFit track={track} />
        </div>
        <div className="ed-dossier__col-7">
          <TrackResources resources={resources} />
        </div>
        <div className="ed-dossier__col-5">
          <TrackRelatedTimeline nodes={relatedNodes} />
        </div>
      </div>

      <DataNote
        detail={'赛道内容来自 src/data/tracks/' + track.id + '.json；带「已在资源库」标记的条目同时收录于 src/data/resources/index.json。'}
      />
    </>
  );
}
