import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { TrackCard as TrackCardData } from '@/types';
import { byGradeThenMonth, categoryMeta, toneClass } from '@/lib/theme';

interface TrackCardProps {
  track: TrackCardData;
  /** Position in the current result, used for the catalog number. */
  index: number;
}

/**
 * A route row in the index: catalog number, name, its span across school years,
 * and how much material sits behind it. The whole row is one link, so the
 * pointer target and the keyboard target are the same.
 */
export function TrackCard({ track, index }: TrackCardProps) {
  const meta = categoryMeta(track.category);
  const ordered = [...track.keyNodes].sort(byGradeThenMonth);
  const first = ordered[0];
  const last = ordered[ordered.length - 1];

  return (
    <Link href={`/tracks/${track.id}`} className={`ed-route ${toneClass(meta.tone)}`}>
      <span className="ed-route__num" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>

      <span className="ed-route__body">
        <span className="ed-route__meta">
          {meta.latin} / {meta.label}
        </span>
        <span className="ed-route__name">{track.name}</span>
        <span className="ed-route__line">{track.oneLiner}</span>
      </span>

      <span className="ed-route__span">
        <span className="ed-route__label">起点</span>
        <span className="ed-route__value">
          {first ? `${first.grade} · ${first.month} 月` : '未标注'}
        </span>
        <span className="ed-route__arrow" aria-hidden="true">
          →
        </span>
        <span className="ed-route__label">终点</span>
        <span className="ed-route__value">
          {last ? `${last.grade} · ${last.month} 月` : '未标注'}
        </span>
      </span>

      <span className="ed-route__count">
        <b>{track.keyNodes.length}</b> 节点
        <span aria-hidden="true">/</span>
        <b>{track.resources.length}</b> 资源
      </span>

      <ArrowUpRight className="ed-route__go" size={20} aria-hidden="true" />
    </Link>
  );
}
