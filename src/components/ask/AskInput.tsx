interface AskInputProps {
  onSubmit: (query: string) => void;
  loading: boolean;
}

export function AskInput({ onSubmit, loading }: AskInputProps) {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const input = form.elements.namedItem('query') as HTMLInputElement | null;
    if (!input) return;
    const query = input.value.trim();
    if (query && !loading) {
      onSubmit(query);
      input.value = '';
    }
  };

  return (
    <form className="ed-ask" onSubmit={handleSubmit}>
      <label htmlFor="ask-query" className="d3-label">
        用一句话描述你的情况
      </label>
      <div className="ed-ask__row">
        <input
          id="ask-query"
          name="query"
          type="text"
          placeholder="比如：我是河南高二理科生，对计算机感兴趣"
          className="d3-input"
          disabled={loading}
        />
        <button type="submit" disabled={loading} className="d3-btn ed-ask__btn">
          {loading ? '查找中…' : '查找'}
        </button>
      </div>
      <p className="d3-field__hint">关键词在本机匹配，不发送任何内容到网络。</p>
    </form>
  );
}
