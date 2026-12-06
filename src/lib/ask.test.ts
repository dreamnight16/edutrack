import { describe, expect, it } from 'vitest';
import { getAllResources } from './resources';
import { getAllTracks } from './tracks';
import { matchResources, matchTracks } from './ask';

describe('local ask search', () => {
  it('matches a natural-language enrollment question without a model', () => {
    const results = matchTracks('河南理科生有什么升学途径', getAllTracks());

    const ids = results.map((track) => track.id);
    expect(ids).toContain('strong-base-plan');
    expect(ids).toContain('comprehensive-evaluation');
  });

  it('matches resources by local keywords', () => {
    expect(matchResources('算法', getAllResources()).map((resource) => resource.id)).toContain('luogu');
  });

  it('answers the built-in free-resource example from bundled data', () => {
    const results = matchResources('有没有免费的资料', getAllResources());

    expect(results.length).toBeGreaterThan(0);
    const ids = results.map((resource) => resource.id);
    expect(ids).toContain('oi-wiki');
    expect(ids).toContain('codeforces');
    // freemium entries carry "部分免费", so the example may surface them; paid entries must not match.
    expect(results.every((resource) => resource.cost !== 'paid')).toBe(true);
  });

  it('matches resource type labels such as 官方', () => {
    const results = matchResources('官方', getAllResources());

    expect(results.length).toBeGreaterThan(0);
    expect(results.every((resource) => resource.type === 'official')).toBe(true);
  });

  it('returns nothing for blank queries', () => {
    expect(matchTracks('   ', getAllTracks())).toEqual([]);
    expect(matchResources('   ', getAllResources())).toEqual([]);
  });
});
