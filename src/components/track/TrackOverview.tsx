import type { TrackCard } from '@/types';

interface TrackOverviewProps {
  track: TrackCard;
}

/**
 * The overview text ships with inline **emphasis** markers. They are rendered as
 * emphasis rather than leaked as literal asterisks, and the paragraph breaks in
 * the source string are preserved by .ed-prose.
 */
function withEmphasis(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    return <span key={index}>{part}</span>;
  });
}

export function TrackOverview({ track }: TrackOverviewProps) {
  return (
    <section className="ed-sec" aria-labelledby="track-overview">
      <div className="ed-sec__head">
        <p className="d-kicker">01 / CONTEXT · 这是什么路</p>
        <h2 id="track-overview" className="d-h2">
          这条路怎么走
        </h2>
      </div>
      <div className="ed-prose">{withEmphasis(track.overview)}</div>
    </section>
  );
}
