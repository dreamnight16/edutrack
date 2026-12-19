import { Icon } from '@/components/shared/Icon';

interface ResourceSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function ResourceSearch({ value, onChange }: ResourceSearchProps) {
  return (
    <div className="dndl-search ed-toolbar__search">
      <label htmlFor="resource-search" className="dndl-sr-only">
        搜索资源
      </label>
      <Icon name="search" className="dndl-search__icon" />
      <input
        id="resource-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="按名称、说明或标签匹配"
        className="dndl-input"
        aria-describedby="resource-search-hint"
      />
      <span id="resource-search-hint" className="dndl-sr-only">
        只在本机资源库中匹配，不联网。
      </span>
    </div>
  );
}
