import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BackLink } from '@/components/layout/BackLink';
import { DataNote } from '@/components/layout/DataNote';
import { TrackFit } from '@/components/track/TrackFit';
import { TrackOverview } from '@/components/track/TrackOverview';
import { TrackRelatedTimeline } from '@/components/track/TrackRelatedTimeline';
import { TrackResources } from '@/components/track/TrackResources';
import { TrackTimeline } from '@/components/track/TrackTimeline';
import { getTrackById } from '@/lib/tracks';
import { buildTrackResources, getTrackTimelineNodes } from '@/lib/trackView';
import { categoryMeta } from '@/lib/theme';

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
  const related = getTrackTimelineNodes(track.id);

  return (
    <>
      <div className="ed-backstrip">
        <BackLink href="/" label="全部赛道" />
      </div>
      <header className="ed-head ed-dossier-head">
        <div className="ed-head__inner">
          <div className="ed-head__main">
            <p className="ed-kicker">
              {meta.label} · {meta.latin}
            </p>
            <h1 className="ed-head__title">{track.name}</h1>
            <p className="ed-head__sub">{track.oneLiner}</p>
          </div>
          <dl className="ed-head__facts">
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
              <dd>{related.length}</dd>
            </div>
          </dl>
        </div>
      </header>

      <div className="ed-wrap">
        <div className="ed-stack">
          <div className="ed-dossier-grid">
            <div className="ed-col-7">
              <TrackOverview track={track} />
            </div>
            <div className="ed-col-5">
              <TrackTimeline nodes={track.keyNodes} />
            </div>
            <div className="ed-col-12">
              <TrackFit track={track} />
            </div>
            <div className="ed-col-7">
              <TrackResources resources={resources} />
            </div>
            <div className="ed-col-5">
              <TrackRelatedTimeline nodes={related} />
            </div>
          </div>
          <DataNote detail="赛道档案来自 src/data/tracks/ 与 src/data/timeline/，资源类型与费用合并自 src/data/resources/。" />
        </div>
      </div>
    </>
  );
}
