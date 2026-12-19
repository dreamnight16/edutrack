import type { TrackCard } from '@/types';

export function TrackFit({ track }: { track: TrackCard }) {
  return (
    <section aria-labelledby="track-fit-title">
      <div className="ed-section-head">
        <div className="ed-section-head__main">
          <p className="ed-kicker">适合条件</p>
          <h2 id="track-fit-title" className="ed-section-head__title">
            先把条件说清楚
          </h2>
        </div>
      </div>
      <div className="ed-fit__grid">
        <article className="dndl-panel">
          <div className="dndl-panel__head">
            <h3 className="dndl-panel__title">适合你，如果</h3>
          </div>
          <div className="dndl-panel__body">
            <ul className="ed-fitlist">
              {track.suitableFor.map((item) => (
                <li key={item}>
                  <span className="ed-fitlist__mark" aria-hidden="true">
                    ＋
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
        <article className="dndl-panel">
          <div className="dndl-panel__head">
            <h3 className="dndl-panel__title">不适合你，如果</h3>
          </div>
          <div className="dndl-panel__body">
            <ul className="ed-fitlist ed-fitlist--no">
              {track.notSuitableFor.map((item) => (
                <li key={item}>
                  <span className="ed-fitlist__mark" aria-hidden="true">
                    −
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}
