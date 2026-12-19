interface PageHeaderFact {
  label: string;
  value: string;
}

interface PageHeaderProps {
  kicker?: string;
  title: string;
  lead?: string;
  facts?: PageHeaderFact[];
}

export function PageHeader({ kicker, title, lead, facts }: PageHeaderProps) {
  return (
    <header className="ed-head">
      <div className="ed-head__inner">
        <div className="ed-head__main">
          {kicker ? <p className="ed-kicker">{kicker}</p> : null}
          <h1 className="ed-head__title">{title}</h1>
          {lead ? <p className="ed-head__sub">{lead}</p> : null}
        </div>
        {facts && facts.length > 0 ? (
          <dl className="ed-head__facts">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
      </div>
    </header>
  );
}
