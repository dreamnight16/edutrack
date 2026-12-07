import type { CategoryTone } from '@/lib/theme';
import { toneClass } from '@/lib/theme';

export interface PageFact {
  label: string;
  value: string;
}

interface PageHeaderProps {
  kicker: string;
  title: string;
  lead?: string;
  tone: CategoryTone;
  /** Short plate code shown at the top right, for example PLATE 03. */
  plate?: string;
  facts?: PageFact[];
  /** Interactive content that belongs under the page statement. */
  children?: React.ReactNode;
}

/**
 * A page opens as a printed plate: kicker, title and the numbers that describe
 * the whole page, separated by a rule from the working area below.
 */
export function PageHeader({ kicker, title, lead, tone, plate, facts, children }: PageHeaderProps) {
  return (
    <header className={`ed-pagehead ${toneClass(tone)}`}>
      <div className="ed-pagehead__line">
        <p className="d-kicker">{kicker}</p>
        <span className="ed-pagehead__plate" aria-hidden="true">
          {plate ?? 'PLATE / ATLAS'}
        </span>
      </div>

      <div className="d-head ed-pagehead__head">
        <div className="ed-pagehead__text">
          <h1 className="d-title ed-pagehead__title">{title}</h1>
          {lead ? <p className="ed-lead">{lead}</p> : null}
        </div>
        {facts && facts.length > 0 ? (
          <dl className="ed-facts">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>

      {children}
    </header>
  );
}
