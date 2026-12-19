'use client';

import { useId } from 'react';
import type { FormEvent } from 'react';
import { Icon } from '@/components/shared/Icon';

interface AskInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (query: string) => void;
  loading: boolean;
}

export function AskInput({ value, onChange, onSubmit, loading }: AskInputProps) {
  const hintId = useId();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = value.trim();
    if (query && !loading) onSubmit(query);
  };

  return (
    <form className="ed-ask" onSubmit={handleSubmit}>
      <label htmlFor="ask-query" className="dndl-field__label">
        用一句话描述你的情况
      </label>
      <div className="ed-ask__row">
        <input
          id="ask-query"
          name="query"
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="比如：我是河南高二理科生，对计算机感兴趣"
          className="dndl-input"
          disabled={loading}
          autoComplete="off"
          aria-describedby={hintId}
        />
        <button type="submit" disabled={loading} className="dndl-btn dndl-btn--primary">
          <Icon name="search" />
          {loading ? '查找中…' : '查找'}
        </button>
      </div>
      <p id={hintId} className="ed-ask__hint">
        关键词在本机匹配，不发送任何内容到网络。
      </p>
    </form>
  );
}
