import type { TrackCard } from '@/types';

interface TrackFitProps {
  track: TrackCard;
}

/** Two panels with a solid heading and glyph; meaning is never carried by colour alone. */
export function TrackFit({ track }: TrackFitProps) {
  return (
    <section className="ed-fit" aria-labelledby="track-fit">
      <div className="ed-sec__head">
        <p className="d3-kicker">03 / FIT · 适合与不适合</p>
        <h2 id="track-fit">先把条件说清楚</h2>
      </div>

      <div className="ed-fit__grid">
        <article className="ed-fit__panel ed-fit__panel--yes">
          <h3 className="d3-kicker">适合你，如果</h3>
          <ul>
            {track.suitableFor.map((item) => (
              <li key={item}>
                <span aria-hidden="true">＋</span>
                {item}
              </li>
            ))}
          </ul>
        </article>

        <article className="ed-fit__panel ed-fit__panel--no">
          <h3 className="d3-kicker">不适合你，如果</h3>
          <ul>
            {track.notSuitableFor.map((item) => (
              <li key={item}>
                <span aria-hidden="true">−</span>
                {item}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
}
