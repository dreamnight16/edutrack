import type { TrackCard } from '@/types';

function withEmphasis(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={index}>{part.slice(2, -2)}</strong>
    ) : (
      <span key={index}>{part}</span>
    )
  );
}

export function TrackOverview({ track }: { track: TrackCard }) {
  const paragraphs = track.overview
    .split(/\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <section className="dndl-panel ed-prose-panel" aria-labelledby="track-overview-title">
      <div className="dndl-panel__head">
        <h2 id="track-overview-title" className="dndl-panel__title">
          这条路怎么走
        </h2>
      </div>
      <div className="dndl-panel__body ed-prose">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{withEmphasis(paragraph)}</p>
        ))}
      </div>
    </section>
  );
}
