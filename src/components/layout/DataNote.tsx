import { STATIC_DATA_NOTE } from '@/lib/site';
import { Icon } from '@/components/shared/Icon';

export function DataNote({ detail }: { detail: string }) {
  return (
    <aside className="dndl-note ed-note" aria-label="数据说明">
      <Icon name="info" className="ed-icon--md" />
      <div className="dndl-note__body">
        <span className="ed-note__title">数据来源</span>
        <p>
          {STATIC_DATA_NOTE}
          {detail}
        </p>
      </div>
    </aside>
  );
}
