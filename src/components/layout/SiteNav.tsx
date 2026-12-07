'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CalendarRange, Columns3, Compass, LibraryBig, Search } from 'lucide-react';
import { SITE } from '@/lib/site';

const TABS = [
  { href: '/', label: '发现', latin: 'INDEX', Icon: Compass },
  { href: '/compare', label: '对照', latin: 'COMPARE', Icon: Columns3 },
  { href: '/timeline', label: '时间线', latin: 'TIMELINE', Icon: CalendarRange },
  { href: '/resources', label: '资源', latin: 'LIBRARY', Icon: LibraryBig },
  { href: '/ask', label: '查找', latin: 'LOOKUP', Icon: Search },
] as const;

/** Track detail pages belong to the discover section. */
function isCurrent(href: string, pathname: string): boolean {
  if (href === '/') return pathname === '/' || pathname.startsWith('/tracks');
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteNav() {
  const pathname = usePathname();

  return (
    <aside className="d-rail ed-rail">
      <Link href="/" className="d-mark" aria-label={`${SITE.name}首页`}>
        <i aria-hidden="true" />
      </Link>
      <p className="ed-rail__brand" aria-hidden="true">
        {SITE.latinName}
      </p>

      <nav className="ed-rail__nav" aria-label="主导航">
        {TABS.map((tab) => {
          const current = isCurrent(tab.href, pathname);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`d-rbtn ${current ? 'on' : ''}`}
              aria-current={current ? 'page' : undefined}
              title={tab.latin}
            >
              <tab.Icon size={16} strokeWidth={1.8} aria-hidden="true" />
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="d-rfoot">
        <span className="mono">SRC</span>
        <span className="ed-rail__v">{SITE.dataVersion}</span>
      </div>
    </aside>
  );
}
