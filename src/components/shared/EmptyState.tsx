import type { ReactNode } from 'react';
import { Icon } from './Icon';

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="dndl-empty ed-empty">
      <Icon name="search" className="dndl-empty__icon" />
      <p className="dndl-empty__title">{title}</p>
      <p className="dndl-empty__text">{description}</p>
      {action ? <div className="dndl-empty__action">{action}</div> : null}
    </div>
  );
}
