interface ResourceSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function ResourceSearch({ value, onChange }: ResourceSearchProps) {
  return (
    <div className="ed-field">
      <label htmlFor="resource-search" className="d-label">
        搜索资源
      </label>
      <input
        id="resource-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="按名称、说明或标签匹配"
        className="d-input"
      />
      <p className="ed-field__hint">只在本机资源库中匹配，不联网。</p>
    </div>
  );
}
