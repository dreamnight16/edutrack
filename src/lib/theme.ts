import type { ResourceCost, ResourceType, TrackCategory } from '@/types';

export interface CategoryMeta {
  label: string;
  latin: string;
}

export const CATEGORY_META: Record<TrackCategory, CategoryMeta> = {
  competition: { label: '竞赛', latin: 'COMPETITION' },
  enrollment: { label: '升学', latin: 'ADMISSION' },
  art: { label: '艺考', latin: 'ART' },
  sport: { label: '体育', latin: 'SPORT' },
  overseas: { label: '出国', latin: 'OVERSEAS' },
  vocational: { label: '职教', latin: 'VOCATIONAL' },
};

export const CATEGORY_ORDER: TrackCategory[] = [
  'competition',
  'enrollment',
  'art',
  'sport',
  'overseas',
  'vocational',
];

export function categoryMeta(category: string): CategoryMeta {
  return CATEGORY_META[category as TrackCategory] ?? { label: '未分类', latin: 'UNCATEGORISED' };
}

export const RESOURCE_TYPE_LABELS: Record<ResourceType, string> = {
  book: '书籍',
  course: '课程',
  tool: '工具',
  community: '社区',
  official: '官方',
  article: '文章',
  video: '视频',
};

export const RESOURCE_TYPE_ORDER: ResourceType[] = [
  'book',
  'course',
  'tool',
  'community',
  'official',
  'article',
  'video',
];

export interface CostMeta {
  label: string;
  mark: string;
}

export const COST_META: Record<ResourceCost, CostMeta> = {
  free: { label: '免费', mark: '■' },
  freemium: { label: '部分免费', mark: '◧' },
  paid: { label: '付费', mark: '□' },
};

export const COST_ORDER: ResourceCost[] = ['free', 'freemium', 'paid'];

export const GRADE_RANK: Record<string, number> = {
  高一: 10,
  高一上: 11,
  高一下: 12,
  高二: 20,
  高二上: 21,
  高二下: 22,
  高三: 30,
  高三上: 31,
  高三下: 32,
};

export function gradeRank(grade: string): number {
  return GRADE_RANK[grade] ?? 99;
}

interface DatedNode {
  grade: string;
  month: number;
}

export function byGradeThenMonth(a: DatedNode, b: DatedNode): number {
  return gradeRank(a.grade) - gradeRank(b.grade) || a.month - b.month;
}

export function gradeLabel(grade: string): string {
  return /^高[一二三]$/.test(grade) ? `${grade}（整学年跨度）` : grade;
}
