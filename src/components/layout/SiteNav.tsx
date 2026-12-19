'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon } from '@/components/shared/Icon';
import { SITE } from '@/lib/site';

export interface NavItem {
  href: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { href: '/', label: '赛道总览' },
  { href: '/compare', label: '并排对照' },
  { href: '/timeline', label: '时间线' },
  { href: '/resources', label: '资源库' },
  { href: '/ask', label: '快速查找' },
];

export function isCurrentPath(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/' || pathname.startsWith('/tracks');
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteNav() {
  const pathname = usePathname() ?? '/';

  return (
    <>
      <header className="dndl-topbar" data-surface="ink">
        <div className="dndl-container dndl-container--wide dndl-topbar__inner">
          <Link href="/" className="dndl-brand">
            <svg className="dndl-brand__mark" viewBox="0 0 32 32" aria-hidden="true">
              <rect x="1" y="1" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2" />
              <rect x="6" y="6" width="5" height="20" fill="var(--dndl-header-blue)" />
              <rect x="15" y="6" width="11" height="5" fill="currentColor" />
              <rect x="15" y="15" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
            <span className="dndl-brand__name">世界线</span>
            <span className="dndl-brand__sub">升学赛道图鉴</span>
          </Link>
          <nav className="dndl-nav ed-nav" aria-label="主导航">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="dndl-nav__link"
                aria-current={isCurrentPath(pathname, item.href) ? 'page' : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="dndl-topbar__tools">
            <span className="dndl-topbar__rev">v{SITE.dataVersion}</span>
            <button
              type="button"
              className="dndl-btn dndl-btn--icon dndl-btn--sm dndl-nav-toggle ed-nav-toggle"
              data-dndl-drawer-open="#mobile-menu"
              aria-label="打开导航菜单"
              aria-controls="mobile-menu"
            >
              <Icon name="menu" />
            </button>
          </div>
        </div>
      </header>

      <dialog id="mobile-menu" className="dndl-drawer" data-surface="ink" aria-label="导航菜单">
        <div className="dndl-drawer__head">
          <span className="dndl-brand__name">世界线</span>
          <button
            type="button"
            className="dndl-btn dndl-btn--icon dndl-btn--sm"
            data-dndl-dialog-close
            aria-label="关闭导航菜单"
          >
            <Icon name="close" />
          </button>
        </div>
        <nav className="dndl-drawer__nav" aria-label="移动端导航">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrentPath(pathname, item.href) ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="dndl-drawer__foot">数据版本 v{SITE.dataVersion} · 仓库内置静态数据</div>
      </dialog>
    </>
  );
}
