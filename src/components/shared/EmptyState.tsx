interface EmptyStateProps {
  kicker: string;
  title: string;
  description: string;
  /** Optional next step, e.g. a link back to a broader list. */
  action?: React.ReactNode;
}

export function EmptyState({ kicker, title, description, action }: EmptyStateProps) {
  return (
    <div className="ed-empty">
      <p className="d-kicker">{kicker}</p>
      <h2 className="d-h2">{title}</h2>
      <p className="ed-empty__copy">{description}</p>
      {action ? <div className="ed-empty__action">{action}</div> : null}
    </div>
  );
}
