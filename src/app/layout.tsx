import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Script from 'next/script';
import Link from 'next/link';
import { SiteNav } from '@/components/layout/SiteNav';
import { SITE } from '@/lib/site';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: '世界线 · 升学赛道图鉴',
    template: '%s · 世界线',
  },
  description:
    '把竞赛、强基、综合评价三条升学赛道的节点、资源与适合条件摊开对照。数据来自仓库内置静态文件。',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="zh-CN">
      <body>
        <a className="dndl-skip-link" href="#main">
          跳到主要内容
        </a>
        <SiteNav />
        <main id="main" className="ed-main">
          {children}
        </main>
        <footer className="dndl-footer ed-footer" data-surface="ink">
          <div className="dndl-container dndl-container--wide">
            <div className="dndl-footer__grid">
              <div>
                <p className="dndl-brand__name">{SITE.name}</p>
                <p className="dndl-footer__desc">
                  把竞赛、强基、综合评价三条升学赛道的节点、资源与适合条件摊开对照。不替你判断，只帮你看到全貌。
                </p>
              </div>
              <div>
                <p className="dndl-footer__title">页面</p>
                <div className="dndl-footer__links">
                  <Link href="/">赛道总览</Link>
                  <Link href="/compare">并排对照</Link>
                  <Link href="/timeline">时间线</Link>
                  <Link href="/resources">资源库</Link>
                  <Link href="/ask">快速查找</Link>
                </div>
              </div>
              <div>
                <p className="dndl-footer__title">数据说明</p>
                <div className="dndl-footer__links">
                  <span>数据版本 v{SITE.dataVersion}</span>
                  <span>仓库内置静态文件，不联网</span>
                  <span>设计语言 DNDL 4.0</span>
                </div>
              </div>
            </div>
            <div className="dndl-footer__bar">
              <span>世界线 · 升学赛道图鉴</span>
              <span>STATIC DATA v{SITE.dataVersion} · DNDL 4.0</span>
            </div>
          </div>
        </footer>
        <Script src="/vendor/dndl4/js/dndl.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
