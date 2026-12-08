import type { ReactNode } from "react";

interface PageHeaderFact {
  label: string;
  value: string;
}

interface PageHeaderProps {
  kicker: string;
  title: string;
  lead?: string;
  /** Kept for the dossier's data attribute; DNDL 3.0 identity comes from layout, not a second palette. */
  tone?: string;
  plate?: string;
  facts?: PageHeaderFact[];
  children?: ReactNode;
}

export function PageHeader({
  kicker,
  title,
  lead,
  tone,
  plate,
  facts,
  children,
}: PageHeaderProps) {
  return (
    <header className="d3-page-head ed-pagehead" data-tone={tone}>
      <p className="d3-kicker">
        {plate ? <span className="d3-badge ed-pagehead__plate">{plate}</span> : null}
        {kicker}
      </p>
      <h1 className="d3-page-title">{title}</h1>
      {lead ? <p className="d3-lede d3-page-lede">{lead}</p> : null}
      {facts && facts.length > 0 ? (
        <dl className="d3-page-meta">
          {facts.map((fact) => (
            <div className="d3-page-meta__item" key={fact.label}>
              <dt className="d3-page-meta__label">{fact.label}</dt>
              <dd className="d3-page-meta__value">{fact.value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
      {children}
    </header>
  );
}
