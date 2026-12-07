'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import { SITE } from '@/lib/site';

const SECTIONS: Array<{ match: (path: string) => boolean; label: string }> = [
  { match: (path) => path === '/', label: '路径总览' },
  { match: (path) => path === '/compare', label: '三条路对照' },
  { match: (path) => path === '/timeline', label: '三年时间线' },
  { match: (path) => path === '/resources', label: '资源库' },
  { match: (path) => path === '/ask', label: '快速查找' },
  { match: (path) => path.startsWith('/tracks/'), label: '赛道档案' },
];

export function TopBar() {
  const pathname = usePathname();
  const section = SECTIONS.find((item) => item.match(pathname))?.label ?? '路径总览';

  return (
    <header className="d-top ed-top">
      <p className="d-crumb">
        <span>{SITE.latinName}</span>
        <span aria-hidden="true">/</span>
        <b>{section}</b>
      </p>
      <div className="d-topact">
        <span className="ed-top__stamp">STATIC · v{SITE.dataVersion}</span>
        {pathname !== '/compare' ? (
          <Link href="/compare" className="d-mini">
            并排对照 <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
        ) : (
          <Link href="/" className="d-mini">
            回到总览 <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
        )}
      </div>
    </header>
  );
}
