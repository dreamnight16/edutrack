import Link from 'next/link';
import { Icon } from '@/components/shared/Icon';
import { byGradeThenMonth, categoryMeta, gradeLabel } from '@/lib/theme';
import type { TrackCard as TrackCardData } from '@/types';

interface TrackCardProps {
  track: TrackCardData;
  index: number;
}

export function TrackCard({ track, index }: TrackCardProps) {
  const meta = categoryMeta(track.category);
  const sorted = [...track.keyNodes].sort(byGradeThenMonth);
  const start = sorted[0];
  const end = sorted[sorted.length - 1];

  return (
    <li>
      <Link href={`/tracks/${track.id}`} className="dndl-card dndl-card--link ed-route">
        <span className="ed-route__num" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="ed-route__body">
          <span className="ed-route__head">
            <span className="dndl-tag ed-tag">{meta.label}</span>
            <span className="ed-route__name">{track.name}</span>
          </span>
          <span className="ed-route__line">{track.oneLiner}</span>
          {start && end ? (
            <span className="ed-route__span">
              <span>
                起点 {gradeLabel(start.grade)} · {start.month} 月
              </span>
              <span aria-hidden="true">→</span>
              <span>
                终点 {gradeLabel(end.grade)} · {end.month} 月
              </span>
            </span>
          ) : null}
        </span>
        <span className="ed-route__side">
          <span className="ed-route__count">
            {track.keyNodes.length} 个节点
            <br />
            {track.resources.length} 份资源
          </span>
          <Icon name="arrow-up-right" className="ed-route__go" />
        </span>
      </Link>
    </li>
  );
}
