interface ResourceSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function ResourceSearch({ value, onChange }: ResourceSearchProps) {
  return (
    <div className="d3-field">
      <label htmlFor="resource-search" className="d3-label">
        搜索资源
      </label>
      <input
        id="resource-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="按名称、说明或标签匹配"
        className="d3-input"
      />
      <p className="d3-field__hint">只在本机资源库中匹配，不联网。</p>
    </div>
  );
}
